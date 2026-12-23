(function(){
let wrap=document.createElement('div');
wrap.style.cssText='position:fixed;right:14px;bottom:310px;z-index:9999;width:56px;height:66px;text-align:center';
let circle=document.createElement('div');
circle.style.cssText='width:56px;height:56px;border-radius:50%;border:2px solid #fff;overflow:hidden;background:#7c3aed;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;margin:auto';
circle.textContent='E';
let plus=document.createElement('div');
plus.textContent='+';
plus.style.cssText='width:22px;height:22px;border-radius:50%;background:#fe2c55;color:#fff;font-size:18px;line-height:20px;font-weight:700;margin:-12px auto 0;position:relative;border:2px solid #000;cursor:pointer';
wrap.appendChild(circle);wrap.appendChild(plus);
document.body.appendChild(wrap);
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
localStorage.setItem('kelvick_status',c.toDataURL('image/jpeg',0.8));
show();
};
im.src=URL.createObjectURL(f);
};
function show(){
let saved=localStorage.getItem('kelvick_status');
if(!saved)return;
circle.innerHTML='<img src="'+saved+'" style="width:100%;height:100%;object-fit:cover">';
circle.style.border='3px solid #a855f7';
}
circle.onclick=function(){
let saved=localStorage.getItem('kelvick_status');
if(!saved){input.click();return;}
let view=document.createElement('div');
view.style.cssText='position:fixed;inset:0;z-index:10000;background:#000;display:flex;align-items:center;justify-content:center';
view.innerHTML='<img src="'+saved+'" style="max-width:100%;max-height:100%">';
view.onclick=function(){view.remove();};
document.body.appendChild(view);
};
show();
})();
