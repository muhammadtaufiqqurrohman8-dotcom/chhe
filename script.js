document.documentElement.classList.add("js");
const $=id=>document.getElementById(id),rp=n=>"Rp"+n.toLocaleString("id-ID"),WA="6289504889936";
const C={pink:"#FF6FA6",rose:"#FFB7D0",mint:"#9BE0B4",green:"#2E9B64",pearl:"#FBF3FA",leaf:"#C6EBA0"};
const N={pink:"Pink",rose:"Pink muda",mint:"Hijau mint",green:"Hijau giok",pearl:"Mutiara",leaf:"Hijau daun"},K=Object.keys(C);
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const T={vista:{name:"Vista Star Bracelet",kind:"Gelang",d:"Gelang manik bintang dengan tali serut yang bisa disesuaikan.",p:8000,img:"images/produk-vista.webp"},hermosa:{name:"Hermosa Keychain",kind:"Keychain",d:"Keychain pita mutiara dengan charm kupu-kupu, pita, dan hati.",p:17000,img:"images/produk-leina.webp"},bloom:{name:"Bloom Charm",kind:"Keychain",d:"Charm gantungan pita, bintang, mawar, dan daun hijau.",p:17000,img:"images/produk-bloom.webp"},leina:{name:"Leina Charm Watch",kind:"Jam charm",d:"Jam tangan dengan charm perak: kupu-kupu, lumba-lumba, dan pita.",p:50000,img:"images/produk-hermosa.webp"},pearl:{name:"Pearl Charm Watch",kind:"Jam charm",d:"Jam tangan dengan mutiara, bintang, dan manik ungu.",p:50000,img:"images/produk-pearl.webp"}};
// bead svg
const bead=(x,y,r,c,a="")=>`<g class="b" ${a}><circle cx="${x}" cy="${y}" r="${r}" fill="${C[c]}" stroke="rgba(0,0,0,.15)"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.28}" fill="#fff" opacity=".6"/></g>`;
const pos=(t,n)=>t==="anting"?Array.from({length:n},(_,i)=>[i<3?95:205,80+(i%3)*58]):Array.from({length:n},(_,i)=>{const a=i/n*6.283-1.571,R=t==="gelang"?105:t==="kalung"?112:48,cy=t==="cincin"?185:150;return[150+R*Math.cos(a),cy+R*Math.sin(a)]});
const rad=t=>t==="gelang"?18:t==="kalung"?12:t==="cincin"?13:20;
const cyc=(p,n)=>Array.from({length:n},(_,i)=>p[i%p.length]);
// marquee
$("mq").innerHTML=Array(2).fill(["Gelang","Keychain","Jam Charm","Handmade","Vibes","Pekalongan"].map(w=>`<span>${w} ✦</span>`).join("")).join("");
// sparkles
function burst(x,y,n=10){if(reduce)return;for(let i=0;i<n;i++){const e=document.createElement("i"),s=6+Math.random()*8,c=C[K[i%K.length]];e.className="sp";e.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${c}`;document.body.appendChild(e);const a=Math.random()*6.28,d=40+Math.random()*60;e.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+30}px) scale(0)`,opacity:0}],{duration:700,easing:"ease-out"}).onfinish=()=>e.remove()}}
// qty
const q=Object.fromEntries(Object.keys(T).map(k=>[k,0]));
function sumUI(){waUpdate();const cn=Object.values(q).reduce((a,b)=>a+b,0),bd=$("cbadge");if(+bd.textContent!==cn){bd.textContent=cn;bd.classList.remove("bump");void bd.offsetWidth;bd.classList.add("bump")}$("rows").innerHTML=Object.keys(T).map(k=>`<div class="row"><span><img class="thumb" src="${T[k].img}" alt=""> ${T[k].name} <small>${rp(T[k].p)}</small></span><span class="qty"><button data-k="${k}" data-v="-1" aria-label="Kurangi ${T[k].name}">−</button><output>${q[k]}</output><button data-k="${k}" data-v="1" aria-label="Tambah ${T[k].name}">+</button></span></div>`).join("");
const t=Object.keys(q).reduce((a,k)=>a+q[k]*T[k].p,0),el=$("sum"),f=+el.dataset.v||0;el.dataset.v=t;const t0=performance.now();(function s(n){const p=Math.min(1,(n-t0)/400);el.textContent=rp(Math.round(f+(t-f)*p));if(p<1)requestAnimationFrame(s)})(t0)}
$("rows").onclick=e=>{const b=e.target.closest("button");if(!b)return;q[b.dataset.k]=Math.max(0,q[b.dataset.k]+ +b.dataset.v);sumUI()};
$("clr").onclick=()=>{for(const k in q)q[k]=0;sumUI()};sumUI();
// cards
$("cards").innerHTML=Object.keys(T).map(k=>`<div class="card rv"><div class="ph3"><img src="${T[k].img}" alt="${T[k].name}" loading="lazy"><span class="kind">${T[k].kind}</span></div><h3>${T[k].name}</h3><p class="cd">${T[k].d}</p><div class="pr">${rp(T[k].p)}</div><button class="btn pink" data-add="${k}">Tambah +</button></div>`).join("");
$("cards").onclick=e=>{const b=e.target.closest("[data-add]");if(!b)return;q[b.dataset.add]++;sumUI();const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top,12);b.textContent="Masuk! ✓";setTimeout(()=>b.textContent="Tambah +",900)};
document.querySelectorAll(".card").forEach(c=>{c.addEventListener("pointermove",e=>{if(reduce||e.pointerType==="touch")return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(600px) rotateY(${x*14}deg) rotateX(${-y*14}deg) scale(1.04)`});c.addEventListener("pointerleave",()=>c.style.transform="")});
// form
$("send").onclick=()=>{const m=`Halo Che3.o, saya ${$("fn").value||"calon pelanggan"}. Saya tertarik dengan ${$("fp").value}. ${$("fm").value}`;open(`https://wa.me/${WA}?text=`+encodeURIComponent(m),"_blank","noopener")};
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".rv").forEach(e=>io.observe(e));
// nav
const nav=$("nav"),pill=$("pill"),nl=[...document.querySelectorAll("#links a")];let cur=null;
function mv(a){if(!a){pill.style.opacity=0;return}pill.style.opacity=1;pill.style.width=a.offsetWidth+"px";pill.style.transform="translateX("+a.offsetLeft+"px)"}
nl.forEach(a=>{a.addEventListener("pointerenter",()=>mv(a));a.addEventListener("focus",()=>mv(a));a.addEventListener("click",()=>{nav.classList.remove("open");$("burger").setAttribute("aria-expanded","false");const r=a.getBoundingClientRect();burst(r.left+r.width/2,r.bottom,8)})});
$("links").addEventListener("pointerleave",()=>mv(cur));
const secs=nl.map(a=>document.querySelector(a.getAttribute("href")));
function spy(){const y=scrollY+140;let c=null;secs.forEach((s,i)=>{if(s&&s.offsetTop<=y)c=nl[i]});if(c!==cur){cur=c;nl.forEach(a=>a.classList.toggle("on",a===c));mv(c)}
$("prog").style.transform="scaleX("+(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+")";nav.classList.toggle("sm",scrollY>40)}
addEventListener("scroll",spy,{passive:true});addEventListener("resize",()=>mv(cur));spy();
$("burger").onclick=()=>{const o=nav.classList.toggle("open");$("burger").setAttribute("aria-expanded",o);$("burger").setAttribute("aria-label",o?"Tutup menu":"Buka menu")};
document.querySelector(".logo").onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:"smooth"});const r=e.currentTarget.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,12)};
$("cart").onclick=()=>{const r=$("cart").getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,10)};
$("totop").onclick=e=>{scrollTo({top:0,behavior:"smooth"});const r=e.currentTarget.getBoundingClientRect();burst(r.left+r.width/2,r.top,12)};
$("rl").onclick=()=>$("track").scrollBy({left:-240,behavior:"smooth"});$("rr").onclick=()=>$("track").scrollBy({left:240,behavior:"smooth"});
// whatsapp dari hitung belanja
function waUpdate(){const ks=Object.keys(q).filter(k=>q[k]>0),a=$("waorder"),hn=$("wahint");
if(!ks.length){a.classList.add("off");a.setAttribute("aria-disabled","true");a.href="#";hn.textContent="Tambahkan produk dulu, lalu lanjut ke WhatsApp.";return}
const tot=ks.reduce((s,k)=>s+q[k]*T[k].p,0),ln=ks.map(k=>"- "+q[k]+"x "+T[k].name+" ("+rp(T[k].p)+") = "+rp(q[k]*T[k].p)).join("\n");
a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Halo Che3.o, saya mau pesan:\n"+ln+"\nTotal: "+rp(tot)+"\n\nTerima kasih!");
a.classList.remove("off");a.removeAttribute("aria-disabled");hn.textContent="Pesananmu akan terkirim otomatis sebagai pesan di WhatsApp."}
$("waorder").addEventListener("click",e=>{if(e.currentTarget.classList.contains("off")){e.preventDefault();const hn=$("wahint");hn.classList.remove("shake");void hn.offsetWidth;hn.classList.add("shake")}else{const r=e.currentTarget.getBoundingClientRect();burst(r.left+r.width/2,r.top,12)}});
waUpdate();
// reel: putar video langsung di website
(function(){const reels=[...document.querySelectorAll(".reel")];
function stop(r){const v=r.querySelector("video");if(v&&!v.paused)v.pause();r.classList.remove("playing")}
reels.forEach(r=>{const v=r.querySelector("video"),box=r.querySelector(".rth");if(!v)return;
v.addEventListener("pause",()=>r.classList.remove("playing"));v.addEventListener("play",()=>r.classList.add("playing"));
box.addEventListener("click",e=>{if(e.target.closest(".rig"))return;
if(v.error||v.networkState===3){const ig=r.dataset.ig;if(ig)open(ig,"_blank","noopener");return}
if(v.paused){reels.forEach(o=>{if(o!==r)stop(o)});v.play().catch(()=>{})}else v.pause()})})})();
