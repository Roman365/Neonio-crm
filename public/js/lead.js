// Заявки з форм сайту: дані йдуть у базу (колекція "leads"), файли клієнта — шматками в "leadf".
import{initializeApp}from"https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import{getFirestore,collection,addDoc,setDoc,doc,Bytes,serverTimestamp}from"https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
if(!window.__leadInit){window.__leadInit=1;
const app=initializeApp({apiKey:"AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",authDomain:"neonio-a0e8b.firebaseapp.com",projectId:"neonio-a0e8b",storageBucket:"neonio-a0e8b.firebasestorage.app",messagingSenderId:"180671173395",appId:"1:180671173395:web:4ebe559425c2d8b8de80e6"});
const EN=document.documentElement.lang==="en",L10=(u,e)=>EN?e:u;
const db=getFirestore(app),MAXF=5,MAXB=8*1048576,CH=900000;
const mb=b=>(b/1048576).toFixed(1).replace(".",EN?".":",")+(EN?" MB":" МБ");
// великі фото зменшуються, макети (SVG, PDF, AI, CDR, DXF) ідуть без змін
async function shrink(f){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size<1500000)return f;
 try{const b=await createImageBitmap(f,{imageOrientation:"from-image"}),k=Math.min(1,2400/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);
  const o=await new Promise(r=>c.toBlob(r,"image/jpeg",.86));return o&&o.size<f.size?new File([o],f.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"}):f}catch(e){return f}}
async function sendFiles(L,say){const a=crypto.getRandomValues(new Uint8Array(20)),fid=[...a].map(x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join(""),fm=[];
 const all=L.reduce((s,f)=>s+f.size,0);let done=0;
 for(let i=0;i<L.length;i++){const f=L[i],u=new Uint8Array(await f.arrayBuffer()),n=Math.max(1,Math.ceil(u.length/CH));
  for(let j=0;j<n;j++){const part=u.slice(j*CH,(j+1)*CH);await setDoc(doc(db,"leadf",fid+"_"+i+"_"+j),{d:Bytes.fromUint8Array(part),ts:serverTimestamp()});done+=part.length;say(L10("Надсилаю файли: ","Uploading files: ")+Math.round(done/all*100)+"%")}
  fm.push({n:f.name.slice(0,120),s:f.size,t:(f.type||"").slice(0,60),c:n})}
 return{fid,fm}}
document.querySelectorAll("form#leadForm,form#priceCalcForm,form#reviewForm").forEach(f=>{
 const btn=f.querySelector("[type=submit]"),inp=f.querySelector("input[type=file]"),st=document.createElement("p");st.className="fm-st w";st.setAttribute("role","status");(btn||f.lastElementChild).after(st);
 const say=(t,k)=>{st.textContent=t;st.className="fm-st w"+(k?" "+k:"")};
 const check=()=>{const L=inp?[...inp.files]:[];if(L.length>MAXF)return L10("Можна додати до "+MAXF+" файлів.","You can attach up to "+MAXF+" files.");return""};
 if(inp)inp.addEventListener("change",()=>{const e=check();say(e||([...inp.files].length?L10("Додано: ","Added: ")+[...inp.files].map(x=>x.name+" ("+mb(x.size)+")").join(", "):""),e?"bad":"")});
 f.addEventListener("submit",async e=>{e.preventDefault();if(btn&&btn.disabled)return;const er=check();if(er)return say(er,"bad");
  const t=btn&&btn.textContent,fd=new FormData(f),o={page:location.pathname,form:f.id},names=[],L=[];
  for(const[k,v]of fd.entries()){if(v instanceof File){if(v.name){names.push(v.name);L.push(v)}continue}
   const key=k.replace(/\[\]$/,"");if(k.endsWith("[]"))(o[key]=o[key]||[]).push(v);else o[key]=v}
  if(btn){btn.disabled=true;btn.textContent=L10("Надсилаю…","Sending…")}say("");let lost=false;
  try{
   if(L.length){o.files=names;try{const S=[];for(const x of L)S.push(await shrink(x));if(S.reduce((s,x)=>s+x.size,0)>MAXB){say(L10("Файли разом більші за "+mb(MAXB)+". Приберіть частину або надішліть їх у Telegram.","The files are over "+mb(MAXB)+" in total. Remove some or send them on Telegram."),"bad");return}Object.assign(o,await sendFiles(S,say))}catch(x){lost=true;o.filesLost="так, клієнт прикріпив файли, але вони не завантажились"}}
   o.status="new";o.ts=serverTimestamp();await addDoc(collection(db,"leads"),o);
   f.reset();say(lost?L10("Заявку надіслано, але файли не завантажились. Надішліть їх, будь ласка, у Telegram @neonio_ua.","Your request was sent, but the files didn’t upload. Please send them on Telegram: @neonio_ua."):f.dataset.ok||L10("Дякуємо! Заявку надіслано, ми зв’яжемося з вами.","Thank you! We’ve received your request and will get back to you."),lost?"bad":"ok");
   window.dispatchEvent(new CustomEvent("neonio-lead",{detail:{form:f.id,files:names.length}}))
  }catch(err){say(L10("Не вдалося надіслати заявку. Спробуйте ще раз або напишіть нам у Telegram @neonio_ua.","Your request wasn’t sent. Try again or message us on Telegram: @neonio_ua."),"bad")}
  finally{if(btn){btn.disabled=false;btn.textContent=t}}})})}
