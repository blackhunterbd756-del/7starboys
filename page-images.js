(()=>{'use strict';
const photos={
'index.html':['https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1100&q=82','বন্ধুত্ব ও কমিউনিটি'],
'home.html':['https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1100&q=82','বন্ধুত্ব ও কমিউনিটি'],
'fun.html':['https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1100&q=82','খেলা ও আনন্দ'],
'fun-play.html':['https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=1100&q=82','মজার খেলা ও চ্যালেঞ্জ'],
'learning.html':['https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1100&q=82','বই ও নতুন জ্ঞান'],
'learn.html':['https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1100&q=82','বই ও নতুন জ্ঞান'],
'organization.html':['https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=82','দলগত কাজ ও সংগঠন'],
'humanity.html':['https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1100&q=82','মানবতা ও স্বেচ্ছাসেবা'],
'members.html':['https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1100&q=82','সদস্যদের বন্ধন'],
'member.html':['https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=82','সদস্য ড্যাশবোর্ড'],
'profile.html':['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=82','নিজের প্রোফাইল'],
'profile-view.html':['https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=82','সদস্য পরিচিতি'],
'creative.html':['https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1100&q=82','সৃজনশীলতা ও শিল্প'],
'feature.html':['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=82','কমিউনিটির বিশেষ ফিচার'],
'submissions.html':['https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=82','সদস্যদের প্রস্তাব ও উদ্যোগ'],
'apply.html':['https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=82','আবেদন ও প্রস্তাব কেন্দ্র'],
'admin-panel.html':['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=82','অ্যাডমিন পরিচালনা'],
'admin.html':['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=82','অ্যাডমিন পরিচালনা'],
'admin-report.html':['https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=82','কার্যক্রম রিপোর্ট'],
'admin-members.html':['https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=82','সদস্য ব্যবস্থাপনা'],
'admin-requests.html':['https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=82','আবেদন ও জমা যাচাই'],
'admin-announcement.html':['https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1100&q=82','ঘোষণা ও খবর'],
'login.html':['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=82','সদস্য প্রবেশ'],
'register.html':['https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1100&q=82','নতুন সদস্যদের স্বাগত']
};
const file=location.pathname.split('/').pop()||'index.html', item=photos[file];if(!item)return;
const add=()=>{
const selectors=['.hero','.sub-hero','.page-hero','.dash-welcome','.feature-hero'];
let host=null;for(const s of selectors){host=document.querySelector(s);if(host)break;}
if(host){
if(host.querySelector('.hero-photo,.feature-photo,.page-photo-art')||host.dataset.pagePhotoDone)return;
host.classList.add('page-photo-host');host.dataset.pagePhotoDone='1';
const art=document.createElement('div');art.className='page-photo-art';art.setAttribute('aria-hidden','true');
const img=document.createElement('img');img.src=item[0];img.alt='';img.loading='lazy';img.decoding='async';art.append(img);host.prepend(art);return;
}
if(file==='login.html'||file==='register.html')return;
const root=document.querySelector('#app,#feature-app,main,.wrap');if(!root||root.querySelector('.page-photo-banner'))return;
const banner=document.createElement('aside');banner.className='page-photo-banner';
const copy=document.createElement('div');const title=document.createElement('strong');title.textContent=item[1];const desc=document.createElement('span');desc.textContent='7STARBOYS • RISE · UNITE · SHINE';copy.append(title,desc);
const img=document.createElement('img');img.src=item[0];img.alt=item[1];img.loading='lazy';img.decoding='async';banner.append(copy,img);root.prepend(banner);
};
const innerPhotos=[
['humanity-blood','রক্ত','https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=500&q=78'],
['humanity-education','শিক্ষা','https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500&q=78'],
['humanity-relief','ত্রাণ','https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=500&q=78'],
['humanity-environment','পরিবেশ','https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=500&q=78'],
['organization-meeting','সভা','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&q=78'],
['organization-committee','কমিটি','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=78'],
['organization-finance','হিসাব','https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=500&q=78'],
['fun-quiz','কুইজ','https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=500&q=78'],
['admin-announcement','ঘোষণা','https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500&q=78'],
['members-volunteer','স্বেচ্ছাসেবক','https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=500&q=78'],
['organization-duty','দায়িত্ব','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=78'],
['organization-story','কার্যক্রম','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&q=78'],
['humanity-education','শিক্ষাসহায়তা','https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500&q=78'],
['humanity-relief','জরুরি ত্রাণ','https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=500&q=78'],
['humanity-environment','পরিবেশ উদ্যোগ','https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=500&q=78'],
['creative-writing','লেখালেখি','https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=500&q=78'],
['creative-photo','ফটোগ্রাফি','https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=78'],
['members-volunteer','স্বেচ্ছাসেবক','https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=500&q=78'],
['organization-meeting','সভা ও সিদ্ধান্ত','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&q=78'],
['organization-committee','কমিটি','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=78'],
['creative-idea','নতুন আইডিয়া','https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=78'],
['organization-attendance','উপস্থিতি','https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=78'],
['learning-knowledge','জ্ঞান','https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=500&q=78'],
['learning-digital','ডিজিটাল','https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=78'],
['learning-habits','অভ্যাস','https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=500&q=78'],
['fun-riddle','ধাঁধা','https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=500&q=78'],
['fun-mission','মিশন','https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=500&q=78'],
['admin-report','রিপোর্ট','https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=78'],
['admin-members','সদস্য ব্যবস্থাপনা','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=78'],
['members-new','নতুন সদস্য','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&q=78'],
['profile-bio','পরিচিতি','https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=78'],
['profile-activity','অংশগ্রহণ','https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=500&q=78'],
['organization-attendance','উপস্থিতি','https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=78'],
['রক্ত','https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=500&q=78'],
['শিক্ষা','https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500&q=78'],
['ত্রাণ','https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=500&q=78'],
['পরিবেশ','https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=500&q=78'],
['সভা','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&q=78'],
['কমিটি','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=78'],
['হিসাব','https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=500&q=78'],
['কুইজ','https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=500&q=78'],
['ঘোষণা','https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500&q=78'],
['স্বেচ্ছাসেবক','https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=500&q=78']
];
const addInner=()=>{
document.querySelectorAll('.sub-card,#admin-list .feature-panel[data-submission-type]').forEach(card=>{
if(card.querySelector('.sub-card-photo'))return;
const type=(card.dataset.submissionType||'').trim();
const label=(card.querySelector('.sub-type')?.textContent||card.textContent||'').trim();
const match=innerPhotos.find(([code,key])=>(type&&code===type)||label.includes(key));
if(!match)return;
const img=document.createElement('img');img.className='sub-card-photo';img.src=match[2]||match[1];img.alt=match[1]||match[0];img.loading='lazy';img.decoding='async';
card.prepend(img);
});
};
add();addInner();const observer=new MutationObserver(()=>{add();addInner()});observer.observe(document.body,{childList:true,subtree:true});// Keep observing so submissions loaded later by Firebase also receive their matching image.
})();

// 7STARBOYS theme switch: persistent light/dark mode on every page loading this shared script.
(()=>{
  if(window.__7sbThemeReady)return;
  window.__7sbThemeReady=true;
  const root=document.documentElement;
  let saved=null;
  try{saved=localStorage.getItem('7sb_theme')}catch(_){}
  const initial=saved==='dark'||saved==='light'?saved:'light';
  root.dataset.theme=initial;
  const css=`
  html[data-theme="dark"]{color-scheme:dark;--ink:#f3f0f8;--muted:#b8b0c5;--paper:#100d18;--line:#393044}
  html[data-theme="dark"] body{background:#100d18!important;color:#f3f0f8!important}
  html[data-theme="dark"] .shell,html[data-theme="dark"] .wrap{color:#f3f0f8}
  html[data-theme="dark"] .top,html[data-theme="dark"] header.top{border-color:#393044!important}
  html[data-theme="dark"] .brand,html[data-theme="dark"] .top .nav{color:#f3f0f8}
  html[data-theme="dark"] .tile,html[data-theme="dark"] .panel,html[data-theme="dark"] .stat,
  html[data-theme="dark"] .dash-card,html[data-theme="dark"] .dash-user,
  html[data-theme="dark"] .dash-note:not(.dark),html[data-theme="dark"] .sub-card,
  html[data-theme="dark"] .sub-empty,html[data-theme="dark"] .card,
  html[data-theme="dark"] .note,html[data-theme="dark"] .tile-detail,
  html[data-theme="dark"] .feature-panel,html[data-theme="dark"] .formbox{
    background:#211b2b!important;color:#f3f0f8!important;border-color:#40354e!important;box-shadow:0 12px 32px #0005!important}
  html[data-theme="dark"] .tile p,html[data-theme="dark"] .panel p,
  html[data-theme="dark"] .stat span,html[data-theme="dark"] .dash-card p,
  html[data-theme="dark"] .dash-user p,html[data-theme="dark"] .sub-details,
  html[data-theme="dark"] .sub-date,html[data-theme="dark"] .card p,
  html[data-theme="dark"] .section-head p,html[data-theme="dark"] .tile-detail p{color:#c1b8cd!important}
  html[data-theme="dark"] .sub-status{background:#292238!important;color:#e5d9f2!important}
  html[data-theme="dark"] .blood-card{background:#2a1b25!important;border-color:#70404a!important}
  html[data-theme="dark"] .ico,html[data-theme="dark"] .tabs button,
  html[data-theme="dark"] .choices button{background:#30263e!important;color:#f3eaff!important;border-color:#514260!important}
  html[data-theme="dark"] input,html[data-theme="dark"] textarea,html[data-theme="dark"] select{
    background:#17121f!important;color:#f7f2fc!important;border-color:#514260!important}
  html[data-theme="dark"] input::placeholder,html[data-theme="dark"] textarea::placeholder{color:#9b91a8!important}
  html[data-theme="dark"] .mission{background:linear-gradient(135deg,#1d352e,#202b2b)!important}
  html[data-theme="dark"] .dash-note.dark{background:#0b0811!important;color:#fff!important}
  html[data-theme="dark"] .tile-detail-close{background:#3a3047!important;color:#fff!important}
  html[data-theme="dark"] footer,html[data-theme="dark"] .footer{color:#aaa0b4!important;border-color:#393044!important}
  /* Homepage notice board: repair cream card contrast in dark mode */
  html[data-theme="dark"] #announcement-board{background:#211b2b!important;color:#f3f0f8!important;border-color:#514260!important}
  html[data-theme="dark"] #announcement-board .eyebrow,html[data-theme="dark"] #announcement-board h2,html[data-theme="dark"] #announcement-board p,html[data-theme="dark"] #announcement-board #announcement-list,html[data-theme="dark"] #announcement-board #announcement-list *{color:#f3f0f8!important}
  html[data-theme="dark"] #announcement-board #announcement-list>*{background:#30263e!important;color:#f3f0f8!important;border-color:#514260!important}
  html[data-theme="dark"] #announcement-board #announcement-list p,html[data-theme="dark"] #announcement-board #announcement-list small,html[data-theme="dark"] #announcement-board #announcement-list span{color:#d8cfe5!important}
  /* Public member directory inline-style contrast repair */
  html[data-theme="dark"] #public-member-directory>div{background:#211b2b!important;color:#eee8f5!important}
  html[data-theme="dark"] #public-member-directory h2,html[data-theme="dark"] #public-member-directory p,html[data-theme="dark"] #public-member-directory b,html[data-theme="dark"] #public-member-directory small{color:#eee8f5!important}
  html[data-theme="dark"] #public-member-directory a{background:#30263e!important;border-color:#514260!important;color:#eee8f5!important}
  html[data-theme="dark"] #public-member-directory a p,html[data-theme="dark"] #public-member-directory a small,html[data-theme="dark"] #public-member-directory a b{color:#e5d9f2!important}
  html[data-theme="dark"] #public-member-directory a div[style*="background:#d9eadf"]{background:#254638!important;color:#d5f58a!important}

  html[data-theme="dark"] section#public-member-directory div[style*="background:#edf5ef"]{background:#211b2b!important;color:#eee8f5!important}
  html[data-theme="dark"] section#public-member-directory a[style*="background:#fff"]{background:#30263e!important;color:#eee8f5!important;border-color:#514260!important}
  html[data-theme="dark"] section#public-member-directory a[style*="background:#fff"] *{color:#eee8f5!important}
  html[data-theme="dark"] section#public-member-directory a[style*="background:#fff"] small{color:#d8c5f3!important}

  /* GLOBAL dark mode repair for inline pale text/backgrounds used across legacy pages */
  html[data-theme="dark"] body [style*="color:#"],html[data-theme="dark"] body [style*="color: #"],html[data-theme="dark"] body [style*="color:rgb"],html[data-theme="dark"] body [style*="color: rgb"]{color:#eee8f5!important}
  html[data-theme="dark"] body [style*="background:#fff"],html[data-theme="dark"] body [style*="background: #fff"],html[data-theme="dark"] body [style*="background-color:#fff"],html[data-theme="dark"] body [style*="background-color: #fff"],html[data-theme="dark"] body [style*="background:white"],html[data-theme="dark"] body [style*="background: white"],html[data-theme="dark"] body [style*="background:#f"],html[data-theme="dark"] body [style*="background: #f"],html[data-theme="dark"] body [style*="background-color:#f"],html[data-theme="dark"] body [style*="background-color: #f"]{background:#211b2b!important;color:#eee8f5!important;border-color:#40354e!important}
  html[data-theme="dark"] body [style*="background:#e"],html[data-theme="dark"] body [style*="background: #e"],html[data-theme="dark"] body [style*="background-color:#e"],html[data-theme="dark"] body [style*="background-color: #e"],html[data-theme="dark"] body [style*="background:#d"],html[data-theme="dark"] body [style*="background: #d"],html[data-theme="dark"] body [style*="background-color:#d"],html[data-theme="dark"] body [style*="background-color: #d"]{background:#211b2b!important;color:#eee8f5!important;border-color:#40354e!important}
  html[data-theme="dark"] body [style*="background:#fff"] *,html[data-theme="dark"] body [style*="background: #fff"],html[data-theme="dark"] body [style*="background:#f"] *,html[data-theme="dark"] body [style*="background: #f"] *,html[data-theme="dark"] body [style*="background:#e"] *,html[data-theme="dark"] body [style*="background: #e"] *,html[data-theme="dark"] body [style*="background:#d"] *,html[data-theme="dark"] body [style*="background: #d"] *{color:#eee8f5!important}
  /* Contrast repair: many older pages use fixed light-theme text colours. */
  html[data-theme="dark"] body :is(h1,h2,h3,h4,h5,h6,p,li,label,small,strong,b,em,dt,dd,legend,figcaption,summary,blockquote,.muted,.eyebrow,.subtitle,.description,.hint,.help,.meta,.section-head,.user-copy,.sub-details,.sub-date,.tile p,.dash-card p,.dash-user p,.card p,.panel p,.stat span,.footer){
    color:#eee8f5!important;
  }
  html[data-theme="dark"] body :is(a:not(.btn):not(.pill):not(.primary),.link,.nav a,.nav-item){
    color:#d8c5f3!important;
  }
  html[data-theme="dark"] body :is(.tile,.panel,.stat,.dash-card,.dash-user,.dash-note:not(.dark),.sub-card,.sub-empty,.card,.note,.tile-detail,.feature-panel,.formbox,.info,.item,.comment,.chat-member,.story,.daily-link,.join,.details,.grid .card){
    background-color:#211b2b!important;color:#eee8f5!important;border-color:#40354e!important;
  }
  html[data-theme="dark"] body :is(.tile p,.panel p,.dash-card p,.dash-user p,.card p,.stat span,.section-head p,.tile-detail p,.daily-link small,.footer,.muted){
    color:#c9c0d2!important;
  }
  html[data-theme="dark"] body :is(input,textarea,select,.field){
    background:#17121f!important;color:#f7f2fc!important;border-color:#514260!important;
  }
  html[data-theme="dark"] body :is(input,textarea,select,.field)::placeholder{color:#aaa0b5!important}
  html[data-theme="dark"] body :is(table th,table td){border-color:#40354e!important;color:#eee8f5!important}
  html[data-theme="dark"] body :is(.notice,.alert,.message,.empty-state){background:#292238!important;color:#eee8f5!important;border-color:#514260!important}
  html[data-theme="dark"] body :is(.hero,.page-hero,.dash-welcome,.welcome,.visual,.club-hero,.scene,.profile-cover,.mission){
    color:#fff!important;
  }

  /* Cross-page dark contrast repair for dynamically rendered and legacy cards */
  html[data-theme="dark"] body :is([class*="card"],[class*="panel"],[class*="tile"],[class*="box"],[class*="item"],[class*="submission"],[class*="notice"],[class*="list"]){color:#f3f0f8!important}
  html[data-theme="dark"] body :is([class*="card"],[class*="panel"],[class*="tile"],[class*="box"],[class*="item"],[class*="submission"],[class*="notice"]):not([class*="photo"]):not([class*="hero"]){background-color:#211b2b!important;border-color:#40354e!important}
  html[data-theme="dark"] body :is([class*="card"],[class*="panel"],[class*="tile"],[class*="box"],[class*="item"],[class*="submission"],[class*="notice"]) :is(h1,h2,h3,h4,p,span,b,strong,small,label,li,a){color:#eee8f5!important}
  html[data-theme="dark"] body :is(.sub-details-clean,.sub-details-clean p){color:#eee8f5!important}
  html[data-theme="dark"] body [id*="directory"] [style*="background"]{background:#211b2b!important;color:#eee8f5!important;border-color:#40354e!important}
  html[data-theme="dark"] body [id*="directory"] [style*="background"] *{color:#eee8f5!important}
  #sevenstar-theme-toggle{position:fixed;z-index:10000;right:15px;bottom:18px;border:1px solid #a98acb;border-radius:999px;padding:11px 16px;background:#211b2b;color:#fff;font:700 13px system-ui,sans-serif;box-shadow:0 8px 28px #0004;cursor:pointer;touch-action:manipulation}
  html[data-theme="dark"] #sevenstar-theme-toggle{background:#f2d49a;color:#211729;border-color:#f2d49a}
  @media(max-width:760px){#sevenstar-theme-toggle{bottom:88px;right:12px;padding:10px 13px}}
  `;
  const style=document.createElement('style');style.id='sevenstar-theme-styles';style.textContent=css;document.head.append(style);
  const addButton=()=>{
    if(document.getElementById('sevenstar-theme-toggle'))return;
    const btn=document.createElement('button');btn.id='sevenstar-theme-toggle';btn.type='button';
    const paint=()=>{const dark=root.dataset.theme==='dark';btn.textContent=dark?'☀️ Light Mode':'🌙 Dark Mode';btn.setAttribute('aria-label',dark?'লাইট মোড চালু করুন':'ডার্ক মোড চালু করুন');};
    btn.addEventListener('click',()=>{
      const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;
      try{localStorage.setItem('7sb_theme',next)}catch(_){}
      paint();
    });
    paint();document.body.append(btn);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addButton,{once:true});else addButton();
})();
