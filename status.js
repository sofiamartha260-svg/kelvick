(function(){
let btn=document.createElement('button');
btn.textContent='＋ Status';
btn.style.cssText='position:fixed;right:16px;bottom:90px;z-index:9999;background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:700;box-shadow:0 4px 16px rgba(0,0,0,.4)';
document.body.appendChild(btn);
let input=document.createElement('input');
input.type='file';input.accept='image/*';input.style.display='none';
document.body.appendChild(input);
btn.onclick=function(){input.click();};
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
let bubble=document.createElement('div');
bubble.style.cssText='position:fixed;left:16px;bottom:90px;z-index:9999;width:64px;height:64px;border-radius:50%;border:3px solid #a855f7;overflow:hidden;display:none;background:#222';
document.body.appendChild(bubble);
function show(){
let saved=localStorage.getItem('kelvick_status');
if(!saved)return;
bubble.innerHTML='<img src="'+saved+'" style="width:100%;height:100%;object-fit:cover">';
bubble.style.display='block';
}
bubble.onclick=function(){
let saved=localStorage.getItem('kelvick_status');
let view=document.createElement('div');
view.style.cssText='position:fixed;inset:0;z-index:10000;background:#000;display:flex;align-items:center;justify-content:center';
view.innerHTML='<img src="'+saved+'" style="max-width:100%;max-height:100%">';
view.onclick=function(){view.remove();};
document.body.appendChild(view);
};
show();
})();
