const $=i=>document.getElementById(i),still=matchMedia("(prefers-reduced-motion:reduce)").matches;

// the opening picture comes to life once the page has loaded
addEventListener("load",()=>{
 if(still||navigator.connection&&navigator.connection.saveData)return;
 const h=$("hero"),tall=matchMedia("(max-aspect-ratio:1/1)");let v;
 const put=()=>{const n=document.createElement("video");n.muted=n.loop=n.playsInline=true;n.setAttribute("muted","");n.setAttribute("aria-hidden","true");n.src=tall.matches?"img/hero-tall.mp4":"img/hero-wide.mp4";
  n.style.opacity=0;n.addEventListener("playing",()=>{n.style.opacity=1;if(v)v.remove();v=n},{once:true});h.insertBefore(n,h.querySelector(".say"));n.play().catch(()=>n.remove())};
 put();tall.addEventListener("change",put);
 new IntersectionObserver(e=>{if(v)e[0].isIntersecting?v.play().catch(()=>{}):v.pause()}).observe(h);
});

// sounds only ever play when somebody taps
let quiet=false;const kept={};
const sound=n=>{if(quiet)return;const a=kept[n]||(kept[n]=new Audio("snd/"+n+".mp3"));a.currentTime=0;a.play().catch(()=>{})};

// a splash of water drops
const splash=(box,x,y,n=16)=>{if(still)return;for(let i=0;i<n;i++){const d=document.createElement("i");d.className="drop";d.style.setProperty("--w",8+Math.random()*20+"px");if(x!=null){d.style.setProperty("--x",x+"px");d.style.setProperty("--y",y+"px")}box.append(d);
 const a=-Math.PI*(.08+.84*Math.random()),r=90+Math.random()*190,dx=Math.cos(a)*r,dy=Math.sin(a)*r;
 d.animate([{transform:"translate(-50%,-50%) rotate(-45deg)"},{transform:`translate(${dx}px,${dy}px) rotate(-20deg)`,offset:.45,easing:"ease-in"},{transform:`translate(${dx*1.5}px,${dy*.2+150}px) scale(.3)`,opacity:0}],{duration:650+Math.random()*350,easing:"ease-out"}).onfinish=()=>d.remove()}};

// a whole race
const film=$("film"),playit=$("playit");
const start=()=>{playit.hidden=true;film.controls=true;film.play().catch(()=>{playit.hidden=false});film.focus({preventScroll:true})};
playit.addEventListener("click",start);
film.addEventListener("ended",()=>{film.controls=false;playit.hidden=false;playit.querySelector("span").textContent="Play it again"});
$("go").addEventListener("click",start);

// the three moves
const demo=$("demo"),labels={steer:"Holding the left side of the screen, then the right",jump:"Swiping up to jump over a rock",boost:"Tapping the full battery to zoom ahead"};
let seen=false;
const run=()=>{if(still)demo.controls=true;else if(seen)demo.play().catch(()=>{})};
document.querySelectorAll(".moves button").forEach(b=>b.addEventListener("click",()=>{const m=b.dataset.m;document.querySelectorAll(".moves button").forEach(o=>o.setAttribute("aria-pressed",o==b));
 demo.poster="img/how-"+m+".jpg";demo.src="img/how-"+m+".mp4";demo.setAttribute("aria-label",labels[m]);run()}));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen?run():demo.pause()},{threshold:.25}).observe(demo);

// pick a buddy and a floatie
const B=["Penguin","Bear","Duck","Crocodile","Elephant","Frog","Dachshund"],F=["Rubber ring","Shark","Unicorn","Doughnut","Lilo","Striped ring","Banana"];
const make=(box,list,name,pic,on)=>box.innerHTML=list.map((n,i)=>`<label><input type="radio" name="${name}" value="${i}"${i==on?" checked":""}><img src="img/${pic}${i}.webp" alt="" loading="lazy" width="220" height="165">${n}</label>`).join("");
make($("buddies"),B,"b","face",5);make($("floaties"),F,"f","ride",0);
for(const i of ["buddies","floaties"])$(i).insertAdjacentHTML("beforeend",'<div class="lots"><b aria-hidden="true">?</b><span>Lots more!</span></div>');
const star=$("star");let was="5";
const hop=()=>{star.classList.remove("pop");void star.offsetWidth;star.classList.add("pop");splash(star)};
$("ride").addEventListener("animationend",()=>star.classList.remove("pop"));
$("form").addEventListener("change",()=>{const d=new FormData($("form")),b=d.get("b"),f=d.get("f"),t=B[b]+" on the "+F[f],p=new Image();
 p.onload=()=>{$("ride").src=p.src;$("says").textContent=t;hop()};p.src=`img/c${b}${f}.webp`;sound(b!=was?"b"+b:"splash");was=b});
star.addEventListener("click",()=>{sound("b"+was);hop()});
$("hush").addEventListener("click",()=>{quiet=!quiet;$("hush").textContent=quiet?"Turn sounds on":"Turn sounds off"});

// Quackers comes down the slide as you scroll, and lands in front of you
const find=$("find"),pin=find.querySelector(".pin"),duck=find.querySelector(".duck"),back=find.querySelector(".back"),front=find.querySelector(".front"),hello=find.querySelector(".hello"),hit=$("hit");
let end,L,W,H,kx,ky,ox,oy,down=false,turn=0,spin=0,held=null,far=0;
const round=n=>((Math.round(n)%24)+24)%24;
const face=(n,quack)=>{const r=quack?2:4;duck.style.backgroundImage=quack?"url(img/quackers-quack.webp)":"";duck.style.backgroundSize=`600% ${r*100}%`;duck.style.backgroundPosition=`${n%6*20}% ${Math.floor(n/6)*100/(r-1)}%`};
const fit=()=>{W=pin.clientWidth;H=pin.clientHeight;const a=W/H,n=a<.62?"tallphone":a<1.05?"talltab":a<1.62?"widetab":"widephone",q=PATHS[n];
 L=q.l;const up=a<1.05;kx=W/q.s[0];ky=H*(up?.84:1.05)/q.s[1];ox=0;oy=up?H*.17:-H*.01;end={x:W*(up?.5:a<1.62?.8:.79),y:H*(up?.83:.7),w:Math.min(up?W*.8:W*.4,H*(up?.42:.62))};
 if(back.dataset.n!=n){back.src=`img/${n}_back.webp`;front.src=`img/${n}_front.webp`;back.dataset.n=n}
 for(const i of[back,front])i.style.cssText=`left:${ox}px;top:${oy}px;width:${q.s[0]*kx}px;height:${q.s[1]*ky}px`;
 hello.style.cssText=a>=1.05?`left:${W*.36}px;top:${H*.5}px;max-width:${W*.42}px`:`left:${W*.05}px;top:${H*.02}px;right:${W*.05}px`;draw()};
const spot=t=>{const n=L.length-1,f=Math.min(n-.001,t*n),i=Math.floor(f),k=f-i,p=L[i],q=L[i+1];return{x:ox+(p[0]+(q[0]-p[0])*k)*kx,y:oy+(p[1]+(q[1]-p[1])*k)*ky,w:(p[2]+(q[2]-p[2])*k)*kx,dx:(q[0]-p[0])*kx,dy:(q[1]-p[1])*ky}};
const draw=()=>{const r=find.getBoundingClientRect(),go=find.offsetHeight-H,t=still||go<=0?1:Math.min(1,Math.max(0,-r.top/(go*.88))),ride=Math.min(1,t/.8),j=Math.max(0,(t-.8)/.2),p=spot(.04+ride*.9),here=t>=.995;
 let big=Math.max(p.w*2.3,74),lean=Math.atan2(p.dx,Math.max(p.dy,1))*180/Math.PI;
 if(j){p.x+=(end.x-p.x)*j;p.y+=(end.y-p.y)*j-Math.sin(j*Math.PI)*H*.34;big+=(end.w-big)*j*j;lean*=1-j}duck.style.zIndex=j?3:"";
 duck.style.width=duck.style.height=big+"px";duck.style.transform=`translate(${p.x-big/2}px,${p.y-big*.68}px)`;
 if(here!=down){down=here;hit.classList.toggle("on",here);duck.classList.toggle("in",here);turn=0;if(here){splash(pin,p.x-big*.2,p.y,14);splash(pin,p.x+big*.2,p.y,14)}}
 if(here){hit.style.width=hit.style.height=big*.74+"px";hit.style.transform=`translate(${p.x-big*.37}px,${p.y-big*.55}px)`}
 if(!spin&&!held)face(round(here?turn:lean/15))};
let ask=0;addEventListener("scroll",()=>{if(!ask)ask=requestAnimationFrame(()=>{ask=0;draw()})},{passive:true});fit();new ResizeObserver(fit).observe(pin);
// tap him and he quacks. Put a finger on him and he turns
hit.addEventListener("pointerdown",e=>{held={x:e.clientX,t:turn};far=0;hit.setPointerCapture(e.pointerId)});
hit.addEventListener("pointermove",e=>{if(!held)return;far=Math.max(far,Math.abs(e.clientX-held.x));if(far>8){turn=held.t+(e.clientX-held.x)/14;face(round(turn))}});
for(const n of["pointerup","pointercancel"])hit.addEventListener(n,()=>held=null);
hit.addEventListener("click",()=>{if(far>8)return;turn=0;sound("quack");clearInterval(spin);spin=0;if(still)return;let n=0;face(0,true);spin=setInterval(()=>{if(++n>11){clearInterval(spin);spin=0;face(0)}else face(n,true)},60)});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){new Image().src="img/quackers-quack.webp";o.disconnect()}},{rootMargin:"600px"}).observe(find);
