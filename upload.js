(function(){
let btn=document.createElement('div');
btn.style.cssText='position:fixed;left:40%;bottom:0;width:20%;height:62px;z-index:9998;cursor:pointer';
document.body.appendChild(btn);
let input=document.createElement('input');
input.type='file';input.accept='video/*,image/*';input.style.display='none';
document.body.appendChild(input);
btn.onclick=function(){input.click();};
input.onchange=function(){
let f=input.files[0];if(!f)return;
let caption=prompt('Write caption for your video')||'';
let url=URL.createObjectURL(f);
let song=null;
try{song=JSON.parse(localStorage.getItem('kelvick_song')||'null');}catch(e){}
let p=document.createElement('div');
p.style.cssText='position:fixed;inset:0;z-index:10004;background:#000;color:#fff';
let media=f.type.startsWith('video/')?'<video src="'+url+'" style="width:100%;height:100%;object-fit:cover" autoplay loop controls></video>':'<img src="'+url+'" style="width:100%;height:100%;object-fit:cover">';

p.innerHTML=media+
'<div id="closeUpload" style="position:absolute;top:18px;left:18px;font-size:28px;cursor:pointer;text-shadow:0 1px 4px #000">✕</div>'+
'<div style="position:absolute;left:16px;bottom:90px;right:90px;text-shadow:0 1px 4px #000"><b>@Emmanuel</b><div style="margin-top:6px">'+caption+'</div>'+(song?'<div style="margin-top:8px">🎵 '+song.title+' - '+song.artist+'</div>':'')+'</div>'+
'<div style="position:absolute;right:14px;bottom:110px;text-align:center;font-size:30px"><div id="upLike" style="cursor:pointer">🤍</div><div style="font-size:13px;margin-bottom:18px" id="upLikeCount">0</div><div>💬</div><div style="font-size:13px;margin-bottom:18px">0</div><div id="upShare" style="cursor:pointer">📤</div><div style="font-size:13px">Share</div></div>';
document.body.appendChild(p);
 let vid=p.querySelector('video');if(vid){vid.removeAttribute('controls');vid.onclick=function(){if(vid.paused)vid.play();else vid.pause();};} 
if(song&&song.preview){let a=new Audio(song.preview);a.loop=true;a.play().catch(()=>{});p._audio=a;}
document.getElementById('closeUpload').onclick=function(){if(p._audio)p._audio.pause();p.remove();};
let liked=false;
document.getElementById('upLike').onclick=function(){
liked=!liked;
this.textContent=liked?'❤️':'🤍';
document.getElementById('upLikeCount').textContent=liked?'1':'0';
};
document.getElementById('upShare').onclick=function(){
window.open('https://wa.me/?text='+encodeURIComponent('Watch my Kelvick video: '+caption+' https://sofiamartha260-svg.github.io/kelvick/'));
};
};
})();
setInterval(function(){let home=[...document.querySelectorAll('*')].some(e=>e.children.length==0&&e.textContent.trim()=='For You'&&e.offsetParent!==null);let c=document.getElementById('closeUpload');if(c&&c.parentElement)c.parentElement.style.display=home?'':'none';document.querySelectorAll('body>*').forEach(el=>{let s=getComputedStyle(el),r=el.getBoundingClientRect();if(s.position=='fixed'&&r.width>=35&&r.width<=75&&r.height>=35&&r.height<=75&&(r.top<140||r.left>innerWidth-90))el.style.display=home?'':'none';});},300);
document.addEventListener('click',function(e){let t=e.target.textContent||'';let c=document.getElementById('closeUpload');if(!c||!c.parentElement)return;if(/Chat|Profile|Search|Inbox|Messages/.test(t))c.parentElement.style.display='none';if(/Home/.test(t))c.parentElement.style.display='';},true);
