import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443"
};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const form = document.getElementById("draft-form");

if (form) {
  const status = document.getElementById("draft-status");
  const submit = form.querySelector('[type="submit"]');
  const currentUser = () => new Promise(resolve => {
    if (auth.currentUser) return resolve(auth.currentUser);
    const stop = onAuthStateChanged(auth, user => { stop(); resolve(user); });
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    status.textContent = "নিরাপদে জমা হচ্ছে…";
    submit.disabled = true;
    try {
      const user = await currentUser();
      if (!user) {
        status.textContent = "জমা দিতে আগে লগইন করতে হবে। লগইন পেজে নেওয়া হচ্ছে…";
        location.href = "login.html";
        return;
      }
      const fd = new FormData(form);
      const blood = form.dataset.type === "humanity-blood";
      const type = String(form.dataset.type || "community-request");
      const entries = [...fd.entries()].filter(([key, value]) => !["donorName","bloodGroup","district","phone","lastDonation","consent"].includes(key) && String(value).trim());
      const firstValue = entries.length ? String(entries[0][1]).trim() : "";
      const title = blood ? "রক্তদাতা নিবন্ধন" : String(fd.get("title") || firstValue || type).trim();
      const details = blood ? "স্বেচ্ছায় রক্তদাতা হিসেবে নিবন্ধনের আবেদন।" : entries.map(([key,value]) => key + ": " + String(value).trim()).join("\n");
      if (!title || !details) throw new Error("প্রয়োজনীয় তথ্যগুলো পূরণ করো।");

      const payload = {
        uid: user.uid,
        email: user.email || "",
        type,
        title: title.slice(0, 120),
        details: details.slice(0, 2500),
        status: "approved",
        createdAt: serverTimestamp()
      };
      const contact = String(fd.get("contact") || "").trim();
      if (contact) payload.contact = contact.slice(0, 120);

      if (blood) {
        const donorName = String(fd.get("donorName") || "").trim();
        const bloodGroup = String(fd.get("bloodGroup") || "").trim();
        const district = String(fd.get("district") || "").trim();
        const phone = String(fd.get("phone") || "").trim();
        if (!donorName || donorName.length > 80) throw new Error("তোমার নাম লিখো।");
        if (!/^(A|B|AB|O)[+-]$/.test(bloodGroup)) throw new Error("সঠিক রক্তের গ্রুপ বেছে নাও।");
        if (!district || district.length > 80) throw new Error("জেলার নাম লিখো।");
        if (!/^[-+() 0-9]{7,30}$/.test(phone)) throw new Error("সঠিক ফোন নম্বর লিখো।");
        if (fd.get("consent") !== "yes") throw new Error("যোগাযোগের সম্মতি দিতে হবে।");
        payload.donor = {
          donorName,
          bloodGroup,
          district,
          phone,
          lastDonation: String(fd.get("lastDonation") || "").slice(0, 20),
          consentToContact: true
        };
      }

      const ref = await addDoc(collection(db, "communitySubmissions"), payload);
      form.reset();
      status.textContent = blood ? "তোমার রক্তদাতার তথ্য জমা হয়েছে। সম্মতি অনুযায়ী অনুমোদিত সদস্যরা তালিকায় দেখতে পারবেন।" : "তোমার তথ্য জমা হয়েছে। রেফারেন্স: " + ref.id;
    } catch (error) {
      console.error("Submission failed:", error);
      status.textContent = error.code === "permission-denied"
        ? "অনুমতি পাওয়া যায়নি। Firestore Rules আপডেট ও Publish করা হয়েছে কি না যাচাই করতে হবে।"
        : (error.message || "আবেদন জমা দেওয়া যায়নি। আবার চেষ্টা করো।");
    } finally {
      submit.disabled = false;
    }
  });
}
