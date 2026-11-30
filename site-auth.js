import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const config = {
  apiKey: "AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs",
  authDomain: "starboys-7539f.firebaseapp.com",
  projectId: "starboys-7539f",
  storageBucket: "starboys-7539f.firebasestorage.app",
  messagingSenderId: "542462403066",
  appId: "1:542462403066:web:a6e204f3402b72cdecc443"
};
const app = getApps().length ? getApp() : initializeApp(config);
const auth = getAuth(app);
const page = location.pathname.split("/").pop() || "index.html";
const isAuthPage = page === "login.html" || page === "register.html";

try {
  await setPersistence(auth, browserLocalPersistence);
  onAuthStateChanged(auth, user => {
    if (!isAuthPage && !user) {
      location.replace("./login.html");
      return;
    }
    if (isAuthPage && user && page === "login.html") {
      location.replace("./member.html");
      return;
    }
    if (user) {
      const name = user.displayName || "7STARBOYS সদস্য";
      const nameNode = document.getElementById("member-name");
      const emailNode = document.getElementById("member-email");
      const avatarNode = document.getElementById("member-avatar");
      if (nameNode) nameNode.textContent = name;
      if (emailNode) emailNode.textContent = user.email || "";
      if (avatarNode) avatarNode.textContent = (name.trim()[0] || "7").toUpperCase();
    }
  });
} catch (error) {
  console.error("7STARBOYS authentication check failed:", error);
  if (!isAuthPage) location.replace("./login.html");
}

document.getElementById("member-logout")?.addEventListener("click", async () => {
  const button = document.getElementById("member-logout");
  if (button) { button.disabled = true; button.textContent = "লগআউট হচ্ছে…"; }
  try {
    await signOut(auth);
    location.replace("./login.html");
  } catch (error) {
    console.error("Sign out failed:", error);
    if (button) { button.disabled = false; button.textContent = "আবার চেষ্টা করো"; }
    alert("লগআউট করা যায়নি। আবার চেষ্টা করো।");
  }
});
