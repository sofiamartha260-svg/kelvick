(function(){
function findDP(){
let els=[...document.querySelectorAll('#avatar,#dp,#profilePic,#profile-pic,.avatar,.profile-pic,.dp,img')];
let big=[...document.querySelectorAll('div')].filter(e=>e.textContent.trim().length==1&&e.offsetWidth>80&&e.offsetHeight>80);
return big[0]||els[0];
}
function show(){
let saved=localStorage.getItem('kelvick_dp');
if(!saved)return;
let el=findDP();
if(!el||el.dataset.kelvickDp==saved)return;
el.dataset.kelvickDp=saved;
if(el.tagName=='IMG'){el.src=saved;}
else{el.innerHTML='<img src="'+saved+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';}
}
document.addEventListener('change',function(e){
let f=e.target.files&&e.target.files[0];
if(!f||!f.type.startsWith('image/'))return;
let r=new FileReader();
r.onload=function(){localStorage.setItem('kelvick_dp',r.result);let el=findDP();if(el)delete el.dataset.kelvickDp;show();};
r.readAsDataURL(f);
},true);
setInterval(show,400);
show();
})();
