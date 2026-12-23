(function(){
function show(u){document.querySelectorAll('*').forEach(e=>{if(e.children.length===0&&e.textContent.trim().length===1&&e.offsetWidth>=50&&e.offsetWidth<=120){e.style.backgroundImage='url('+u+')';e.style.backgroundSize='cover';e.style.backgroundPosition='center';e.style.color='transparent'}})}
let saved=localStorage.getItem('kelvick_avatar');if(saved)setInterval(()=>show(saved),1000);
document.addEventListener('change',e=>{let f=e.target.files&&e.target.files[0];if(!f||!f.type.startsWith('image/'))return;let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let c=document.createElement('canvas');c.width=c.height=400;let x=c.getContext('2d');let s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,400,400);saved=c.toDataURL('image/jpeg',0.85);localStorage.setItem('kelvick_avatar',saved);show(saved);alert('Profile picture saved ✅')};img.src=r.result};r.readAsDataURL(f)},true);
})();
