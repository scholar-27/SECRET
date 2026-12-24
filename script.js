const welcome=document.getElementById('welcome');
const letter=document.getElementById('letter');
document.getElementById('surpriseBtn').addEventListener('click',()=>{
 welcome.classList.add('hidden'); letter.classList.remove('hidden');
 window.scrollTo({top:0,behavior:'smooth'});
});
document.getElementById('backBtn').addEventListener('click',()=>{
 letter.classList.add('hidden'); welcome.classList.remove('hidden');
 window.scrollTo({top:0,behavior:'smooth'});
});
const snow=document.getElementById('snow'), symbols=['❄','❅','❆','·'];
for(let i=0;i<38;i++){
 const f=document.createElement('span'); f.className='flake';
 f.textContent=symbols[Math.floor(Math.random()*symbols.length)];
 f.style.left=Math.random()*100+'%';
 f.style.fontSize=(9+Math.random()*13)+'px';
 f.style.animationDuration=(8+Math.random()*12)+'s';
 f.style.animationDelay=Math.random()*12+'s'; snow.appendChild(f);
}