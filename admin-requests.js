import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, query, where, limit, getDocs, updateDoc, serverTimestamp, setDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const cfg = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443"
};
const app = getApps().length ? getApp() : initializeApp(cfg);
const auth = getAuth(app);
const db = getFirestore(app);
const status = document.getElementById("admin-status");
const list = document.getElementById("admin-list");
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));

function cleanDetails(value){const raw=String(value??"").trim();if(!raw)return "<p>বিস্তারিত নেই</p>";const labels={title:"শিরোনাম",problem:"সমস্যা",benefit:"উপকার",plan:"পরিকল্পনা",details:"বিস্তারিত",district:"জেলা",area:"এলাকা",contact:"যোগাযোগ"};return raw.split(/\n|\r/).map(v=>v.trim()).filter(Boolean).map(line=>{const m=line.match(/^([a-zA-Z_ -]+)\s*:\s*(.*)$/);if(m){const k=m[1].trim().toLowerCase();if(k==="title")return "";return "<p>"+(labels[k]?("<b>"+labels[k]+": </b>"):"")+esc(m[2])+"</p>";}return "<p>"+esc(line)+"</p>";}).filter(Boolean).join("");}
let currentUser = null;

onAuthStateChanged(auth, async user => {
  currentUser = user;
  if (!user) {
    status.textContent = "প্রথমে অ্যাডমিন অ্যাকাউন্টে লগইন করো।";
    location.href = "login.html";
    return;
  }
  try {
    const adminDoc = await getDoc(doc(db, "admins", user.uid));
    if (!adminDoc.exists()) {
      status.textContent = "এই অ্যাকাউন্টে অ্যাডমিন অনুমতি নেই।";
      list.replaceChildren();
      return;
    }
    await load();
  } catch (error) {
    status.textContent = error.code === "permission-denied"
      ? "অ্যাডমিন অনুমতি যাচাই করা যায়নি। Firestore Rules পরীক্ষা করো।"
      : "আবেদন লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করো।";
  }
});

async function load() {
  status.textContent = "আবেদন লোড হচ্ছে…";
  try {
    const q = query(collection(db, "communitySubmissions"), where("status", "==", "pending"), limit(100));
    const snap = await getDocs(q);
    status.textContent = "অপেক্ষমাণ আবেদন: " + snap.size;
    if (snap.empty) {
      list.innerHTML = '<div class="feature-panel">এখন কোনো অপেক্ষমাণ আবেদন নেই।</div>';
      return;
    }
    list.innerHTML = snap.docs.map(item => {
      const x = item.data();
      const donor = x.donor ? '<p><b>রক্তের গ্রুপ:</b> ' + esc(x.donor.bloodGroup) +
        ' · <b>জেলা:</b> ' + esc(x.donor.district) +
        ' · <b>ফোন:</b> ' + esc(x.donor.phone) + '</p>' : "";
      return '<article class="feature-panel" data-submission-type="' + esc(x.type || '') + '" style="margin:14px 0">' +
        '<h2>' + esc(x.title) + '</h2><p><b>ধরন:</b> ' + esc(x.type) + '</p>' +
        cleanDetails(x.details) + donor +
        '<p><b>ইমেইল:</b> ' + esc(x.email || "নেই") + '</p>' +
        '<button class="feature-button" data-id="' + esc(item.id) + '" data-status="approved">অনুমোদন</button> ' +
        '<button class="feature-button" data-id="' + esc(item.id) + '" data-status="rejected" style="background:#9c4938">প্রত্যাখ্যান</button></article>';
    }).join("");
  } catch (error) {
    status.textContent = error.code === "permission-denied"
      ? "আবেদন দেখার অনুমতি নেই। Firestore Rules Publish হয়েছে কি না যাচাই করো।"
      : "আবেদন লোড করা যায়নি। আবার চেষ্টা করো।";
  }
}

list.addEventListener("click", async event => {
  const button = event.target.closest("button[data-id]");
  if (!button || !currentUser) return;
  button.disabled = true;
  try {
    const original = await getDoc(doc(db, "communitySubmissions", button.dataset.id));
    const originalData = original.data();
    if (originalData?.type === "admin-announcement" && button.dataset.status === "approved") {
      // Publish first so the homepage document exists before marking the submission approved.
      await setDoc(doc(db, "announcements", button.dataset.id), {
        title: originalData.title, details: originalData.details, publishedAt: serverTimestamp()
      });
    }
    await updateDoc(doc(db, "communitySubmissions", button.dataset.id), {
      status: button.dataset.status,
      reviewNote: "",
      reviewedBy: currentUser.uid,
      reviewedAt: serverTimestamp()
    });
    if (originalData?.type === "admin-announcement" && button.dataset.status === "rejected") {
      await deleteDoc(doc(db, "announcements", button.dataset.id));
    }
    await load();
  } catch (error) {
    status.textContent = error.code === "permission-denied"
      ? "অনুমতি নেই। অ্যাডমিন Rules যাচাই করো।"
      : "অনুমোদন/প্রকাশ ব্যর্থ: " + (error.message || "আবার চেষ্টা করো।");
    button.disabled = false;
  }
});
