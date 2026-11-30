import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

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
const page = location.pathname.split("/").pop() || "index.html";
const isAuthPage = page === "login.html" || page === "register.html";

auth.authStateReady().then(() => onAuthStateChanged(auth, async user => {
    if (!isAuthPage && !user) {
      location.replace("./login.html");
      return;
    }
    if (isAuthPage && user && page === "login.html") {
      location.replace("./member.html");
      return;
    }
    if (user) {
      let name = user.displayName || (user.email?.toLowerCase() === "sksagorvaibd907@gmail.com" ? "Sk Sagor" : "7STARBOYS সদস্য");
      if (!user.displayName && user.email?.toLowerCase() === "sksagorvaibd907@gmail.com") {
        try { await updateProfile(user, { displayName: "Sk Sagor" }); name = user.displayName || "Sk Sagor"; }
        catch (error) { console.warn("Could not save member display name:", error); }
      }
      const nameNode = document.getElementById("member-name");
      const emailNode = document.getElementById("member-email");
      const avatarNode = document.getElementById("member-avatar");
      if (nameNode) nameNode.textContent = name;
      if (emailNode) emailNode.textContent = user.email || "";
      if (avatarNode) avatarNode.textContent = (name.trim()[0] || "7").toUpperCase();
    }
}));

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
