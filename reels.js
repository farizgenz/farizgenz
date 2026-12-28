/* reelsShortsVt farizgenz: Reels/Shorts/VT sama persis RizzAdult, data farizgenzSite/reels (terpisah) */
function escR(x){return String(x||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function filmBaruHariIni(f){
  let ts=Number(f&&f.createdAt);
  if(!ts||!isFinite(ts))return false;
  if(ts<100000000000)ts*=1000;
  const d=new Date(ts),n=new Date();
  return d.getFullYear()===n.getFullYear()&&d.getMonth()===n.getMonth()&&d.getDate()===n.getDate();
}
function embedUrlFgz(raw){
  let s=String(raw||"").trim();if(!s)return "";
  if(/<script[\s>]/i.test(s))return null;
  const m=s.match(/<iframe\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i);
  if(m)s=(m[1]||m[2]||m[3]||"").trim();
  else if(/</.test(s))return null;
  s=s.replace(/&amp;/gi,"&");
  if(s.indexOf("//")===0)s="https:"+s;
  let u;try{u=new URL(s);}catch(e){return null;}
  if(u.protocol==="http:")u.protocol="https:";
  if(u.protocol!=="https:")return null;
  const host=u.hostname.toLowerCase().replace(/^www\./,"");
  const seg=u.pathname.split("/").filter(Boolean);
  const idOk=/^[A-Za-z0-9_-]+$/;
  if(host==="youtu.be"&&seg[0]&&idOk.test(seg[0]))return "https://www.youtube-nocookie.com/embed/"+seg[0]+"?rel=0";
  if(host==="youtube.com"||host==="m.youtube.com"||host==="youtube-nocookie.com"){
    let id=u.searchParams.get("v")||"";
    if(!id&&["embed","shorts","live","v"].includes(seg[0]))id=seg[1]||"";
    if(id&&idOk.test(id))return "https://www.youtube-nocookie.com/embed/"+id+"?rel=0";
    return null;
  }
  if(host==="vimeo.com"||host==="player.vimeo.com"){
    const id=seg.find(x=>/^\d+$/.test(x))||"";
    if(id)return "https://player.vimeo.com/video/"+id;
    return null;
  }
  if(host==="dai.ly"&&seg[0]&&idOk.test(seg[0]))return "https://www.dailymotion.com/embed/video/"+seg[0];
  if(host==="dailymotion.com"||host==="geo.dailymotion.com"){
    let id="";
    if(seg[0]==="video")id=(seg[1]||"").split("_")[0];
    else if(seg[0]==="embed"&&seg[1]==="video")id=seg[2]||"";
    if(id&&idOk.test(id))return "https://www.dailymotion.com/embed/video/"+id;
    return null;
  }
  return u.href;
}
/* reelsShortsVt: Reels/Shorts/VT di bawah jumbotron utama + page /reels */
(function(){
let REELS=[],reelsIdx=0,playingCard=null;
const track=document.getElementById("reelsTrack"),grid=document.getElementById("reelsGrid"),
      secHome=document.getElementById("reelsHome"),secPage=document.getElementById("reelsPage");
if(!track&&!grid)return;
function boleh(){return true;}
function isDirect(u){return /\.(mp4|webm|mov)(\?|#|$)/i.test(String(u||""));}
function embedOf(r){if(r.embed)return embedUrlFgz(r.embed)||"";if(r.link&&!isDirect(r.link))return embedUrlFgz(r.link)||"";return "";}
function posterOf(r){
  if(r.poster)return r.poster;
  const e=embedOf(r),m=e.match(/youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]+)/);
  return m?"https://i.ytimg.com/vi/"+m[1]+"/hqdefault.jpg":"";
}
function embedAuto(url,muted){
  const sep=url.includes("?")?"&":"?";
  let extra="autoplay=1";
  if(/youtube-nocookie\.com/.test(url))extra+="&playsinline=1"+(muted?"&mute=1":"");
  else if(/player\.vimeo\.com/.test(url))extra+=(muted?"&muted=1":"");
  else if(/dailymotion\.com/.test(url))extra+=(muted?"&mute=1":"");
  return url+sep+extra;
}
function cardHtml(r,i){
  const poster=posterOf(r),direct=r.link&&isDirect(r.link)?r.link:"";
  let media="";
  if(direct)media='<video src="'+escR(direct)+'" muted loop playsinline preload="metadata"'+(poster?' poster="'+escR(poster)+'"':"")+'></video>';
  else if(poster)media='<img class="reel-poster" loading="lazy" decoding="async" src="'+escR(poster)+'" alt="">';
  return '<article class="reel-card" data-reel-idx="'+i+'" title="'+escR(r.t||"Reels")+'">'+media
    +'<div class="reel-play">▶</div>'
    +(filmBaruHariIni(r)?'<span class="new-ribbon" aria-label="Reels baru hari ini">NEW</span>':"")
    +'<div class="reel-judul">'+escR(r.t||"Reels")+'</div></article>';
}
function stopCard(card){
  if(!card)return;
  const v=card.querySelector("video");if(v)v.pause();
  const f=card.querySelector("iframe.reel-embed");if(f)f.remove();
  card.classList.remove("sedang-play");
  if(playingCard===card)playingCard=null;
}
function stopAll(){document.querySelectorAll(".reel-card.sedang-play").forEach(stopCard);playingCard=null;}
function playCard(card){
  if(!card||!boleh())return;
  if(document.getElementById("player")&&document.getElementById("player").style.display==="flex")return;
  if(playingCard&&playingCard!==card)stopCard(playingCard);
  const r=REELS[Number(card.dataset.reelIdx)];if(!r)return;
  const v=card.querySelector("video");
  if(v){card.classList.add("sedang-play");playingCard=card;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{});return;}
  const e=embedOf(r);
  if(e){
    if(!card.querySelector("iframe.reel-embed")){
      const f=document.createElement("iframe");
      f.className="reel-embed";f.src=embedAuto(e,true);f.title=r.t||"Reels";
      f.setAttribute("allow","accelerometer; autoplay; encrypted-media; picture-in-picture");
      f.setAttribute("allowfullscreen","");
      card.insertBefore(f,card.querySelector(".reel-play"));
    }
    card.classList.add("sedang-play");playingCard=card;
  }
}
function panahUpdate(){if(!track)return;
  const prev=document.getElementById("reelsPrev"),next=document.getElementById("reelsNext");
  const bisa=track.scrollWidth>track.clientWidth+8;
  prev.style.display=next.style.display=bisa?"":"none";
  prev.disabled=track.scrollLeft<=4;
  next.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-4;
}
window.reelsSyncHome=function(){if(!secHome)return;
  const tampil=REELS.length>0&&!!track;
  secHome.hidden=!tampil;
  secHome.style.display=tampil?"":"none";
  if(tampil){panahUpdate();pilihKiri();}
  else if(playingCard&&track.contains(playingCard))stopCard(playingCard);
};
function renderReels(){
  if(track)track.innerHTML=REELS.slice(0,10).map(cardHtml).join("");
  if(grid)grid.innerHTML=REELS.length?REELS.map(cardHtml).join(""):'<p>Belum ada Reels/Shorts/VT.</p>';
  const ls=document.getElementById("reelsLihatSemua");if(ls)ls.hidden=REELS.length<=10;
  playingCard=null;
  window.reelsSyncHome();
}
/* HP: reels paling kiri yang terlihat otomatis play, berganti mengikuti slide */
function pilihKiri(){
  if(window.innerWidth>760||!track||!REELS.length)return;
  if(!boleh()){stopAll();return;}
  const sr=secHome.getBoundingClientRect();
  if(sr.bottom<70||sr.top>window.innerHeight-40){if(playingCard&&track.contains(playingCard))stopCard(playingCard);return;}
  const tr=track.getBoundingClientRect();
  let best=null,bestLeft=1e9;
  track.querySelectorAll(".reel-card").forEach(c=>{
    const r=c.getBoundingClientRect();
    const terlihat=Math.min(r.right,tr.right)-Math.max(r.left,tr.left);
    if(terlihat>r.width*0.55&&r.left<bestLeft){bestLeft=r.left;best=c;}
  });
  if(best&&best!==playingCard)playCard(best);
  else if(!best&&playingCard&&track.contains(playingCard))stopCard(playingCard);
}
let scrollTick=false;
if(track)track.addEventListener("scroll",()=>{
  panahUpdate();
  if(!scrollTick){scrollTick=true;requestAnimationFrame(()=>{scrollTick=false;pilihKiri();});}
},{passive:true});
window.addEventListener("scroll",()=>{if(window.innerWidth<=760)pilihKiri();},{passive:true});
window.addEventListener("resize",()=>{panahUpdate();pilihKiri();});
setInterval(()=>{if(window.innerWidth<=760)pilihKiri();},700);
const _rp=document.getElementById("reelsPrev");if(_rp)_rp.onclick=()=>track.scrollBy({left:-track.clientWidth,behavior:"smooth"});
const _rn=document.getElementById("reelsNext");if(_rn)_rn.onclick=()=>track.scrollBy({left:track.clientWidth,behavior:"smooth"});
/* Desktop: hover otomatis play, lepas hover berhenti */
const hoverMq=window.matchMedia("(hover:hover) and (min-width:761px)");
[track,grid].filter(Boolean).forEach(box=>{
  box.addEventListener("mouseover",e=>{
    if(!hoverMq.matches)return;
    const c=e.target.closest(".reel-card");
    if(c&&!c.contains(e.relatedTarget))playCard(c);
  });
  box.addEventListener("mouseout",e=>{
    if(!hoverMq.matches)return;
    const c=e.target.closest(".reel-card");
    if(c&&!c.contains(e.relatedTarget))stopCard(c);
  });
  box.addEventListener("click",e=>{
    const c=e.target.closest(".reel-card");
    if(c)openReelsPlayer(Number(c.dataset.reelIdx));
  });
});
/* Page khusus /reels */
window.openReelsPage=function(){location.href="reels.html";};
const _ls=document.getElementById("reelsLihatSemua");if(_ls)_ls.onclick=()=>openReelsPage();
/* Player besar vertikal + sebelumnya/berikutnya */
window.reelsPlayerReset=function(){
  const box=document.querySelector(".player-box");if(box)box.classList.remove("reels-mode");
  const nav=document.getElementById("reelsNav");if(nav)nav.hidden=true;
};
function openReelsPlayer(i){
  if(!REELS.length)return;
  reelsIdx=((i%REELS.length)+REELS.length)%REELS.length;
  const r=REELS[reelsIdx];
  stopAll();
  document.querySelector(".player-box").classList.add("reels-mode");
  document.getElementById("reelsNav").hidden=REELS.length<2;
  document.getElementById("playerTitle").textContent=r.t||"Reels";
  document.getElementById("playerMeta").textContent="Reels/Shorts/VT · "+(reelsIdx+1)+" dari "+REELS.length;
  document.getElementById("player").style.display="flex";
  const scr=document.getElementById("playerScreen");scr.style.padding="0";
  if(r.link&&isDirect(r.link)){
    scr.innerHTML='<video src="'+escR(r.link)+'" controls autoplay loop playsinline style="width:100%;height:100%;border-radius:18px;background:#000;object-fit:contain"></video>';
  }else{
    const e=embedOf(r);
    if(e)scr.innerHTML='<iframe src="'+escR(embedAuto(e,false))+'" title="'+escR(r.t||"Reels")+'" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" style="width:100%;height:100%;border:0;border-radius:18px;background:#000"></iframe>';
    else scr.innerHTML='<div style="font-size:3rem">▶</div><div>Link reels tidak valid.</div>';
  }
}
document.getElementById("reelsPlayerPrev").onclick=()=>openReelsPlayer(reelsIdx-1);
document.getElementById("reelsPlayerNext").onclick=()=>openReelsPlayer(reelsIdx+1);
document.addEventListener("keydown",e=>{
  if(document.getElementById("player").style.display!=="flex")return;
  if(!document.querySelector(".player-box.reels-mode"))return;
  if(e.key==="ArrowRight")openReelsPlayer(reelsIdx+1);
  else if(e.key==="ArrowLeft")openReelsPlayer(reelsIdx-1);
});
const _pc=document.getElementById("playerClose");if(_pc)_pc.onclick=function(){document.getElementById("player").style.display="none";document.getElementById("playerScreen").innerHTML="";stopAll();};
const _pl=document.getElementById("player");if(_pl)_pl.addEventListener("click",function(e){if(e.target===_pl)_pc.click();});
try{
  firebase.database().ref("farizgenzSite/reels").on("value",snap=>{
    const v=snap.val()||{};
    REELS=Object.entries(v).map(([id,r])=>Object.assign({_id:id},r))
      .filter(r=>r&&(r.link||r.embed))
      .sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
    renderReels();
  });
}catch(e){}
})();
