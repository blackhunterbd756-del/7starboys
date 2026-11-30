const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const cloudinary = require("cloudinary").v2;
const crypto = require("crypto");

initializeApp();

const CLOUDINARY_API_SECRET = defineSecret("CLOUDINARY_API_SECRET");
const CLOUDINARY_API_KEY = defineSecret("CLOUDINARY_API_KEY");
const CLOUDINARY_CLOUD_NAME = "iwza5did";
const ALLOWED_ORIGIN = "https://blackhunterbd756-del.github.io";
const ALLOWED_TYPES = new Set([
  "organization-committee","organization-duty","organization-meeting","organization-attendance",
  "organization-finance","organization-story","humanity-blood","humanity-education",
  "humanity-relief","humanity-environment","learning-knowledge","learning-digital",
  "learning-habits","fun-riddle","fun-mission","fun-quiz","creative-writing",
  "creative-photo","creative-idea","members-volunteer","profile-bio","profile-activity",
  "admin-announcement","admin-report"
]);

function sendJson(res, status, data) {
  res.set("Cache-Control", "no-store");
  return res.status(status).json(data);
}
async function requireUser(req) {
  const match = (req.get("Authorization") || "").match(/^Bearer (.+)$/);
  if (!match) throw Object.assign(new Error("Sign in required"), { status: 401 });
  return getAuth().verifyIdToken(match[1], true);
}
async function requireAdmin(uid) {
  const doc = await getFirestore().collection("admins").doc(uid).get();
  if (!doc.exists) throw Object.assign(new Error("Administrator access required"), { status: 403 });
}

exports.communityApi = onRequest(
  { region: "us-central1", cors: [ALLOWED_ORIGIN], maxInstances: 5 },
  async (req, res) => {
    if (req.method === "OPTIONS") return sendJson(res, 204, {});
    if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
    try {
      const body = req.body || {};
      const action = String(body.action || "");
      const db = getFirestore();
      const user = await requireUser(req);

      if (action === "submit") {
        const type = String(body.type || "");
        const title = String(body.title || "").trim().slice(0, 120);
        const details = String(body.details || "").trim().slice(0, 2500);
        if (!ALLOWED_TYPES.has(type)) return sendJson(res, 400, { error: "Invalid request type" });
        if (!title || !details) return sendJson(res, 400, { error: "Title and details are required" });
        const data = {
          type, title, details,
          uid: user.uid,
          email: user.email || "",
          status: "pending",
          createdAt: FieldValue.serverTimestamp()
        };
        if (body.contact && typeof body.contact === "string") data.contact = body.contact.trim().slice(0, 120);
        if (type === "humanity-blood") {
          if (body.consent !== true) return sendJson(res, 400, { error: "Donor consent is required" });
          const bloodGroup = String(body.bloodGroup || "").trim();
          const district = String(body.district || "").trim().slice(0, 80);
          const phone = String(body.phone || "").trim().slice(0, 30);
          if (!/^(A|B|AB|O)[+-]$/.test(bloodGroup) || !district || !/^[-+() 0-9]{7,30}$/.test(phone)) {
            return sendJson(res, 400, { error: "Valid blood group, district and phone are required" });
          }
          data.donor = {
            bloodGroup, district, phone,
            lastDonation: String(body.lastDonation || "").slice(0, 20),
            consentToContact: true
          };
          data.details = "স্বেচ্ছায় রক্তদাতা হিসেবে নিবন্ধনের আবেদন।";
        }
        const ref = await db.collection("communitySubmissions").add(data);
        return sendJson(res, 201, { ok: true, id: ref.id, status: "pending" });
      }

      if (action === "mine") {
        const snap = await db.collection("communitySubmissions").where("uid", "==", user.uid).limit(50).get();
        const items = snap.docs.map(doc => {
          const d = doc.data();
          return { id: doc.id, type: d.type, title: d.title, status: d.status, createdAt: d.createdAt?.toDate?.().toISOString() || null };
        });
        return sendJson(res, 200, { items });
      }

      await requireAdmin(user.uid);
      if (action === "admin-list") {
        const status = ["pending", "approved", "rejected"].includes(body.status) ? body.status : "pending";
        const snap = await db.collection("communitySubmissions").where("status", "==", status).limit(100).get();
        return sendJson(res, 200, { items: snap.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: doc.data().createdAt?.toDate?.().toISOString() || null })) });
      }
      if (action === "admin-review") {
        const id = String(body.id || "");
        const status = String(body.status || "");
        const note = String(body.note || "").trim().slice(0, 500);
        if (!/^[A-Za-z0-9_-]{10,80}$/.test(id) || !["approved", "rejected"].includes(status)) {
          return sendJson(res, 400, { error: "Invalid review request" });
        }
        await db.collection("communitySubmissions").doc(id).update({
          status, reviewNote: note, reviewedBy: user.uid, reviewedAt: FieldValue.serverTimestamp()
        });
        return sendJson(res, 200, { ok: true });
      }
      return sendJson(res, 400, { error: "Unknown action" });
    } catch (error) {
      console.error("Community API error:", error.message);
      return sendJson(res, error.status || 500, { error: error.status ? error.message : "Request failed" });
    }
  }
);

exports.createMediaUploadSignature = onRequest(
  { region: "us-central1", secrets: [CLOUDINARY_API_SECRET, CLOUDINARY_API_KEY], cors: [ALLOWED_ORIGIN] },
  async (req, res) => {
    res.set("Cache-Control", "no-store");
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
    try {
      const header = req.get("Authorization") || "";
      const match = header.match(/^Bearer (.+)$/);
      if (!match) return res.status(401).json({ error: "Authentication required" });
      const decoded = await getAuth().verifyIdToken(match[1], true);
      const db = getFirestore();
      const member = await db.collection("members").doc(decoded.uid).get();
      if (!member.exists || member.data().status !== "approved") {
        return res.status(403).json({ error: "Approved membership required" });
      }
      const body = req.body || {};
      if (body.resourceType !== "image" && body.resourceType !== "video") {
        return res.status(400).json({ error: "Invalid media type" });
      }
      const resourceType = body.resourceType;
      const timestamp = Math.floor(Date.now() / 1000);
      const folder = "7starboys";
      const publicId = `${decoded.uid}_${crypto.randomUUID()}`;
      const paramsToSign = { folder, public_id: publicId, timestamp };
      cloudinary.config({
        cloud_name: CLOUDINARY_CLOUD_NAME,
        api_key: CLOUDINARY_API_KEY.value(),
        api_secret: CLOUDINARY_API_SECRET.value()
      });
      const signature = cloudinary.utils.api_sign_request(paramsToSign, CLOUDINARY_API_SECRET.value());
      return res.status(200).json({ cloudName: CLOUDINARY_CLOUD_NAME, apiKey: CLOUDINARY_API_KEY.value(), signature, timestamp, folder, public_id: publicId, resourceType });
    } catch (error) {
      console.error("Media signing failed:", error.message);
      return res.status(401).json({ error: "Unable to authorize upload" });
    }
  }
);
