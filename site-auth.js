import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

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
const page = location.pathname.split("/").pop() || "index.html";
const isAdminPage = page === "admin-panel.html" || page === "admin.html";
const isAuthPage = page === "login.html" || page === "register.html";
const protectedPages = new Set(["member.html", "profile.html", "admin-panel.html", "admin.html"]);
const isProtectedPage = protectedPages.has(page);

auth.authStateReady().then(() => onAuthStateChanged(auth, async user => {
    if (isProtectedPage && !user) {
      location.replace("./login.html?next=" + encodeURIComponent(page));
      return;
    }
    if (isAuthPage && user) {
      location.replace("./member.html");
      return;
    }
    if (user) {
      let isAdmin = false;
      try {
        const adminSnapshot = await getDoc(doc(db, "admins", user.uid));
        isAdmin = adminSnapshot.exists();
      } catch (error) {
        console.warn("Admin access could not be checked:", error);
      }
      if (isAdminPage && !isAdmin) {
        alert("এই পেজটি শুধু অ্যাডমিনের জন্য।");
        location.replace("./member.html");
        return;
      }
      if (isAdmin && !isAdminPage) {
        const nav = document.querySelector(".top .nav");
        if (nav && !nav.querySelector('a[href="admin-panel.html"]')) {
          const link = document.createElement("a");
          link.href = "admin-panel.html";
          link.className = "pill";
          link.textContent = "অ্যাডমিন প্যানেল";
          nav.insertBefore(link, nav.querySelector('a[href="login.html"]'));
        }
        const mobileNav = document.querySelector(".mobile-nav");
        if (mobileNav && !mobileNav.querySelector('a[href="admin-panel.html"]')) {
          const link = document.createElement("a");
          link.href = "admin-panel.html";
          link.innerHTML = "<span>⚙</span>অ্যাডমিন";
          mobileNav.appendChild(link);
        }
      }
      const isSagor = user.email?.toLowerCase() === "sksagorvaibd907@gmail.com";
      let name = isSagor ? "Sk Sagor" : (user.displayName || "7STARBOYS সদস্য");
      if (isSagor && user.displayName !== "Sk Sagor") {
        try { await updateProfile(user, { displayName: "Sk Sagor" }); name = "Sk Sagor"; }
        catch (error) { console.warn("Could not save member display name:", error); name = "Sk Sagor"; }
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
