// Replace with your real contract before deploying
const CONTRACT = "YOUR_CONTRACT_ADDRESS_HERE";

function copyCA(){
  navigator.clipboard.writeText(CONTRACT).then(()=>{
    const el = document.getElementById('ca-text');
    el.textContent = CONTRACT;
    alert('Copied Contract Address: ' + CONTRACT);
  });
}

// Tiny confetti ping for fun (no libs)
(function(){
  const s = document.createElement('style');
  s.textContent = `@keyframes pop{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-20px);opacity:0}}.spark{position:fixed;left:var(--x);top:var(--y);width:6px;height:6px;background:linear-gradient(90deg,#ff61d8,#ffa9f9);border-radius:50%;pointer-events:none;animation:pop .7s ease forwards}`;
  document.head.appendChild(s);
  document.addEventListener('click', e=>{
    for(let i=0;i<8;i++){
      const dot=document.createElement('div');
      dot.className='spark';
      dot.style.setProperty('--x', (e.clientX + (Math.random()*16-8))+'px');
      dot.style.setProperty('--y', (e.clientY + (Math.random()*16-8))+'px');
      document.body.appendChild(dot);
      setTimeout(()=>dot.remove(),700);
    }
  });
})();
