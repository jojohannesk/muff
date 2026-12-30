/* Muff, das Mangalica-Wollschwein. muffSVG(laune, outfit) */
const OUTFITS = {
  baske:{name:'Baskenmütze',price:40,de:'Paris, zwei Nächte'},
  zahn:{name:'Dicke Backe',price:50,de:'Nach der Weisheitszahn-OP'},
  frosch:{name:'Froschmütze',price:60,de:'Der Mülleimer lässt grüßen'},
  hut:{name:'Abihut',price:80,de:'Mathe, Kunst, Deutsch'},
  brille:{name:'Sonnenbrille',price:90,de:'Merkt nichts. Wie Johannes.'},
  kranz:{name:'Maibaum-Kranz',price:120,de:'Bei Nacht und Nebel geklaut'}
};
function muffSVG(mood='grumpy', outfit=''){
  const wool='#f0cf8e', woolD='#d9ad62', skin='#f6a9a0', skinD='#e58379', ink='#43302b';
  const ring=(cx,cy,rx,ry,n,r,f)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return `<circle cx="${(cx+Math.cos(a)*rx).toFixed(1)}" cy="${(cy+Math.sin(a)*ry).toFixed(1)}" r="${r}" fill="${f}"/>`}).join('');
  const curl=(x,y,s=1)=>`<path d="M${x} ${y}q${5*s} ${-7*s} ${10*s} 0q${1*s} ${6*s} ${-5*s} ${5*s}" fill="none" stroke="${woolD}" stroke-width="3" stroke-linecap="round"/>`;
  const brows={grumpy:'M64 76l25 9M136 76l-25 9',happy:'M65 76l23 3M135 76l-23 3',angry:'M62 68l28 17M138 68l-28 17',shock:'M65 66q12-8 23-2M135 66q-12-8-23-2',sleep:'M65 82l23 3M135 82l-23 3'}[mood];
  const lid={grumpy:9,happy:6,angry:6,shock:0,sleep:24}[mood];
  const eye=x=>mood==='sleep'?`<path d="M${x-10} 96q10 8 20 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`:
   `<circle cx="${x}" cy="95" r="12" fill="#fff"/><circle cx="${x}" cy="97" r="${mood==='shock'?4.5:6.5}" fill="${ink}"/><circle cx="${x+2.5}" cy="94.5" r="2" fill="#fff"/>${lid?`<path d="M${x-13} ${83+lid}V80h26v${3+lid}z" fill="${wool}"/><path d="M${x-12} ${83+lid}h24" stroke="${woolD}" stroke-width="2.5" stroke-linecap="round"/>`:''}`;
  const mouth={grumpy:'<path d="M87 145q13-9 26 0" fill="none" stroke="#43302b" stroke-width="4" stroke-linecap="round"/>',happy:'<path d="M88 141q14 8 25-3" fill="none" stroke="#43302b" stroke-width="4" stroke-linecap="round"/>',angry:'<path d="M85 149q15-16 30 0z" fill="#7b2430" stroke="#43302b" stroke-width="3.5" stroke-linejoin="round"/>',shock:'<ellipse cx="100" cy="146" rx="7" ry="8" fill="#7b2430" stroke="#43302b" stroke-width="3"/>',sleep:'<path d="M92 144h16" stroke="#43302b" stroke-width="4" stroke-linecap="round"/>'}[mood];
  const wear={
    baske:'<path d="M50 52q4-32 52-32t50 30q-50-16-102 2z" fill="#2f3b52"/><path d="M103 21q0-9 7-12" stroke="#2f3b52" stroke-width="5" stroke-linecap="round" fill="none"/>',
    zahn:'<path d="M55 60Q38 112 72 146l12 2Q50 108 68 54z" fill="#fff" stroke="#d8dde5" stroke-width="2"/><path d="M56 46Q100 22 144 46l-3 12Q100 34 60 58z" fill="#fff" stroke="#d8dde5" stroke-width="2"/><path d="M92 28l-18-15M108 28l18-15" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="59" cy="126" r="17" fill="#f6a9a0"/>',
    frosch:'<path d="M46 62q4-40 54-40t54 40q-54-20-108 0z" fill="#55b948"/><circle cx="72" cy="24" r="15" fill="#55b948"/><circle cx="128" cy="24" r="15" fill="#55b948"/><circle cx="72" cy="22" r="9" fill="#fff"/><circle cx="128" cy="22" r="9" fill="#fff"/><circle cx="74" cy="23" r="4.5" fill="#222"/><circle cx="126" cy="23" r="4.5" fill="#222"/><path d="M84 40q16 7 32 0" stroke="#2f7d28" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    hut:'<path d="M66 38v18q34 12 68 0V38z" fill="#252b3a"/><path d="M100 10l62 24-62 24-62-24z" fill="#3a4259"/><path d="M100 34l46 6v24" stroke="#f5b700" stroke-width="4" fill="none"/><circle cx="146" cy="68" r="6" fill="#f5b700"/>',
    brille:'<path d="M60 84h34v12q-3 14-17 14t-17-14zM106 84h34v12q-3 14-17 14t-17-14z" fill="#1c2230"/><path d="M50 86h100" stroke="#1c2230" stroke-width="6" stroke-linecap="round"/><path d="M67 90l8 0M113 90l8 0" stroke="#7d8aa8" stroke-width="4" stroke-linecap="round"/>',
    kranz:[50,64,81,100,119,136,150].map((x,i)=>`<circle cx="${x}" cy="${[62,48,39,36,39,48,62][i]}" r="11" fill="#4aa83f"/><circle cx="${x}" cy="${[62,48,39,36,39,48,62][i]}" r="5.5" fill="${['#ff6fa5','#fff','#ffd43b','#e5484d','#ffd43b','#fff','#ff6fa5'][i]}"/>`).join('')
  }[outfit]||'';
  return `<svg class="muff ${mood}" viewBox="0 0 200 200" role="img" aria-label="Muff, das Wollschwein">
  <ellipse cx="100" cy="190" rx="52" ry="7" fill="#000" opacity=".1"/>
  <path d="M73 170v16M127 170v16" stroke="${skinD}" stroke-width="17" stroke-linecap="round"/>
  <path d="M65 189h16M119 189h16" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
  <g>${ring(100,150,46,24,14,13,woolD)}${ring(100,146,42,24,14,14,wool)}<ellipse cx="100" cy="148" rx="46" ry="28" fill="${wool}"/></g>
  <path d="M52 58Q22 52 24 88q18 8 36-8z" fill="${skinD}"/><path d="M148 58q30-6 28 30-18 8-36-8z" fill="${skinD}"/>
  ${ring(100,93,52,46,18,14,woolD)}${ring(100,90,49,44,18,14,wool)}<ellipse cx="100" cy="92" rx="54" ry="49" fill="${wool}"/>
  ${curl(72,54)}${curl(94,46,1.1)}${curl(120,54)}${curl(48,112,.9)}${curl(144,112,.9)}${curl(64,168,.9)}${curl(126,166,.9)}
  ${mood==='happy'?'<ellipse cx="60" cy="116" rx="9" ry="6" fill="#ff8f8f" opacity=".6"/><ellipse cx="140" cy="116" rx="9" ry="6" fill="#ff8f8f" opacity=".6"/>':''}
  ${eye(77)}${eye(123)}
  <ellipse cx="100" cy="121" rx="25" ry="17" fill="${skin}" stroke="${skinD}" stroke-width="3"/><ellipse cx="91" cy="121" rx="4" ry="6.5" fill="${skinD}"/><ellipse cx="109" cy="121" rx="4" ry="6.5" fill="${skinD}"/>
  ${mouth}${wear}<path d="${brows}" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
  ${mood==='sleep'?'<text x="152" y="50" font-size="26" font-weight="900" fill="#8aa0b8">z</text><text x="170" y="32" font-size="18" font-weight="900" fill="#8aa0b8">z</text>':''}</svg>`;
}
