// Відправка заявок із форм сайту в базу (колекція "leads"). Файли поки не передаються, лише їхні назви.
import{initializeApp}from"https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import{getFirestore,collection,addDoc,serverTimestamp}from"https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
if(!window.__leadInit){window.__leadInit=1;
const app=initializeApp({apiKey:"AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",authDomain:"neonio-a0e8b.firebaseapp.com",projectId:"neonio-a0e8b",storageBucket:"neonio-a0e8b.firebasestorage.app",messagingSenderId:"180671173395",appId:"1:180671173395:web:4ebe559425c2d8b8de80e6"});
const db=getFirestore(app);
document.querySelectorAll("form#leadForm,form#priceCalcForm").forEach(f=>f.addEventListener("submit",async e=>{
 e.preventDefault();const btn=f.querySelector("[type=submit]"),t=btn&&btn.textContent;
 const fd=new FormData(f),o={page:location.pathname,form:f.id},files=[];
 for(const[k,v]of fd.entries()){if(v instanceof File){if(v.name)files.push(v.name);continue}
  const key=k.replace(/\[\]$/,"");if(k.endsWith("[]"))(o[key]=o[key]||[]).push(v);else o[key]=v}
 if(files.length)o.files=files;o.status="new";o.ts=serverTimestamp();
 try{if(btn){btn.disabled=true;btn.textContent="Надсилаю…"}
  await addDoc(collection(db,"leads"),o);alert("Дякуємо! Заявку надіслано, ми зв’яжемося з вами.");f.reset()}
 catch(err){alert("Не вдалося надіслати заявку. Спробуйте ще раз або напишіть нам у Telegram.")}
 finally{if(btn){btn.disabled=false;btn.textContent=t}}}))}
