import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const firebaseConfig={apiKey:"AIzaSyCHveS2kKQztiMAPPhXryVNFrElEvehFs",authDomain:"starboys-7539f.firebaseapp.com",projectId:"starboys-7539f",storageBucket:"starboys-7539f.firebasestorage.app",messagingSenderId:"542462403066",appId:"1:542462403066:web:a6e204f3402b72cdecc443"};
const app=initializeApp(firebaseConfig),auth=getAuth(app);
const API="https://us-central1-starboys-7539f.cloudfunctions.net/communityApi";
const form=document.getElementById("draft-form");
if(form){
 const status=document.getElementById("draft-status"),submit=form.querySelector('[type="submit"]');
 const currentUser=()=>new Promise(resolve=>{if(auth.currentUser)return resolve(auth.currentUser);const stop=onAuthStateChanged(auth,user=>{stop();resolve(user);});});
 form.addEventListener("submit",async event=>{
  event.preventDefault();status.textContent="নিরাপদে জমা হচ্ছে…";submit.disabled=true;
  try{
   const user=await currentUser();
   if(!user){status.textContent="জমা দিতে আগে লগইন করতে হবে। লগইন পেজে নেওয়া হচ্ছে…";setTimeout(()=>location.href="login.html",700);return;}
   const fd=new FormData(form),blood=form.dataset.type==="humanity-blood";
   const payload={action:"submit",type:form.dataset.type,title:blood?"রক্তদাতা নিবন্ধন":fd.get("title"),details:blood?"স্বেচ্ছায় রক্তদাতা হিসেবে নিবন্ধনের আবেদন।":fd.get("details"),contact:fd.get("contact")||""};
   if(blood)Object.assign(payload,{bloodGroup:fd.get("bloodGroup"),district:fd.get("district"),phone:fd.get("phone"),lastDonation:fd.get("lastDonation")||"",consent:fd.get("consent")==="yes"});
   const token=await user.getIdToken(true);
   const response=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify(payload)});
   const data=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(data.error||"জমা দেওয়া যায়নি");
   form.reset();status.textContent="আবেদন জমা হয়েছে। যাচাই না হওয়া পর্যন্ত এটি অপেক্ষমাণ থাকবে। রেফারেন্স: "+data.id;
  }catch(error){status.textContent=error.message==="Failed to fetch"?"সার্ভার চালু হয়নি বা সংযোগ পাওয়া যায়নি। পরে আবার চেষ্টা করো।":error.message;}
  finally{submit.disabled=false;}
 });
}
