(()=>{
// تصحيح: الضغط المائل لأسفل يستهدف الصدر العلوي، والعكس
const u=exercises.upperChest,l=exercises.lowerChest;
[u[0],u[2],l[0],l[2]]=[l[0],l[2],u[0],u[2]];
const el=(t,p,h,c)=>{const e=document.createElement(t);e.innerHTML=h||"";if(c)e.className=c;p.appendChild(e);return e};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const page=(id,title,back="hubPage",color="#00f5a0")=>{const m=el("main",document.body,`<header class="page-header"><button class="back-button" type="button">→</button><h1>${title}</h1></header>`,"page");m.id=id;m.style.setProperty("--c",color);m.querySelector("button").onclick=()=>showPage(back);return el("section",m,"","x-box")};
const menu=document.querySelector(".workout-type-buttons");
const svg=p=>`<svg viewBox="0 0 64 64" width="56" height="56" fill="currentColor">${p}</svg>`;
const hub=page("hubPage","صحتي","homePage");
el("button",menu,`<span>صحتي: أكل ووجبات ومية</span><span class="button-arrow">←</span>`,"glow-button main-button workout-type-button").onclick=()=>showPage("hubPage");
const card=(text,id,color,art)=>{const c=el("button",hub,svg(art)+`<b>${text}</b>`,"x-tile");c.style.setProperty("--c",color);c.onclick=()=>showPage(id)};
card("دليل الأكل","foodPage","#4ade80",'<circle cx="32" cy="38" r="20"/><path d="M32 18Q34 4 48 6Q45 19 32 18z"/>');
card("وجباتي","mealPage","#fb923c",'<path d="M6 32h52a26 22 0 0 1-52 0z"/><circle cx="22" cy="23" r="7"/><circle cx="40" cy="20" r="10"/>');
card("المية","waterPage","#38bdf8",'<path d="M32 4C32 4 12 30 12 42a20 20 0 0 0 40 0C52 30 32 4 32 4z"/>');

// ===== الطعام: g صحي، m باعتدال، b قلل منه =====
const F={
"خضار":{g:"خيار,طماطم,خس,جرجير,سبانخ,ملوخية,بامية,كوسة,باذنجان مشوي,بروكلي,قرنبيط,كرنب,جزر,فلفل رومي,بصل,ثوم,فاصوليا خضراء,بسلة,بنجر,فجل,كرفس,مشروم,قرع,هليون,خرشوف",m:"ذرة,بطاطا حلوة,بطاطس مسلوقة,مخلل,زيتون"},
"فواكه":{g:"تفاح,موز,برتقال,يوسفي,فراولة,بطيخ,شمام,عنب,مانجو,أناناس,كيوي,رمان,جوافة,كمثرى,خوخ,مشمش,برقوق,كرز,تين,توت,جريب فروت,ليمون,بابايا,أفوكادو",m:"تمر,زبيب,تين مجفف,جوز الهند,فواكه معلبة"},
"بروتين":{g:"صدر دجاج مشوي,سمك مشوي,تونة بالماء,سلمون,سردين,جمبري,بيض مسلوق,ديك رومي,لحم أحمر قليل الدهن,عدس,حمص,فول,فاصوليا بيضاء,لوبيا,توفو",m:"لحم ضأن,كباب,كفتة,بيض مقلي,كبدة,بط,شاورما",b:"دجاج مقلي,سجق,هوت دوج,لانشون,بسطرمة,ناجتس"},
"نشويات":{g:"شوفان,أرز بني,خبز أسمر,كينوا,برغل,فريك,شعير",m:"أرز أبيض,مكرونة,خبز أبيض,عيش بلدي,كسكسي,نودلز,ورق عنب,سوشي",b:"نودلز سريعة التحضير,كرواسون"},
"ألبان":{g:"لبن,زبادي,زبادي يوناني,لبنة,جبنة قريش,لبن رايب",m:"جبنة شيدر,جبنة موتزاريلا,جبنة فيتا,جبنة رومي,حليب بالشوكولاتة",b:"قشطة,كريمة,جبنة مطبوخة"},
"أكلات":{g:"شوربة خضار,شوربة عدس,سلطة خضراء,تبولة,حمص بالطحينة",m:"كشري,محشي,مندي,كبسة,برياني,مجبوس,مقلوبة,مسقعة,فتة,حواوشي,فلافل,بيتزا,تاكو,لازانيا,رامن,دولمة,منسف,فتوش",b:"برجر وجبات سريعة,بطاطس مقلية,سمبوسة مقلية,كريب بالشوكولاتة"},
"حلويات":{m:"شوكولاتة داكنة,عسل,مهلبية,أرز بلبن,فشار,بليلة",b:"شوكولاتة بالحليب,كيك,دونات,بسكويت,آيس كريم,كنافة,بسبوسة,بقلاوة,قطايف,لقيمات,حلوى جيلي,شيبسي,مربى,وافل"},
"مشروبات":{g:"ماء,شاي أخضر,كركديه بدون سكر,ينسون,نعناع",m:"شاي,قهوة,عصير طبيعي,سحلب,كرك",b:"مشروبات غازية,مشروبات الطاقة,عصير معلب,ميلك شيك"},
"دهون ومكسرات":{g:"لوز,عين الجمل,فستق,كاجو,فول سوداني,زيت زيتون,بذور الشيا,بذور الكتان,طحينة",m:"زبدة الفول السوداني,زبدة,سمن",b:"مايونيز,مارجرين"}};
const R={g:["صحي","#00f5a0","اختيار ممتاز للأكل اليومي."],m:["باعتدال","#ffb020","مفيد أو عادي، لكن انتبه للكمية وطريقة الطبخ."],b:["غير صحي","#ff3864","خليه للمناسبات وقلل منه."]};
const all=Object.entries(F).flatMap(([c,o])=>Object.entries(o).flatMap(([r,s])=>s.split(",").map(n=>({n,c,r}))));
const fb=page("foodPage","دليل الأكل","hubPage","#4ade80");
el("p",fb,`طبقك المتوازن: نصفه خضار، ربعه بروتين، ربعه نشويات، ومعاه ماء.<br>فطار: بيض أو فول + خبز أسمر + خضار. غداء: أرز + دجاج أو سمك + سلطة. عشاء: زبادي + فاكهة. وسناك: فاكهة أو مكسرات.<br>الأكل ده عام، ولو عندك حساسية أو مرض أو سنك أقل من 18 استشر دكتور وأهلك قبل أي نظام.`,"x-note");
const q=el("input",fb,"","x-in");q.placeholder="ابحث عن أكلة";
const cat=el("select",fb,["كل الأقسام",...Object.keys(F)].map(c=>`<option>${c}</option>`).join(""),"x-in");
const verdict=el("div",fb,"اضغط على أي أكلة تعرف صحية ولا لا","x-card"),grid=el("div",fb,"","x-grid");
const norm=s=>s.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();
const draw=()=>{grid.innerHTML="";const list=all.filter(f=>(cat.selectedIndex==0||f.c==cat.value)&&norm(f.n).includes(norm(q.value)));
list.forEach(f=>{el("button",grid,f.n,"x-chip").onclick=()=>{const[t,col,tip]=R[f.r];verdict.innerHTML=`<b style="color:${col}">${f.n}: ${t}</b><br>${tip}`;verdict.scrollIntoView({block:"nearest"})}});
if(!list.length)grid.textContent="الأكلة دي مش في القائمة، جرّب اسم تاني."};
q.oninput=cat.onchange=draw;draw();
// ===== الوجبات =====
const mb=page("mealPage","وجباتي","hubPage","#fb923c");let meals=load("mbMeals",{});
["الفطار","الغداء","العشاء","سناك"].forEach(k=>{const c=el("div",mb,`<h3>${k}</h3>`,"x-card"),sel=el("select",c,"<option value=''>أضف أكلة</option>"+all.map(f=>`<option>${f.n}</option>`).join(""),"x-in"),list=el("div",c,"","x-grid");
const show=()=>{list.innerHTML="";(meals[k]||[]).forEach((n,i)=>{const f=all.find(x=>x.n===n);if(!f)return;const chip=el("button",list,`${n}: ${R[f.r][0]} ×`,"x-chip");chip.style.borderColor=R[f.r][1];chip.onclick=()=>{meals[k].splice(i,1);save("mbMeals",meals);show()}})};
sel.onchange=()=>{if(sel.value){(meals[k]=meals[k]||[]).push(sel.value);save("mbMeals",meals);sel.value="";show()}};show()});

// ===== الماء =====
const day=new Date().toLocaleDateString("en-CA"),wb=page("waterPage","المية","hubPage","#38bdf8"),wc=el("div",wb,"","x-card");
let w=load("mbWater",{});if(w.d!==day)w={d:day,n:0};
const wd=()=>wc.innerHTML=`<div class="x-glass"><i style="height:${Math.min(100,w.n*10)}%"></i></div><b>${w.n} كوب النهارده</b>`;wd();
const flash=ok=>{const f=el("div",document.body,ok?"<b>صحي</b><span>كمّل، اشرب على مدار اليوم</span>":"<b>مش صحي</b><span>كفاية، كتر المية ممكن يضر</span>","x-flash");f.style.background=ok?"#15803d":"#b91c1c";f.onclick=()=>f.remove();setTimeout(()=>f.remove(),1500)};
[["أضف كوب",1],["شيل كوب",-1]].forEach(([t,d])=>el("button",wb,t,"glow-button").onclick=()=>{w.n=Math.max(0,w.n+d);save("mbWater",w);wd();if(d>0)flash(w.n<=10)});

// ===== سجل التمارين =====
const hb=page("logPage","سجل تمارينك","homePage","#c084fc");
const lb=el("button",document.querySelector("#homePage .top-bar"),'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="3" y="12" width="4" height="9"/><rect x="10" y="7" width="4" height="14"/><rect x="17" y="3" width="4" height="18"/></svg>',"x-logbtn");
lb.setAttribute("aria-label","سجل التمارين");
const when=t=>new Date(t).toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),clock=t=>new Date(t).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
lb.onclick=()=>{const h=load("mbLog",[]);hb.innerHTML=h.length?h.map(x=>`<div class="x-card">${x.t?`<b>${when(x.t)}</b><br>الساعة ${clock(x.t)}<br>${x.n} تمارين، ${x.d}`:x}</div>`).join(""):"لسه مفيش تمارين. خلّص أول تمرين وهيظهر هنا.";showPage("logPage")};
const done=document.getElementById("completePage");let was=false;
new MutationObserver(()=>{const on=done.classList.contains("active");if(on&&!was)save("mbLog",[{t:Date.now(),n:document.getElementById("finalExercises").textContent,d:document.getElementById("finalTime").textContent},...load("mbLog",[])].slice(0,30));was=on}).observe(done,{attributes:true});

// ===== الإعدادات =====
const modal=document.getElementById("profileModal"),box=modal.querySelector(".profile-modal-content"),out=document.getElementById("logoutBtn"),edit=document.getElementById("editBodyDataBtn");
box.querySelector(".profile-modal-title").textContent="الإعدادات";
box.insertBefore(edit,out);edit.addEventListener("click",()=>modal.hidden=true);
const t3=el("button",box,"","glow-button");box.insertBefore(t3,out);
let off=load("mbNo3d",false);
const apply=()=>{t3.textContent=off?"تشغيل المدرب 3D":"إخفاء المدرب 3D";document.body.classList.toggle("no3d",off)};
t3.onclick=()=>{off=!off;save("mbNo3d",off);apply()};apply();

// ===== صفحة الإعدادات الكاملة =====
el("style",document.head,`#settingsPage .x-box{display:flex;flex-direction:column;gap:12px}#settingsPage .x-box>*{position:static;width:100%;box-sizing:border-box;margin:0}#settingsPage .profile-preview{display:flex;justify-content:center;width:100%;height:auto;margin:0;background:none;border:0;box-shadow:none;border-radius:0;overflow:visible}#settingsPage .profile-preview img{width:110px;height:110px;border-radius:50%;object-fit:cover}#settingsPage h3{margin-top:10px;color:var(--accent)}body.big-text{zoom:1.15}.x-fig{width:72px;height:96px;vertical-align:middle}`);
const sp=page("settingsPage","الإعدادات","homePage"),pb=document.getElementById("profileImageButton");
[...box.children].filter(c=>!c.matches(".profile-modal-close,.profile-modal-title")).forEach(c=>sp.appendChild(c));
pb.addEventListener("click",e=>{e.stopImmediatePropagation();modal.hidden=true;showPage("settingsPage")},true);
edit.textContent="تعديل بياناتي";
const heading=t=>sp.insertBefore(Object.assign(document.createElement("h3"),{textContent:t}),out);
const btn=(t,fn)=>{const b=el("button",sp,t,"glow-button");b.type="button";sp.insertBefore(b,out);b.onclick=()=>fn(b);return b};
const toggle=(key,label,fn)=>{let v=load(key,false);const b=btn("",()=>{v=!v;save(key,v);set()});const set=()=>{b.textContent=`${label}: ${v?"شغال":"مقفول"}`;fn&&fn(v)};set();return()=>v};
heading("الشكل والصوت");
toggle("mbBig","خط كبير",v=>document.body.classList.toggle("big-text",v));
const sound=toggle("mbSound","صوت عند تغيير التمرين");
let audio;
new MutationObserver(()=>{if(!sound())return;try{audio=audio||new AudioContext();const o=audio.createOscillator();o.connect(audio.destination);o.frequency.value=880;o.start();o.stop(audio.currentTime+.15)}catch{}}).observe(document.getElementById("exerciseName"),{childList:true});
heading("مدة التمرين المفضلة");
const times=el("select",sp,[5,10,15,20,30,45,60].map(v=>`<option value="${v}">${v} دقيقة</option>`).join(""),"x-in");sp.insertBefore(times,out);
const pick=()=>document.querySelector(`.time-option[data-time="${times.value}"]`).click();
times.value=load("mbTime",10);pick();times.onchange=()=>{save("mbTime",+times.value);pick()};
heading("بياناتي المحفوظة على الجهاز");
[["مسح سجل التمارين","mbLog"],["مسح وجباتي","mbMeals"],["تصفير عداد المية","mbWater"]].forEach(([t,k])=>btn(t,()=>{if(!confirm(`متأكد من ${t}؟`))return;try{localStorage.removeItem(k)}catch{}location.reload()}));
heading("الموقع");
btn("مشاركة الموقع",async b=>{const url="https://body7.vercel.app/";try{if(navigator.share)await navigator.share({title:"جسمي",url});else{await navigator.clipboard.writeText(url);b.textContent="اتنسخ الرابط"}}catch{}});
heading("الحساب");

// ===== مجسم العضلات =====
if(window.THREE){
const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setSize(216,288);
const c=new THREE.PerspectiveCamera(30,.75,.1,20),cache={};
const figure=id=>{if(cache[id])return cache[id];
const sc=new THREE.Scene(),g=new THREE.Group();sc.add(g,new THREE.HemisphereLight(0xffffff,0x334455,1.25));
const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});
const base=new THREE.Color(0xaab4c4),hot=new THREE.Color(0xff2d3f);
// نلوّن سطح الجسم نفسه، فالأحمر يطلع على العضلة بالظبط من غير قطع فوقه
const inside={
upperChest:(x,y,z,p)=>p==="torso"&&z>.04&&x>.012&&x<.2&&y>1.45&&y<1.55,
middleChest:(x,y,z,p)=>p==="torso"&&z>.04&&x>.012&&x<.2&&y>1.37&&y<1.45,
lowerChest:(x,y,z,p)=>p==="torso"&&z>.04&&x>.012&&x<.19&&y>1.29&&y<1.37,
upperAbs:(x,y,z,p)=>p==="torso"&&z>.05&&x>.01&&x<.1&&y>1.12&&y<1.27,
lowerAbs:(x,y,z,p)=>p==="torso"&&z>.05&&x>.01&&x<.1&&y>.97&&y<1.11,
obliques:(x,y,z,p)=>p==="torso"&&z>0&&x>.12&&y>.98&&y<1.24,
frontShoulder:(x,y,z,p)=>p==="shoulder"&&z>.035,
sideShoulder:(x,y,z,p)=>p==="shoulder"&&x>.33,
rearShoulder:(x,y,z,p)=>p==="shoulder"&&z<-.035,
quads:(x,y,z,p)=>p==="thigh"&&z>.035&&y<.84,
hamstrings:(x,y,z,p)=>p==="thigh"&&z<-.035&&y<.84,
innerThigh:(x,y,z,p)=>p==="thigh"&&x<.085,
calves:(x,y,z,p)=>p==="calf"&&z<-.01&&y>.13&&y<.4};
inside.upper=(...a)=>["upperChest","middleChest","lowerChest","upperAbs","lowerAbs","obliques","frontShoulder"].some(k=>inside[k](...a));
inside.lower=(...a)=>a[3]==="thigh"||a[3]==="calf";
const add=(geo,x,y,z,part,flat)=>{if(flat)geo.scale(1,1,flat);geo.translate(x,y,z);const P=geo.attributes.position,col=[];for(let i=0;i<P.count;i++){const q=inside[id](Math.abs(P.getX(i)),P.getY(i),P.getZ(i),part)?hot:(part==="torso"&&P.getZ(i)<0&&Math.abs(P.getX(i))<.012&&["rearShoulder","hamstrings","calves"].includes(id))?new THREE.Color(0x3b4352):base;col.push(q.r,q.g,q.b)}geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));g.add(new THREE.Mesh(geo,mat))};
const cyl=(a,b,h,x,y,part,flat)=>add(new THREE.CylinderGeometry(a,b,h,64,64),x,y,0,part,flat),ball=(s,x,y,part)=>add(new THREE.SphereGeometry(s,48,32),x,y,0,part);
ball(.14,0,1.82);cyl(.06,.06,.12,0,1.65);cyl(.25,.18,.62,0,1.28,"torso",.65);cyl(.18,.2,.14,0,.92,"",.65);
[-1,1].forEach(s=>{cyl(.065,.045,.68,s*.34,1.17);ball(.105,s*.29,1.51,"shoulder");cyl(.115,.075,.48,s*.125,.63,"thigh");ball(.074,s*.125,.39);cyl(.08,.04,.42,s*.125,.19,"calf")});
if(["rearShoulder","hamstrings","calves"].includes(id))g.rotation.y=Math.PI;
g.rotation.y+=.25;
const y=/Chest|Abs|obliques|Shoulder/.test(id)?1.35:/quads|ham|inner|calves/.test(id)?.55:1;
c.position.set(0,y,y===1?4:2.6);c.lookAt(0,y,0);r.render(sc,c);
return cache[id]=`<img class="x-fig" alt="" src="${r.domElement.toDataURL()}">`};
const list=document.getElementById("musclesContainer");
const paint=()=>list.querySelectorAll(".muscle-card").forEach(card=>{const id=card.querySelector("input").value,i=card.querySelector(".muscle-icon");if(!i)return;if(id.startsWith("cardio"))i.remove();else i.innerHTML=figure(id)});
new MutationObserver(paint).observe(list,{childList:true});
[["upperBodyBtn","upper"],["lowerBodyBtn","lower"]].forEach(([b,id])=>{document.querySelector(`#${b} .body-icon`).innerHTML=figure(id)});
}

// ===== المدرب 3D =====
if(!window.THREE)return;
const name=document.getElementById("exerciseName"),ex=document.getElementById("exercisePage");
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1.4,.1,100),ren=new THREE.WebGLRenderer({antialias:true,alpha:true});
ren.setSize(308,220);ren.domElement.className="x-3d";name.parentNode.insertBefore(ren.domElement,name.parentNode.firstChild);
cam.position.set(2.6,1.6,4.2);cam.lookAt(0,.8,0);
scene.add(new THREE.HemisphereLight(0xffffff,0x223344,1.1),new THREE.GridHelper(4,8,0x00f5a0,0x223344));
const skin=new THREE.MeshStandardMaterial({color:0x00f5a0}),dark=new THREE.MeshStandardMaterial({color:0xffffff});
const J=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const bone=(p,len,r,m)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.8,Math.abs(len),10),m||skin);b.position.y=len/2;p.add(b)};
const body=J(scene,0,0,0),hip=J(body,0,.95,0),spine=J(hip,0,0,0);bone(spine,.6,.15,dark);
const head=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),skin);head.position.y=.78;spine.add(head);
const limb=(p,x,y,a,b)=>{const s=J(p,x,y,0);bone(s,-a,.07);const e=J(s,0,-a,0);bone(e,-b,.055);return[s,e]};
const arms=[-1,1].map(s=>limb(spine,s*.22,.55,.33,.32)),legs=[-1,1].map(s=>limb(hip,s*.12,0,.47,.48));
const kind=n=>/Push|Shoulder Taps/.test(n)?"push":/Mountain|Plank/.test(n)?"climb":/Russian/.test(n)?"twist":/Leg Raises|Flutter|Toe/.test(n)?"legs":/Crunch|Sit-Up/.test(n)?"crunch":/Bridge/.test(n)?"bridge":/Lunge/.test(n)?"lunge":/Squat|Wall|Deadlift|Burpee/.test(n)?"squat":/Calf/.test(n)?"calf":/Jack|Lateral|Circles/.test(n)?"jack":/Raise|Fly|Box/.test(n)?"raise":"run";
let t=0;
(function loop(){requestAnimationFrame(loop);if(!ex.classList.contains("active"))return;if(!paused)t+=.05;
const n=name.textContent,k=kind(n),s=(Math.sin(t*1.6)+1)/2,w=Math.sin(t*3);
[hip,spine,body,...arms.flat(),...legs.flat()].forEach(o=>o.rotation.set(0,0,0));body.position.set(0,0,0);hip.position.y=.95;
const A=(i,x,z,e)=>{arms[i][0].rotation.set(x,0,z||0);arms[i][1].rotation.x=e||0},L=(i,h,kn,z)=>{legs[i][0].rotation.set(h,0,z||0);legs[i][1].rotation.x=kn||0};
if(k=="squat"){const d=/Wall/.test(n)?1:s;hip.position.y=.95-.4*d;spine.rotation.x=(/Deadlift/.test(n)?1.3:.4)*d;[0,1].forEach(i=>{L(i,-1.3*d,1.9*d,/Sumo|Wide/.test(n)?(i?.3:-.3):0);A(i,-1.4*d)})}
else if(k=="lunge"){hip.position.y=.95-.35*s;L(0,-1.3*s,1.4*s);L(1,.5*s,1.3*s)}
else if(k=="push"||k=="climb"){body.rotation.x=1.35-(k=="push"?0:.1);body.position.set(0,-.02-(k=="push"?.22*s:0),-.6);hip.position.y=.95;[0,1].forEach(i=>A(i,-1.35+(k=="push"?.7*s:0),0,k=="push"?-1.4*s:0));if(k=="climb"){const c=Math.max(0,w);L(0,-1.6*c,1.6*c);const e=Math.max(0,-w);L(1,-1.6*e,1.6*e)}}
else if(["crunch","legs","bridge","twist"].includes(k)){hip.position.y=.18;
if(k=="twist"){spine.rotation.set(-.6,w,0);[0,1].forEach(i=>{L(i,-2,1.6);A(i,-1.4)})}
else{spine.rotation.x=-1.57+(k=="crunch"?.9*s:0);
[0,1].forEach(i=>{if(k=="legs")L(i,-1.57-(/Flutter/.test(n)?-1.1+(i?w:-w)*.25:/Toe/.test(n)?0:-1.5*(1-s)));else L(i,-2.3,1.9);A(i,k=="crunch"?-2.6:/Toe/.test(n)?-1.57-s:0)});
if(/Toe/.test(n))spine.rotation.x=-1.57+.5*s;
if(k=="bridge"){hip.position.y=.18+.3*s;spine.rotation.x=-1.57-.45*s;[0,1].forEach(i=>L(i,-2.2+.6*s,1.9))}}}
else if(k=="jack")[0,1].forEach(i=>{const d=i?1:-1;A(i,0,d*(/Jack/.test(n)?2.8:1.57)*(/Circles/.test(n)?1+w*.1:s),0);if(/Jack/.test(n))L(i,0,0,d*.4*s)});
else if(k=="raise")[0,1].forEach(i=>A(i,-1.57*(/Box/.test(n)?Math.max(0,i?w:-w):s)));
else if(k=="calf"){body.position.y=.15*s}
else[0,1].forEach(i=>{const v=i?w:-w,c=Math.max(0,v);L(i,/Butt/.test(n)?0:-1.4*c,(/Butt/.test(n)?2.2:1.6)*c);A(i,v*.9,0,-1.4)});
ren.render(scene,cam)})();
})();
