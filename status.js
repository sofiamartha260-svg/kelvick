(function(){
function load(){
let list=[];
try{list=JSON.parse(localStorage.getItem('kelvick_statuses')||'[]');}catch(e){}
list=list.filter(s=>Date.now()-s.time<86400000);
localStorage.setItem('kelvick_statuses',JSON.stringify(list));
return list;
}
function save(list){try{localStorage.setItem('kelvick_statuses',JSON.stringify(list));}catch(e){alert('Storage full, delete old status');}}
let wrap=document.createElement('div');
wrap.style.cssText='position:fixed;left:14px;top:70px;z-index:9999;width:56px;height:66px;text-align:center';
let circle=document.createElement('div');
circle.style.cssText='width:56px;height:56px;border-radius:50%;border:2px solid #fff;overflow:hidden;background:#7c3aed;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;margin:auto';
circle.textContent='E';
let plus=document.createElement('div');
plus.textContent='+';
plus.style.cssText='width:22px;height:22px;border-radius:50%;background:#fe2c55;color:#fff;font-size:18px;line-height:20px;font-weight:700;margin:-12px auto 0;position:relative;border:2px solid #000;cursor:pointer';
wrap.appendChild(circle);wrap.appendChild(plus);
document.body.appendChild(wrap);
let followWrap=document.createElement('div');
followWrap.style.cssText='position:fixed;right:14px;bottom:310px;z-index:9999;width:56px;height:66px;text-align:center';
let profile=document.createElement('div');
profile.style.cssText='width:56px;height:56px;border-radius:50%;border:2px solid #fff;overflow:hidden;background:#7c3aed;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;margin:auto';
profile.textContent='E';
let followPlus=document.createElement('div');
followPlus.style.cssText='width:22px;height:22px;border-radius:50%;background:#fe2c55;color:#fff;font-size:16px;line-height:20px;font-weight:700;margin:-12px auto 0;position:relative;border:2px solid #000;cursor:pointer';
followWrap.appendChild(profile);followWrap.appendChild(followPlus);
document.body.appendChild(followWrap);
function showFollow(){followPlus.textContent=localStorage.getItem('kelvick_following')=='1'?'✓':'+';}
followPlus.onclick=function(){
let f=localStorage.getItem('kelvick_following')=='1';
localStorage.setItem('kelvick_following',f?'0':'1');showFollow();
};
showFollow();
let input=document.createElement('input');
input.type='file';input.accept='image/*,video/*';input.style.display='none';
document.body.appendChild(input);
plus.onclick=function(e){e.stopPropagation();input.click();};
input.onchange=function(){
let f=input.files[0];if(!f)return;
let caption=prompt('Write caption, or leave empty')||'';
if(f.type.startsWith('video/')){
if(f.size>3000000){alert('Video too big, use small video under 3MB');return;}
let r=new FileReader();
r.onload=function(){
let list=load();
list.push({img:r.result,type:'video',caption:caption,time:Date.now(),views:0,likes:0,liked:false,comments:[]});
save(list);show();
};
r.readAsDataURL(f);
return;
}
let im=new Image();
im.onload=function(){
let c=document.createElement('canvas');c.width=600;c.height=600;
let x=c.getContext('2d');let s=Math.min(im.width,im.height);
x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,600,600);
let list=load();
list.push({img:c.toDataURL('image/jpeg',0.8),type:'image',caption:caption,time:Date.now(),views:0,likes:0,liked:false,comments:[]});
save(list);show();
};
im.src=URL.createObjectURL(f);
};
function show(){
let list=load();
if(!list.length){circle.textContent='E';profile.textContent='E';return;}
let last=list[list.length-1];
let thumb=last.type=='video'?'<video src="'+last.img+'" style="width:100%;height:100%;object-fit:cover" muted></video>':'<img src="'+last.img+'" style="width:100%;height:100%;object-fit:cover">';
circle.innerHTML=thumb;
circle.style.border='3px solid #a855f7';
profile.innerHTML=thumb;
}
circle.onclick=function(){
let list=load();
if(!list.length){input.click();return;}
let i=0;
let view=document.createElement('div');
view.style.cssText='position:fixed;inset:0;z-index:10000;background:#000;display:flex;align-items:center;justify-content:center;color:#fff';
document.body.appendChild(view);
function render(countView){
if(countView!==false){list[i].views=(list[i].views||0)+1;save(list);}
let bars=list.map((s,n)=>'<div style="flex:1;height:3px;background:'+(n<=i?'#fff':'#555')+';border-radius:2px"></div>').join('');
let media=list[i].type=='video'?'<video src="'+list[i].img+'" style="max-width:100%;max-height:100%" autoplay controls></video>':'<img src="'+list[i].img+'" style="max-width:100%;max-height:100%">';
let comments=(list[i].comments||[]).map(c=>'<div style="background:rgba(0,0,0,.55);padding:6px 10px;border-radius:14px;margin-top:5px;font-size:14px">'+c+'</div>').join('');
view.innerHTML='<div style="position:absolute;top:14px;left:12px;right:12px;display:flex;gap:4px;z-index:2">'+bars+'</div>'+media+
'<div id="delStatus" style="position:absolute;top:34px;right:16px;font-size:24px;cursor:pointer;z-index:2">🗑️</div>'+
'<div style="position:absolute;bottom:86px;left:16px;right:90px;z-index:2"><div style="font-size:17px;font-weight:700;text-shadow:0 1px 4px #000">'+(list[i].caption||'')+'</div>'+comments+'</div>'+
'<div style="position:absolute;bottom:58px;left:16px;font-size:16px;font-weight:700;z-index:2">👁️ '+(list[i].views||0)+'</div>'+
'<div id="statusLike" style="position:absolute;bottom:52px;right:16px;font-size:28px;cursor:pointer;z-index:2">'+(list[i].liked?'❤️':'🤍')+' <span style="font-size:16px;font-weight:700">'+(list[i].likes||0)+'</span></div>'+
'<div style="position:absolute;bottom:12px;left:12px;right:12px;display:flex;gap:8px;z-index:2"><input id="replyBox" placeholder="Reply to status..." style="flex:1;padding:11px 14px;border-radius:22px;border:1px solid #fff;background:transparent;color:#fff;outline:none"><button id="sendReply" style="padding:0 16px;border-radius:22px;border:0;background:#fe2c55;color:#fff;font-weight:700">Send</button></div>';
document.getElementById('statusLike').onclick=function(e){
e.stopPropagation();
list[i].liked=!list[i].liked;
list[i].likes=(list[i].likes||0)+(list[i].liked?1:-1);
save(list);render(false);
};
document.getElementById('delStatus').onclick=function(e){
e.stopPropagation();
if(!confirm('Delete this status?'))return;
list.splice(i,1);save(list);show();
if(!list.length){view.remove();return;}
if(i>=list.length)i=list.length-1;
render(false);
};
document.getElementById('replyBox').onclick=function(e){e.stopPropagation();};
document.getElementById('sendReply').onclick=function(e){
e.stopPropagation();
let box=document.getElementById('replyBox');
if(!box.value.trim())return;
list[i].comments=list[i].comments||[];
list[i].comments.push(box.value.trim());
save(list);render(false);
};
}
render();
view.onclick=function(){i++;if(i>=list.length)view.remove();else render();};
};
show();
setInterval(show,60000);
})();
