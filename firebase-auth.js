import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443",
  measurementId: "G-RES9E2QY2N"
};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const form = document.getElementById("demo-form");
if (form) form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.getElementById("msg");
  const button = form.querySelector('button[type="submit"]');
  const email = form.querySelector('input[type="email"]')?.value.trim();
  const password = form.querySelector('input[type="password"]')?.value;
  const isRegister = location.pathname.endsWith("register.html");
  const name = isRegister ? form.querySelector('input[placeholder="তোমার নাম"]')?.value.trim() : "";
  if (message) message.textContent = "";
  if (button) { button.disabled = true; button.textContent = "অপেক্ষা করো…"; }
  try {
    // Keep the member signed in across page navigation and browser restarts.
    await setPersistence(auth, browserLocalPersistence);
    if (isRegister) {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      if (name) await updateProfile(credential.user, { displayName: name });
      await setDoc(doc(db, "members", credential.user.uid), {
        name: name || credential.user.displayName || "নতুন সদস্য",
        email: credential.user.email || email,
        status: "pending",
        createdAt: serverTimestamp()
      }, { merge: true });
      if (message) message.innerHTML = '<div class="notice">নিবন্ধন সফল হয়েছে। তোমার সদস্য আবেদন অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে।</div>';
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      await auth.authStateReady();
      if (!auth.currentUser) throw new Error("লগইন সেশন তৈরি হয়নি। আবার চেষ্টা করো।");
      if (message) message.innerHTML = '<div class="notice">লগইন সফল হয়েছে। ড্যাশবোর্ডে নেওয়া হচ্ছে…</div>';
    }
    setTimeout(() => { const requested = new URLSearchParams(window.location.search).get("next"); const safeNext = ["member.html", "profile.html", "submissions.html"].includes(requested) ? "./" + requested : "./member.html"; window.location.replace(new URL(safeNext, window.location.href).href); }, 500);
  } catch (error) {
    const messages = {
      "auth/invalid-email": "সঠিক ইমেইল ঠিকানা লিখো।",
      "auth/user-not-found": "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।",
      "auth/wrong-password": "পাসওয়ার্ড সঠিক নয়।",
      "auth/invalid-credential": "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",
      "auth/email-already-in-use": "এই ইমেইল দিয়ে আগে থেকেই অ্যাকাউন্ট আছে। লগইন করো।",
      "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
      "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করো।",
      "auth/network-request-failed": "ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করো।",
      "auth/unauthorized-domain": "এই ওয়েবসাইটটি Firebase-এ অনুমোদিত নয়। Firebase Authentication-এর Authorized domains-এ blackhunterbd756-del.github.io যোগ করতে হবে.",
      "auth/operation-not-allowed": "Firebase Console-এ Email/Password sign-in চালু করতে হবে।"
    };
    if (message) message.innerHTML = '<div class="notice" role="alert">' + (messages[error.code] || "কাজটি সম্পন্ন হয়নি: " + error.message) + '</div>';
  } finally {
    if (button) { button.disabled = false; button.textContent = isRegister ? "নিবন্ধনের অনুরোধ" : "প্রবেশ করো"; }
  }
});
