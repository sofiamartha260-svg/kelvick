(function(){
function findDP(){
let marked=document.querySelector('[data-kelvick-mark]');
if(marked)return marked;
let big=[...document.querySelectorAll('*')].filter(e=>e.children.length==0&&e.textContent.trim().length==1&&e.offsetWidth>=50&&e.offsetWidth<=100&&e.offsetHeight>=50&&e.offsetHeight<=100);
if(big[0])return big[0];
return document.querySelector('#avatar,#dp,#profilePic,.avatar,.profile-pic');
}
function show(){
let saved=localStorage.getItem('kelvick_dp');
if(!saved)return;
let el=findDP();
if(!el)return;
el.setAttribute('data-kelvick-mark','1');
let img=el.tagName=='IMG'?el:el.querySelector('img');
if(img&&img.src==saved)return;
if(el.tagName=='IMG'){el.src=saved;}
else{el.innerHTML='<img src="'+saved+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';}
}
document.addEventListener('change',function(e){
let f=e.target.files&&e.target.files[0];
if(!f||!f.type.startsWith('image/'))return;
let url=URL.createObjectURL(f);
let im=new Image();
im.onload=function(){
let c=document.createElement('canvas');
c.width=400;c.height=400;
let x=c.getContext('2d');
let s=Math.min(im.width,im.height);
x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,400,400);
let small=c.toDataURL('image/jpeg',0.8);
localStorage.setItem('kelvick_dp',small);
show();
};
im.src=url;
},true);
setInterval(show,400);
show();
})();
