const $=id=>document.getElementById(id), paths={
bag:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 12v3',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
save:'M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5z',
track:'M9 4H5v18h14V4h-4M9 2h6v5H9zM8 14l3 3 5-6',
plus:'M12 4v16M4 12h16',close:'M5 5l14 14M19 5L5 19',
filter:'M3 6h5m4 0h9M8 4h4v4H8zM3 17h10m4 0h4M13 15h4v4h-4z',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
gov:'M2 9l10-6 10 6zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
office:'M3 21V3h12v18M15 10h6v11H2M7 7h.5m3 0h.5M7 11h.5m3 0h.5M7 15h.5m3 0h.5',
degree:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M22 9v7',
salary:'M3 5h18v14H3zM6 12h.1M18 12h.1M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
date:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',
train:'M5 17V6q0-3 7-3t7 3v11H5zM5 11h14M12 4v7M8 14h.2m7.8 0h.2M8 17l-4 5m12-5 4 5M6 20h12'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
listings.forEach(j=>j.official=true)
let db={jobs:[],saved:[],tracks:{},hi:false}
try{Object.assign(db,JSON.parse(localStorage.getItem('rozgaar1')||'{}'))}catch{}
let page=0,sector='',sort='',filter={},timer
const t=(en,hi)=>db.hi?hi:en
function toast(msg){clearTimeout(timer);$('toast').textContent=msg;timer=setTimeout(()=>$('toast').textContent='',2700)}
function persist(msg){try{localStorage.setItem('rozgaar1',JSON.stringify(db));if(msg)toast(msg)}catch{alert(t('Storage unavailable. Changes are temporary.','डेटा सेव नहीं हुआ। बदलाव अस्थायी हैं।'))}}
const states='Andaman and Nicobar Islands|Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chandigarh|Chhattisgarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Goa|Gujarat|Haryana|Himachal Pradesh|Jammu and Kashmir|Jharkhand|Karnataka|Kerala|Ladakh|Lakshadweep|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Puducherry|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal'.split('|')
const categories='Administration|Agriculture|Aviation|Banking|Customer Service|Defence|Education|Engineering|Finance|Healthcare|Hospitality|IT & Software|Insurance|Legal|Logistics|Manufacturing|Marketing|Police|Railways|Retail|Sales|Other'.split('|'),qual=['8th','10th','12th','ITI','Diploma','Graduate','Postgraduate','Doctorate','Other'],modes=['On-site','Hybrid','Remote'],sectors=['Government','Private'],stages=['Interested','Applied','Exam scheduled','Interview','Selected','Rejected','Withdrawn'],today=()=>new Date(Date.now()+19800000).toISOString().slice(0,10)
const tr=x=>db.hi?({Government:'सरकारी',Private:'प्राइवेट','On-site':'ऑफिस',Hybrid:'हाइब्रिड',Remote:'घर से',Graduate:'स्नातक',Postgraduate:'स्नातकोत्तर',Interested:'इच्छुक',Applied:'आवेदन किया','Exam scheduled':'परीक्षा तय',Interview:'इंटरव्यू',Selected:'चयनित',Rejected:'अस्वीकृत',Withdrawn:'वापस लिया',Open:'खुली है',Closed:'बंद',Fresher:'फ्रेशर',Banking:'बैंकिंग',Railways:'रेलवे',Education:'शिक्षा',Engineering:'इंजीनियरिंग',Healthcare:'स्वास्थ्य',Aviation:'विमानन',Other:'अन्य',Sales:'बिक्री'})[x]||x:x
const unknown=()=>t('See notice','विज्ञापन देखें')
const pending=j=>j.start&&today()<j.start
const statusOf=j=>closed(j)?tr('Closed'):pending(j)?t('Upcoming','आगामी'):j.reg&&today()>j.reg?t('Registration closed','रजिस्ट्रेशन बंद'):!j.date?t('Check availability','स्थिति जाँचें'):tr('Open')
const active=j=>j.date&&!closed(j)&&!pending(j)&&(!j.reg||today()<=j.reg)
const loc=j=>j.city===j.state?j.state:j.city+', '+j.state
const day=x=>new Date(x+'T00:00:00').toLocaleDateString(db.hi?'hi-IN':'en-GB',{day:'numeric',month:'short',year:'numeric'})
const deadline=j=>pending(j)?t('Opens ','शुरू ')+day(j.start):j.reg&&j.reg>=today()?t('Register by ','रजिस्ट्रेशन की अंतिम तिथि ')+day(j.reg):j.date?labels().date+' · '+day(j.date)+(j.endTime?' · '+j.endTime+' IST':''):t('Deadline not listed','अंतिम तिथि उपलब्ध नहीं')
const official=j=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(j.url)+'">'+(j.notice||j.id==='gbrc-typist-gujarat'?t('Official portal','भर्ती पोर्टल'):t('Official listing','मूल विज्ञापन'))+'</a>'
const jobLink=j=>new URL(j.id+'.html',location.href).href
const all=()=>[...db.jobs,...listings],money=n=>'₹'+Number(n).toLocaleString('en-IN'),salary=j=>j.pay==null?j.scale||t('Pay not listed','वेतन अघोषित'):money(j.pay)+t('/month','/माह'),experience=j=>j.expLabel?j.expLabel:j.exp==null?unknown():+j.exp?j.exp+'+ '+t(+j.exp===1?'year':'years','वर्ष'):tr('Fresher'),closed=j=>j.endTime?Date.now()>=Date.parse(j.date+'T'+j.endTime+':00+05:30'):!!j.date&&j.date<today(),dateText=j=>j.date?day(j.date)+(j.endTime?' · '+j.endTime+' IST':''):unknown()
function options(arr,val,any){return (any?'<option value="">'+any+'</option>':'')+arr.map(a=>{let [v,l]=Array.isArray(a)?a:[a,tr(a)];return '<option value="'+esc(v)+'" '+(String(v)===String(val)?'selected':'')+'>'+esc(l)+'</option>'}).join('')}
const labels=()=>({cat:t('Category','श्रेणी'),dept:t('Department','विभाग'),q:t('Qualification','योग्यता'),exp:t('Experience','अनुभव'),pay:t('Monthly salary','मासिक वेतन'),mode:t('Work mode','काम का तरीका'),date:t('Last date','अंतिम तारीख'),sector:t('Job type','नौकरी का प्रकार'),state:t('State / UT','राज्य / केंद्रशासित प्रदेश'),title:t('Job title','पद का नाम'),org:t('Company / Department','कंपनी / विभाग'),city:t('City','शहर'),elig:t('Eligibility','पात्रता'),docs:t('Documents required','ज़रूरी दस्तावेज़'),url:t('Application link','आवेदन लिंक'),stage:t('Application status','आवेदन की स्थिति')})
const pages=()=>[t('Find Jobs','नौकरियाँ खोजें'),t('Saved Jobs','शॉर्टलिस्ट'),t('Applications','आवेदन')]
function filters(){
let fields={cat:categories,dept:[...new Set(all().map(j=>j.dept))].sort(),q:qual,exp:[[0,tr('Fresher')],...[1,2,3,5,10].map(n=>[n,t('Up to ','अधिकतम ')+n+t(n===1?' year':' years',' वर्ष')])],pay:[15000,25000,35000,50000,75000,100000].map(n=>[n,money(n)+'+']),mode:modes}
$('filters').innerHTML='<div class="row"><h2>'+icon('filter')+t('Filters','फ़िल्टर')+'</h2><button class="link" id="clear">'+t('Clear all','सब हटाएँ')+'</button></div>'+Object.entries(fields).map(([k,a])=>'<label class="field">'+labels()[k]+'<select name="'+k+'">'+options(a,filter[k],({cat:t('All categories','सभी श्रेणियाँ'),dept:t('All departments','सभी विभाग'),q:t('All qualifications','सभी योग्यताएँ'),exp:t('Any experience','कोई भी अनुभव'),pay:t('Any salary','कोई भी वेतन'),mode:t('All modes','सभी तरीके')})[k])+'</select></label>').join('')+'<label class="field">'+t('Closing on or before','इस तारीख तक अंतिम तिथि')+'<input type="date" name="date" value="'+(filter.date||'')+'"></label><label class="check"><input type="checkbox" name="open" '+(filter.open?'checked':'')+'>'+t('Open jobs only','केवल चालू भर्तियाँ')+'</label><label class="check"><input type="checkbox" name="mine" '+(filter.mine?'checked':'')+'>'+t('My added jobs only','मेरी जोड़ी गई नौकरियाँ')+'</label><button id="done" class="primary"></button>'
$('clear').onclick=reset;$('done').onclick=()=>{$('filters').classList.remove('show');$('mobile').focus()}
}
function reset(){filter={};sector='';$('query').value='';$('state').value='';filters();render()}
function init(){
document.documentElement.lang=db.hi?'hi':'en-IN'
$('headline').innerHTML=t('Find jobs across <span>India</span>','पूरे <span>भारत</span> में नौकरी खोजें')
$('intro').textContent=t('सरकारी और प्राइवेट नौकरियाँ एक ही जगह खोजें','Explore government and private jobs in one place')
$('intro').lang=db.hi?'en':'hi'
$('query').placeholder=t('Job title, company or keyword','पद, कंपनी या कीवर्ड')
$('state').innerHTML=options(states,$('state').value,t('All states','सभी राज्य'))
$('go').textContent=t('Search Jobs','खोजें')
$('lang').innerHTML=icon('globe')+t('हिन्दी','English')
$('add').innerHTML=icon('plus')+t('Add Job','जॉब जोड़ें')
filters();render()
}
function matches(j){
let f=filter,words=$('query').value.toLowerCase().trim().split(/\s+/),hay=[j.title,j.org,j.cat,tr(j.cat),j.city,j.state,j.dept,j.elig,j.sector,j.sector==='Government'?'सरकारी sarkari':'प्राइवेट',j.state==='Gujarat'?'गुजरात ગુજરાત':'',j.title.includes('Pharmacist')?'फार्मासिस्ट':'',j.cat==='Railways'?'रेलवे':'',tr(j.sector),j.mode,j.q].join(' ').toLowerCase()
return (!page||(page===1?db.saved.includes(j.id):db.tracks[j.id]))&&(!sector||j.sector===sector)&&(!$('state').value||j.state===$('state').value)&&words.every(w=>hay.includes(w))&&['cat','dept','q','mode'].every(k=>!f[k]||j[k]===f[k]||k==='q'&&j.extra===f[k])&&(!f.exp||+j.exp<=+f.exp)&&(!f.pay||+j.pay>=+f.pay)&&(!f.date||j.date&&j.date<=f.date)&&(!f.open||active(j))&&(!f.mine||!j.official)&&(!f.week||active(j)&&(Date.parse(j.reg||j.date)-Date.parse(today()))<=14*86400000)
}
function saveBtn(j){let on=db.saved.includes(j.id),label=on?t('Remove from shortlist','शॉर्टलिस्ट से हटाएँ'):t('Save job','सेव करें');return '<button class="save '+(on?'selected':'')+'" data-save="'+j.id+'" aria-pressed="'+on+'" title="'+label+'" aria-label="'+label+'">'+icon('save')+'</button>'}
function card(j){
let logo=j.logo==='sbi'?'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#13a7df"/><circle cx="20" cy="20" r="6" fill="white"/><path stroke="white" stroke-width="3" d="M20 21v19"/></svg>':j.logo==='rail'?'<span style="color:#c43a47">'+icon('train')+'</span>':esc(j.logo||j.org.slice(0,2).toUpperCase())
return '<article><div class="head"><div class="logo '+(j.org==='Wipro'?'wipro':'')+'">'+logo+'</div><div><h3>'+esc(j.title)+'</h3><div class="company">'+esc(j.org)+'</div></div>'+saveBtn(j)+'</div><div class="tags"><span class="chip '+(j.sector==='Private'?'private':'')+'">'+tr(j.sector)+'</span><span class="chip neutral">'+(j.mode?tr(j.mode):t('Mode unspecified','मोड अघोषित'))+'</span><span class="chip '+(closed(j)?'closed':active(j)?'open':'neutral')+'">'+statusOf(j)+'</span>'+(j.official?'':'<span class="chip neutral">'+t('Personal','निजी')+'</span>')+(db.tracks[j.id]?'<span class="chip">'+tr(db.tracks[j.id])+'</span>':'')+'</div><div class="meta">'+[['pin',loc(j)],['degree',j.q?tr(j.q):unknown()],['bag',experience(j)],['salary',salary(j)]].map(([i,l])=>'<span>'+icon(i)+esc(l)+'</span>').join('')+'</div><div class="foot"><span>'+icon('date')+deadline(j)+'</span><div class="tools">'+official(j)+'<button class="outline" data-view="'+j.id+'">'+t('View Details','विवरण देखें')+'</button></div></div></article>'
}
function render(){
$('nav').innerHTML=pages().map((p,i)=>'<button data-page="'+i+'" class="'+(page===i?'active':'')+'">'+icon(['search','save','track'][i])+p+'</button>').join('')
$('tabs').innerHTML=['',...sectors].map((s,i)=>'<button data-sector="'+s+'" aria-pressed="'+(s===sector)+'" class="'+(s===sector?'active':'')+'">'+icon(['grid','gov','office'][i])+(s?tr(s):t('All Jobs','सभी'))+'</button>').join('')
let jobs=all().filter(matches)
if(sort==='pay')jobs.sort((a,b)=>(b.pay||0)-(a.pay||0))
jobs.sort((a,b)=>Number(closed(a))-Number(closed(b))||(sort==='date'?(a.reg||a.date||'9999').localeCompare(b.reg||b.date||'9999'):0))
$('quick').innerHTML='<span class="small">'+t('Sources reviewed 25 Dec 2026','स्रोत जाँच 25 दिसंबर 2026')+'</span><button id="soon" class="'+(filter.week?'active':'')+'">'+t('Due in 14 days','14 दिनों में बंद')+'</button><button id="sources">'+t('Official links','आधिकारिक लिंक')+'</button>'
$('soon').onclick=()=>{filter.week=!filter.week;render()}
$('sources').onclick=()=>document.querySelector('footer').scrollIntoView({behavior:'smooth'})
let n=jobs.length,count=Object.values(filter).filter(Boolean).length
$('bar').innerHTML='<h2>'+(page?pages()[page]+' ('+n+')':n+t(n===1?' job found':' jobs found',' नौकरियाँ मिलीं'))+'</h2><div class="tools"><button id="mobile">'+icon('filter')+t('Filters','फ़िल्टर')+(count?' ('+count+')':'')+'</button><label><span>'+t('Sort by','क्रम')+'</span><select id="sort" aria-label="Sort">'+options([['',t('Featured','प्रमुख')],['date',t('Closing soon','अंतिम तिथि')],['pay',t('Highest salary','अधिक वेतन')]],sort)+'</select></label></div>'
$('done').textContent=t('View results','नतीजे देखें')+' ('+n+')'
$('sort').onchange=e=>{sort=e.target.value;render()}
$('mobile').onclick=()=>{$('filters').classList.add('show');$('clear').focus()}
$('list').innerHTML=jobs.map(card).join('')||'<div class="empty"><h3>'+(page===1&&!db.saved.length?t('Save a job using the bookmark icon','बुकमार्क से नौकरी सेव करें'):page===2&&!Object.keys(db.tracks).length?t('Set an application status in Job Details','विवरण में आवेदन की स्थिति चुनें'):t('No matching jobs','कोई नौकरी नहीं मिली'))+'</h3><button class="outline" data-page="0">'+t('Browse all jobs','सभी नौकरियाँ देखें')+'</button></div>'
}
const modal=$('modal')
function show(title,html){
modal.innerHTML='<div class="row"><h2 id="mt">'+esc(title)+'</h2><button aria-label="Close" id="close">'+icon('close')+'</button></div>'+html
modal.setAttribute('aria-labelledby','mt');$('close').onclick=()=>modal.close()
if(!modal.open)modal.showModal()
modal.scrollTop=0
}
function details(id){
let j=all().find(j=>j.id===id)
let data={org:j.org,dept:j.dept,cat:tr(j.cat),sector:tr(j.sector),city:loc(j),mode:j.mode?tr(j.mode):t('Mode unspecified','मोड अघोषित'),q:j.q?tr(j.q):unknown(),exp:experience(j),pay:salary(j),date:dateText(j)+' · '+statusOf(j),elig:j.elig,docs:j.docs}
show(j.title,'<dl>'+Object.entries(data).map(([k,v])=>'<div class="'+(['elig','docs'].includes(k)?'wide':'')+'"><dt>'+labels()[k]+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><div class="notice">'+(j.reg?t('Registration ends ','रजिस्ट्रेशन की अंतिम तिथि ')+day(j.reg)+' · ':'')+(j.start?t('Applications from ','आवेदन शुरू ')+day(j.start)+' · ':'')+esc(new URL(j.url).hostname)+'<br>'+t('Confirm the latest conditions on the recruitment page before applying.','आवेदन से पहले मूल विज्ञापन जाँचें।')+'</div><div class="tools"><a class="primary" target="_blank" rel="noopener noreferrer" href="'+esc(j.url)+'">'+t('Recruitment page','भर्ती पेज')+'</a>'+(j.notice?'<a class="outline" target="_blank" rel="noopener noreferrer" href="'+j.notice+'">'+t('Notice PDF','विज्ञापन PDF')+'</a>':'')+saveBtn(j)+'</div>'+(j.official?'<div class="tools"><a class="link" href="'+j.id+'.html">'+t('Full page','पूरा पेज')+'</a><button class="link" id="copy">'+t('Copy link','लिंक कॉपी करें')+'</button></div>':'')+'<label class="field">'+labels().stage+'<select id="stage">'+options(stages,db.tracks[id],t('Not tracking','ट्रैक नहीं कर रहे'))+'</select></label><div class="small">'+t('Changes save automatically in this browser. Update your status manually.','बदलाव इसी ब्राउज़र में सेव होंगे। स्थिति खुद अपडेट करें।')+'</div>'+(!j.official?'<div class="tools"><button id="edit" class="link">'+t('Edit job','सुधारें')+'</button><button id="remove" class="danger">'+t('Delete job','हटाएँ')+'</button></div>':''))
$('stage').onchange=e=>{if(e.target.value)db.tracks[id]=e.target.value;else delete db.tracks[id];persist();render()}
if(j.official)$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(jobLink(j));$('copy').textContent=t('Copied','कॉपी हुआ')}catch{prompt(t('Copy link','लिंक कॉपी करें'),jobLink(j))}}
if(!j.official){
$('edit').onclick=()=>editor(j)
$('remove').onclick=()=>{if(confirm(t('Delete this job and its tracking history?','यह नौकरी और इसकी ट्रैकिंग हटाएँ?'))){db.jobs=db.jobs.filter(a=>a.id!==id);db.saved=db.saved.filter(i=>i!==id);delete db.tracks[id];persist();modal.close();reset()}}
}
}
function editor(j={}){
let choices={sector:sectors,state:states,cat:categories,q:qual,mode:modes}
show(j.id?t('Edit job','नौकरी में सुधार'):t('Add Job','जॉब जोड़ें'),'<form id="editor" class="grid">'+['title','org','sector','cat','dept','mode','state','city','q','exp','pay','date','elig','docs','url'].map(k=>{
let num=['exp','pay'].includes(k),wide=['elig','docs','url'].includes(k),name=' required name="'+k+'"',v=esc(j[k])
return '<label class="field '+(wide?'wide':'')+'">'+labels()[k]+(k==='exp'?t(' (min. years)',' (न्यूनतम वर्ष)'):k==='pay'?' (₹)':k==='url'?' (https)':'')+(choices[k]?'<select'+name+'>'+options(choices[k],j[k],t('Select','चुनें'))+'</select>':wide&&k!=='url'?'<textarea maxlength="1800"'+name+'>'+v+'</textarea>':'<input'+name+' value="'+v+'" '+(num?'type="number" min="0" max="'+(k==='exp'?80:99999999)+'"':k==='date'?'type="date" min="1900-01-01" max="9999-12-31"':k==='url'?'type="url" pattern="https://.+" maxlength="2000" placeholder="https://"':'maxlength="120"')+'>')+'</label>'
}).join('')+'<div class="small wide">'+t('Saved only in this browser. Use the official application link.','केवल इस ब्राउज़र में सेव होगा। आधिकारिक आवेदन लिंक डालें।')+'</div><button class="primary wide">'+t('Save listing','जॉब सेव करें')+'</button></form>')
$('editor').onsubmit=e=>{
e.preventDefault();let item={id:j.id||crypto.randomUUID()}
for(let [k,v] of new FormData(e.target)){item[k]=v.trim();if(!item[k])return e.target.elements[k].focus()}
try{let u=new URL(item.url);if(u.protocol!=='https:'||u.username||u.password)throw Error();item.url=u.href}catch{return alert(t('Enter a valid HTTPS link','सही HTTPS लिंक डालें'))}
db.jobs=[item,...db.jobs.filter(a=>a.id!==item.id)]
modal.close();page=0;sort='';reset();persist(t('Job saved in this browser','जॉब सेव हो गई'));window.scrollTo(0,0)
}
}
document.addEventListener('click',e=>{
let btn=e.target.closest('button');if(!btn)return
let d=btn.dataset
if(d.page!=null){page=+d.page;reset()}
if(d.sector!=null){sector=d.sector;render()}
if(d.view)details(d.view)
if(d.save){let on=db.saved.includes(d.save);db.saved=on?db.saved.filter(i=>i!==d.save):[...db.saved,d.save];persist(on?t('Removed from shortlist','शॉर्टलिस्ट से हटाई'):t('Saved to shortlist','शॉर्टलिस्ट में सेव हुई'));render();if(modal.open)btn.outerHTML=saveBtn(all().find(j=>j.id===d.save))}
})
$('filters').onchange=e=>{let a=e.target;filter[a.name]=a.type==='checkbox'?a.checked:a.value;render()}
$('query').oninput=render;$('state').onchange=render
$('search').onsubmit=e=>{e.preventDefault();render();document.querySelector('main').scrollIntoView({behavior:'smooth'})}
$('lang').onclick=()=>{db.hi=!db.hi;persist();init()}
$('add').onclick=()=>editor()
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('filters').classList.remove('show')})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()})
document.querySelectorAll('[data-i]:not(button)').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
init()

const requested=new URLSearchParams(location.search).get('job');if(listings.some(j=>j.id===requested))details(requested)
