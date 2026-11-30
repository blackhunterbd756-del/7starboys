import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, query, where, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const config={apiKey:"AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs4",authDomain:"starboys-7539f.firebaseapp.com",projectId:"starboys-7539f",storageBucket:"starboys-7539f.firebasestorage.app",messagingSenderId:"542462403066",appId:"1:542462403066:web:a6e204f3402b72cdecc443"};
const app=getApps().length?getApp():initializeApp(config),auth=getAuth(app),db=getFirestore(app);
const status=document.getElementById("sub-status"),list=document.getElementById("sub-list");
const names={"organization-committee":"কমিটি","organization-duty":"সদস্যের দায়িত্ব","organization-meeting":"সভা ও সিদ্ধান্ত","organization-attendance":"উপস্থিতি","organization-finance":"আয়-ব্যয়ের প্রশ্ন","organization-story":"কার্যক্রমের গল্প","humanity-education":"শিক্ষাসহায়তা","humanity-relief":"জরুরি ত্রাণ","humanity-environment":"পরিবেশ উদ্যোগ","learning-knowledge":"দৈনিক জ্ঞান","learning-digital":"ডিজিটাল দক্ষতা","learning-habits":"ভালো অভ্যাস","fun-riddle":"ধাঁধা","fun-mission":"সাপ্তাহিক মিশন","fun-quiz":"কুইজ","creative-writing":"লেখালেখি","creative-photo":"ফটোগ্রাফি","creative-idea":"নতুন আইডিয়া","members-new":"নতুন সদস্য","members-volunteer":"স্বেচ্ছাসেবক","profile-bio":"সদস্য পরিচিতি","profile-activity":"অংশগ্রহণ","admin-members":"সদস্য ব্যবস্থাপনা","admin-report":"কার্যক্রম রিপোর্ট","admin-announcement":"ঘোষণা","community-request":"কমিউনিটি প্রস্তাব"};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
{"organization-committee":"কমিটি","organization-duty":"সদস্যের দায়িত্ব","organization-meeting":"সভা ও সিদ্ধান্ত","organization-attendance":"উপস্থিতি","organization-finance":"আয়-ব্যয়ের প্রশ্ন","organization-story":"কার্যক্রমের গল্প","humanity-education":"শিক্ষাসহায়তা","humanity-relief":"জরুরি ত্রাণ","humanity-environment":"পরিবেশ উদ্যোগ","learning-knowledge":"দৈনিক জ্ঞান","learning-digital":"ডিজিটাল দক্ষতা","learning-habits":"ভালো অভ্যাস","fun-riddle":"ধাঁধা","fun-mission":"সাপ্তাহিক মিশন","fun-quiz":"কুইজ","creative-writing":"লেখালেখি","creative-photo":"ফটোগ্রাফি","creative-idea":"নতুন আইডিয়া","members-new":"নতুন সদস্য","members-volunteer":"স্বেচ্ছাসেবক","profile-bio":"সদস্য পরিচিতি","profile-activity":"অংশগ্রহণ","admin-members":"সদস্য ব্যবস্থাপনা","admin-report":"কার্যক্রম রিপোর্ট","admin-announcement":"ঘোষণা","community-request":"কমিউনিটি প্রস্তাব"};
async function loadSubmissions(){
 try{
  await setPersistence(auth,browserLocalPersistence);
  await auth.authStateReady();
  const user=auth.currentUser;
  if(!user){status.innerHTML='প্রকাশিত জমা দেখতে আগে লগইন করো। <a href="./login.html?next=submissions.html">এখানে লগইন করো</a>';return;}
  const member=await getDoc(doc(db,"members",user.uid));
  const admin=await getDoc(doc(db,"admins",user.uid));
  if(!admin.exists()&&(!member.exists()||member.data().status!=="approved")){status.textContent="তুমি লগইন করেছ, তবে এই পেজ দেখতে সদস্য অনুমোদন প্রয়োজন।";return;}
  status.textContent="প্রকাশিত তথ্য লোড হচ্ছে…";
  const q=query(collection(db,"communitySubmissions"),where("status","==","approved"),where("type","!=", "humanity-blood"),orderBy("type"),orderBy("createdAt","desc"),limit(100));
  const snap=await getDocs(q);
  if(snap.empty){status.textContent="এখনো কোনো প্রকাশিত তথ্য নেই।";list.innerHTML='<div class="sub-empty">নতুন প্রস্তাব বা লেখা জমা হলে এখানে দেখা যাবে।</div>';return;}
  const docs=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
  status.textContent="মোট প্রকাশিত জমা: "+docs.length+"টি";
  list.innerHTML=docs.map(x=>'<article class="sub-card"><div class="sub-card-top"><span class="sub-type">'+esc(names[x.type]||"কমিউনিটি জমা")+'</span><span class="sub-date">'+(x.createdAt?.toDate?esc(x.createdAt.toDate().toLocaleString("bn-BD")):"তারিখ পাওয়া যায়নি")+'</span></div><h2>'+esc(x.title)+'</h2><div class="sub-details">'+esc(x.details)+'</div></article>').join("");
 }catch(error){console.error("Submissions load failed:",error);status.textContent=error.code==="permission-denied"?"তথ্য দেখার অনুমতি নেই। Firebase Rules বা সদস্য অনুমোদন পরীক্ষা করতে হবে।":"তথ্য লোড করা যায়নি ("+(error.code||"ত্রুটি")+"). আবার চেষ্টা করো।";}
}
loadSubmissions();
