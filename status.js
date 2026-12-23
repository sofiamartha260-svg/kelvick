(function(){
function load(){
let list=[];
try{list=JSON.parse(localStorage.getItem('kelvick_statuses')||'[]');}catch(e){}
list=list.filter(s=>Date.now()-s.time<86400000);
localStorage.setItem('kelvick_statuses',JSON.stringify(list));
return list;
}
function save(list){localStorage.setItem('kelvick_statuses',JSON.stringify(list));}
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
input.type='file';input.accept='image/*';input.style.display='none';
document.body.appendChild(input);
plus.onclick=function(e){e.stopPropagation();input.click();};
input.onchange=function(){
let f=input.files[0];if(!f)return;
let im=new Image();
im.onload=function(){
let c=document.createElement('canvas');c.width=600;c.height=600;
let x=c.getContext('2d');let s=Math.min(im.width,im.height);
x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,600,600);
let list=load();
list.push({img:c.toDataURL('image/jpeg',0.8),time:Date.now(),views:0,likes:0,liked:false});
save(list);show();
};
im.src=URL.createObjectURL(f);
};
function show(){
let list=load();
if(!list.length){circle.textContent='E';return;}
circle.innerHTML='<img src="'+list[list.length-1].img+'" style="width:100%;height:100%;object-fit:cover">';
circle.style.border='3px solid #a855f7';
profile.innerHTML='<img src="'+list[list.length-1].img+'" style="width:100%;height:100%;object-fit:cover">';
}
circle.onclick=function(){
let list=load();
if(!list.length){input.click();return;}
let i=0;
let view=document.createElement('div');
view.style.cssText='position:fixed;inset:0;z-index:10000;background:#000;display:flex;align-items:center;justify-content:center;color:#fff';
document.body.appendChild(view);
function render(){
list[i].views=(list[i].views||0)+1;save(list);
let bars=list.map((s,n)=>'<div style="flex:1;height:3px;background:'+(n<=i?'#fff':'#555')+';border-radius:2px"></div>').join('');
view.innerHTML='<div style="position:absolute;top:14px;left:12px;right:12px;display:flex;gap:4px">'+bars+'</div><img src="'+list[i].img+'" style="max-width:100%;max-height:100%"><div style="position:absolute;bottom:28px;left:18px;font-size:18px;font-weight:700">👁️ '+(list[i].views||0)+'</div><div id="statusLike" style="position:absolute;bottom:22px;right:18px;font-size:30px;cursor:pointer">'+(list[i].liked?'❤️':'🤍')+' <span style="font-size:18px;font-weight:700">'+(list[i].likes||0)+'</span></div>';
document.getElementById('statusLike').onclick=function(e){
e.stopPropagation();
list[i].liked=!list[i].liked;
list[i].likes=(list[i].likes||0)+(list[i].liked?1:-1);
save(list);
list[i].views--;
render();
};
}
render();
view.onclick=function(){i++;if(i>=list.length)view.remove();else render();};
};
show();
setInterval(show,60000);
})();
