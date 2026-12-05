import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443"
};

const root = document.getElementById("public-profile");
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function showMessage(message) {
  if (root) {
    root.innerHTML = '<main class="public-profile-wrap"><section class="public-profile-card" role="status"><p>' +
      escapeHTML(message) + '</p><a href="members.html">সদস্য তালিকায় ফিরে যাও</a></section></main>';
  }
}

function renderProfile(profile) {
  const name = profile.name || "7STARBOYS সদস্য";
  const bio = profile.bio || "এই সদস্য এখনো নিজের পরিচিতি যোগ করেননি।";
  const photoURL = typeof profile.photoURL === "string" && /^https:\/\//i.test(profile.photoURL)
    ? profile.photoURL : "";
  const avatar = photoURL
    ? '<img class="public-profile-avatar" src="' + escapeHTML(photoURL) + '" alt="' + escapeHTML(name) + ' এর প্রোফাইল ছবি">'
    : '<div class="public-profile-avatar public-profile-initial" aria-hidden="true">' + escapeHTML(name.trim().charAt(0) || "7") + '</div>';

  root.innerHTML = `
    <style>
      .public-profile-wrap{max-width:900px;margin:30px auto 100px;padding:0 18px}
      .public-profile-card{padding:clamp(22px,5vw,42px);border:1px solid #dce9e2;border-radius:26px;background:linear-gradient(145deg,#fff,#f0f7f1);box-shadow:0 16px 44px rgba(24,60,48,.08)}
      .public-profile-top{display:flex;align-items:center;gap:22px;flex-wrap:wrap}
      .public-profile-avatar{width:112px;height:112px;border-radius:30px;object-fit:cover;border:4px solid #fff;box-shadow:0 6px 22px rgba(20,60,48,.14)}
      .public-profile-initial{display:grid;place-items:center;background:#dcefe2;color:#176b55;font-size:48px;font-weight:800}
      .public-profile-label{font-size:11px;letter-spacing:.16em;font-weight:800;color:#27745d}
      .public-profile-card h1{margin:7px 0;color:#173b38;font-size:clamp(27px,5vw,40px)}
      .public-profile-bio{margin:24px 0 0;padding:20px;border-radius:18px;background:#fff;color:#425c53;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere}
      .public-profile-back{display:inline-block;margin-top:22px;color:#176b55;font-weight:700;text-decoration:none}
      @media(max-width:520px){.public-profile-avatar{width:84px;height:84px;border-radius:23px}}
    </style>
    <main class="public-profile-wrap">
      <article class="public-profile-card">
        <div class="public-profile-top">
          ${avatar}
          <div><div class="public-profile-label">7STARBOYS • MEMBER PROFILE</div><h1>${escapeHTML(name)}</h1><div style="color:#6b8177">কমিউনিটি সদস্য</div></div>
        </div>
        <section class="public-profile-bio" aria-label="সদস্যের পরিচিতি">${escapeHTML(bio)}</section>
        <a class="public-profile-back" href="members.html">← সকল সদস্যের পরিচিতি</a>
      </article>
    </main>`;
}

async function loadPublicProfile() {
  if (!root) return;
  const uid = new URLSearchParams(window.location.search).get("uid");
  if (!uid || uid.length > 128 || !/^[A-Za-z0-9_-]+$/.test(uid)) {
    showMessage("সঠিক সদস্য প্রোফাইলের লিংক পাওয়া যায়নি।");
    return;
  }

  showMessage("সদস্যের পরিচিতি লোড হচ্ছে…");
  try {
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    const db = getFirestore(app);
    const snapshot = await getDoc(doc(db, "publicProfiles", uid));
    if (!snapshot.exists()) {
      showMessage("এই সদস্যের প্রকাশিত পরিচিতি পাওয়া যায়নি।");
      return;
    }
    renderProfile(snapshot.data());
  } catch (error) {
    console.error("Public profile read failed:", error);
    showMessage("সদস্যের পরিচিতি এখন লোড করা যাচ্ছে না। পরে আবার চেষ্টা করো।");
  }
}

loadPublicProfile();
