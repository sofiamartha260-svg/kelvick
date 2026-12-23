(function(){
let btn=document.createElement('button');
btn.textContent='🎵 Search Song';
btn.style.cssText='position:fixed;right:16px;bottom:90px;z-index:9999;background:#7c3aed;color:#fff;border:0;padding:13px 18px;border-radius:30px;font-weight:bold;box-shadow:0 4px 15px #0008';
document.body.appendChild(btn);
let box=document.createElement('div');
box.style.cssText='display:none;position:fixed;inset:0;z-index:10000;background:#0f0f1a;color:#fff;padding:20px;overflow:auto;font-family:sans-serif';
box.innerHTML='<button id="ksClose" style="float:right;background:none;border:0;color:#fff;font-size:28px">✕</button><h2>🎵 Search Any Song</h2><input id="ksInput" placeholder="Type song or artist..." style="width:72%;padding:14px;border-radius:12px;border:0;font-size:16px"> <button id="ksGo" style="padding:14px;border-radius:12px;border:0;background:#7c3aed;color:#fff;font-weight:bold">Search</button><div id="ksResults" style="margin-top:20px"></div>';
document.body.appendChild(box);
btn.onclick=()=>box.style.display='block';
box.querySelector('#ksClose').onclick=()=>box.style.display='none';
async function search(){
let q=box.querySelector('#ksInput').value.trim();
let out=box.querySelector('#ksResults');
if(!q)return;
out.innerHTML='Searching... 🔍';
try{
let r=await fetch('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&media=music&limit=25');
let d=await r.json();
if(!d.results.length){out.innerHTML='No song found 😢';return;}
out.innerHTML=d.results.map(s=>'<div style="display:flex;gap:12px;align-items:center;background:#1c1c2e;padding:12px;border-radius:14px;margin-bottom:12px"><img src="'+s.artworkUrl100+'" style="width:60px;height:60px;border-radius:10px"><div style="flex:1"><b>'+s.trackName+'</b><br><small>'+s.artistName+'</small>'+(s.previewUrl?'<br><audio controls src="'+s.previewUrl+'" style="width:100%;margin-top:8px"></audio>':'')+'</div></div>').join('');
}catch(e){out.innerHTML='Network error, try again';}
}
box.querySelector('#ksGo').onclick=search;
box.querySelector('#ksInput').addEventListener('keydown',e=>{if(e.key=='Enter')search();});
})();
