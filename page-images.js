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