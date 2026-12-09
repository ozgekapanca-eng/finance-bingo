import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {getAuth,signInAnonymously,onAuthStateChanged,signInWithEmailAndPassword} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import {getDatabase,ref,onValue,set,update,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js';
export const app=initializeApp({apiKey:'AIzaSyAhoZmxYaVt7jDyxsx8v07qaF2yXIHyYTQ',authDomain:'finance-party.firebaseapp.com',databaseURL:'https://finance-party-default-rtdb.europe-west1.firebasedatabase.app',projectId:'finance-party',appId:'1:764772591384:web:2ae9dc9bfc8ac660baa06d'}),auth=getAuth(app),db=getDatabase(app),root='yilbasiBingo2026',admin='o2AAy95pdGN5gO5X5DmStpEWYCY2';
export {ref,onValue,set,update,runTransaction,serverTimestamp,signInAnonymously,onAuthStateChanged,signInWithEmailAndPassword};
export const pools=[['🚙 Transit','🚐 Courier','🚛 Ford Trucks','🇷🇴 Craiova','🏭 Yeniköy','🏗️ Kocaeli','⚡ Elektrikli araç','🚚 F-MAX','🔧 Üretim','🌍 İhracat','🏆 Rekor','🤝 Müşteri','💡 İnovasyon','🤖 Yapay zekâ','💻 Dijitalleşme'],['💸 Bütçe','🔮 Forecast','📈 EBITDA','💰 Cash Flow','🧮 Excel','💵 Tasarruf','📉 Maliyet','💱 Kur','💎 Kârlılık','💳 Yatırım','🎯 Target','📊 Business Plan','⚠️ Risk','⚙️ Verimlilik','🚀 Büyüme'],['🤭 Çok kısa anlatacağım','📑 Son bir slide','☕ Kahve','🎙️ Beni duyabiliyor musunuz?','😅 Zorlu bir yıl','🔇 Mikrofon kapalı','🤯 Challenge','🤫 Offline konuşalım','🪄 Bir şekilde çözeriz','🏃 Hızlıca geçiyorum','⏰ Deadline','🧩 Sinerji','✅ Aksiyon alalım','🙈 Detaya girmeyeceğim','😂 Gelecek sene bakarız'],['🎄 Yeni yıl','🎆 2027','🎁 Sürpriz','😊 Mutluluk','🥳 Kutlama','🎀 Hediye','🌠 Dilek','🏖️ Tatil','🍀 Sağlık','🏅 Başarı','👏 Alkış','✨ Umut','🤩 Heyecan','❤️ Ekip ruhu','🙏 Teşekkürler']];
export const lines=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]];
export const completed=p=>lines.filter(l=>l.every(i=>p.marks?.[i]===true));
export const wins=p=>completed(p).length===4;
export const near=p=>!wins(p)&&Object.values(p.marks||{}).filter(x=>x===true).length===15;
export const stages=[['first','🥉 Birinci Çinko',1],['second','🥈 İkinci Çinko',2],['bingo','🏆 BİNGO',4]];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function card(){return shuffle(pools.flatMap((p,k)=>shuffle(p.map((_,i)=>k*15+i)).slice(0,4)));}
export const word=i=>pools.flat()[i];
export const signature=c=>[...c].sort((a,b)=>a-b).join('-');
export function snow(){for(let i=0;i<35;i++){let s=document.createElement('span');s.className='snow';s.textContent='❄';s.style.left=Math.random()*100+'%';s.style.animationDuration=5+Math.random()*10+'s';s.style.animationDelay=-Math.random()*15+'s';s.style.fontSize=8+Math.random()*17+'px';document.body.append(s)}}
export function celebrate(){for(let i=0;i<70;i++){let s=document.createElement('span');s.className='confetti';s.style.left=Math.random()*100+'%';s.style.background=['#ffd77e','#e84e62','#52e5a0','#fff'][i%4];s.style.animationDelay=Math.random()*.6+'s';document.body.append(s);setTimeout(()=>s.remove(),3500)}}
