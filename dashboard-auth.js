import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443",
  measurementId: "G-RES9E2QY2N"
};
const auth = getAuth(initializeApp(firebaseConfig));
setPersistence(auth, browserLocalPersistence).then(() => {
  onAuthStateChanged(auth, user => {
    if (!user) { location.replace("./login.html"); return; }
    const name = user.displayName || "7STARBOYS সদস্য";
    const nameNode = document.getElementById("member-name");
    const emailNode = document.getElementById("member-email");
    const avatarNode = document.getElementById("member-avatar");
    if (nameNode) nameNode.textContent = name;
    if (emailNode) emailNode.textContent = user.email || "";
    if (avatarNode) avatarNode.textContent = (name.trim()[0] || "7").toUpperCase();
  });
}).catch(error => {
  const emailNode = document.getElementById("member-email");
  if (emailNode) emailNode.textContent = "লগইন সেশন যাচাই করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার লোড করো।";
  console.error("Firebase persistence error:", error);
});
document.getElementById("member-logout")?.addEventListener("click", async () => {
  const button = document.getElementById("member-logout");
  if (button) { button.disabled = true; button.textContent = "লগআউট হচ্ছে…"; }
  try { await signOut(auth); location.replace("./login.html"); }
  catch (error) { if (button) { button.disabled = false; button.textContent = "আবার চেষ্টা করো"; } alert("লগআউট করা যায়নি। আবার চেষ্টা করো।"); }
});
