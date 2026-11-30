import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, query, where, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const config = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443"
};

const app = getApps().length ? getApp() : initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);
const status = document.getElementById("sub-status");
const list = document.getElementById("sub-list");

const names = {
  "organization-committee":"কমিটি",
  "organization-duty":"সদস্যের দায়িত্ব",
  "organization-meeting":"সভা ও সিদ্ধান্ত",
  "organization-attendance":"উপস্থিতি",
  "organization-finance":"আয়-ব্যয়ের প্রশ্ন",
  "organization-story":"কার্যক্রমের গল্প",
  "humanity-blood":"রক্তদাতা নেটওয়ার্ক",
  "humanity-education":"শিক্ষাসহায়তা",
  "humanity-relief":"জরুরি ত্রাণ",
  "humanity-environment":"পরিবেশ উদ্যোগ",
  "learning-knowledge":"দৈনিক জ্ঞান",
  "learning-digital":"ডিজিটাল দক্ষতা",
  "learning-habits":"ভালো অভ্যাস",
  "fun-riddle":"ধাঁধা",
  "fun-mission":"সাপ্তাহিক মিশন",
  "fun-quiz":"কুইজ",
  "creative-writing":"লেখালেখি",
  "creative-photo":"ফটোগ্রাফি",
  "creative-idea":"নতুন আইডিয়া",
  "members-new":"নতুন সদস্য",
  "members-volunteer":"স্বেচ্ছাসেবক",
  "profile-bio":"সদস্য পরিচিতি",
  "profile-activity":"অংশগ্রহণ",
  "admin-members":"সদস্য ব্যবস্থাপনা",
  "admin-report":"কার্যক্রম রিপোর্ট",
  "admin-announcement":"ঘোষণা",
  "community-request":"কমিউনিটি প্রস্তাব"
};

const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));

async function showSubmissions(user) {
  try {
    const memberRef = doc(db, "members", user.uid);
    const adminRef = doc(db, "admins", user.uid);
    const [memberSnap, adminSnap] = await Promise.all([
      getDoc(memberRef),
      getDoc(adminRef)
    ]);

    const approved = memberSnap.exists() && memberSnap.data().status === "approved";
    if (!adminSnap.exists() && !approved) {
      status.textContent = "তুমি লগইন করেছ, তবে প্রকাশিত জমা দেখতে সদস্য অনুমোদন প্রয়োজন।";
      return;
    }

    status.textContent = "প্রকাশিত তথ্য লোড হচ্ছে…";
    // Keep the Firestore query simple so this page does not depend on a composite index.
    const q = query(
      collection(db, "communitySubmissions"),
      where("status", "==", "approved"),
      limit(200)
    );
    const snap = await getDocs(q);

    const docs = snap.docs
      .map(item => ({ id: item.id, ...item.data() }))
      
      .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
      .slice(0, 100);

    if (!docs.length) {
      status.textContent = "এখনো কোনো প্রকাশিত তথ্য নেই।";
      list.innerHTML = '<div class="sub-empty">নতুন প্রস্তাব বা লেখা জমা হলে এখানে দেখা যাবে।</div>';
      return;
    }

    status.textContent = "মোট প্রকাশিত তথ্য: " + docs.length + "টি";
    list.innerHTML = docs.map(item => {
      if (item.type === "humanity-blood" && item.donor) {
        const d = item.donor, phone = String(d.phone || "");
        return '<article class="sub-card blood-card"><div class="sub-card-top"><span class="sub-type">🩸 রক্তদাতা নেটওয়ার্ক</span><span class="sub-date">' +
          (item.createdAt?.toDate ? esc(item.createdAt.toDate().toLocaleDateString("bn-BD")) : "") +
          '</span></div><h2>' + esc(d.donorName || "স্বেচ্ছাসেবী রক্তদাতা") + '</h2><p><b>রক্তের গ্রুপ:</b> ' +
          esc(d.bloodGroup) + '　<b>জেলা:</b> ' + esc(d.district) + '</p>' +
          (d.lastDonation ? '<p><b>সর্বশেষ দান:</b> ' + esc(d.lastDonation) + '</p>' : '') +
          '<a class="blood-call" href="tel:' + esc(phone) + '">☎ ফোন করে যোগাযোগ: ' + esc(phone) + '</a>' +
          '<p class="blood-consent-note">দাতার সম্মতিতে যোগাযোগের তথ্য প্রকাশিত।</p></article>';
      }
      return '<article class="sub-card"><div class="sub-card-top"><span class="sub-type">' + esc(names[item.type] || "কমিউনিটি জমা") +
        '</span><span class="sub-date">' + (item.createdAt?.toDate ? esc(item.createdAt.toDate().toLocaleString("bn-BD")) : "তারিখ পাওয়া যায়নি") +
        '</span></div><h2>' + esc(String(item.title || "").replace("সবাই মিলে মিসে থাকি", "সবাই মিলে মিশে থাকি")) +
        '</h2><div class="sub-details">' + esc(item.details) + '</div></article>';
    }).join("");
  } catch (error) {
    console.error("Submissions load failed:", error);
    status.textContent = error.code === "permission-denied"
      ? "তথ্য দেখার অনুমতি নেই। সদস্য অনুমোদন বা Firebase Rules পরীক্ষা করতে হবে।"
      : "তথ্য লোড করা যায়নি (" + (error.code || "ত্রুটি") + ")। আবার চেষ্টা করো।";
  }
}

// Wait for Firebase's actual auth-state event; do not redirect away from this page.
onAuthStateChanged(auth, user => {
  if (!user) {
    status.innerHTML = 'প্রকাশিত জমা দেখতে আগে লগইন করো। <a href="./login.html?next=submissions.html">এখানে লগইন করো</a>';
    return;
  }
  status.textContent = "লগইন যাচাই হচ্ছে…";
  showSubmissions(user);
});
