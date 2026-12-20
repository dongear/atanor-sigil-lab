/* Reference-inspired original small sigils: generated with the existing
   geometry engine; intentionally separate from the user's current output. */
(()=>{const vowels=['NXR','LMT','SGL','TRM','VRT','CRL','RTH','NTR','FRG','MTR','RDN','SLT'];
const inks=['#80FF00','#FFFFFF','#FF3030','#B590D1'];
for(const el of document.querySelectorAll('.mini-seal')){
 const i=Number(el.dataset.seal)||0;
 try{el.innerHTML=svgString(inks[i%inks.length],buildPaths(vowels[i%vowels.length],i*7+3));}
 catch(e){el.textContent='⌾'}
}
})();
(()=>{
 const button=document.getElementById('frameToggle'), frame=document.getElementById('branchFrame');
 button.addEventListener('click',()=>{let on=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(on));frame.classList.toggle('enabled',on)});
})();
/* Nine independent ornamental sketches, not reused generator tiles. */
(()=>{
const drawings=[
'M15 55H85 M50 15V86 M28 35V70Q28 85 40 77 M72 35V70Q72 85 60 77 M15 55Q15 25 50 25T85 55 M50 15l-5 7m5-7 5 7 M40 86h20',
'M18 50Q18 14 50 14T82 50Q82 87 50 87T18 50 M22 38H78 M22 62H78 M35 38V62 M65 38V62 M50 14V87 M35 62l15 16 15-16',
'M12 65L50 12 88 65Z M29 65L50 88 71 65 M50 12V88 M17 55H83 M28 39H72 M12 65q-9 13 8 15 M88 65q9 13-8 15',
'M12 34H88 M12 57H88 M25 17V75 Q25 92 42 79 M50 17V88 M75 17V75Q75 92 58 79 M25 17Q35 8 39 22 M75 17Q65 8 61 22 M41 46l9-10 9 10-9 10Z',
'M17 44C17 8 83 8 83 44S17 95 17 58S83 21 83 60 M50 10V90 M12 50H88 M29 34L71 67 M71 34L29 67',
'M12 20H39V35H61V20H88V47H72V73H88V88H61V73H39V88H12V73H28V47H12Z M50 35V73 M28 60H72',
'M18 50L50 18 82 50 50 82Z M18 50H82 M50 7V93 M32 32L68 68 M68 32L32 68 M50 7l-4 8m4-8 4 8',
'M18 28H82 M50 12V88 M18 28C9 59 32 78 50 65 C68 78 91 59 82 28 M30 28V46Q30 60 40 50 M70 28V46Q70 60 60 50 M35 80H65',
'M20 20L80 80 M80 20L20 80 M50 12V88 M12 50H88 M18 50Q50 12 82 50Q50 88 18 50 M32 32H68V68H32Z'
];
const nodes=[[[15,55],[85,55],[28,35],[72,35]],[[50,14],[18,50],[82,50]],[[50,12],[12,65],[88,65]],[[12,34],[88,34],[12,57],[88,57],[50,88]],[[50,10],[50,90],[12,50],[88,50]],[[12,20],[88,20],[12,88],[88,88]],[[18,50],[82,50],[50,93]],[[18,28],[82,28],[50,12],[50,88]],[[20,20],[80,20],[20,80],[80,80]]];
document.querySelectorAll('[data-loose]').forEach(el=>{let i=Number(el.dataset.loose);el.innerHTML='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+drawings[i]+'"/>'+nodes[i].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#080b08"/>').join('')+'</g></svg>'});
})();
