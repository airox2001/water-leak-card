/* Water Leak Card — every leak sensor of the house on its own floor tile: dry pulse, spreading puddle with ripples and alarm when water is found.
 * Styles: futuristic, industrial, sport, retro. Battery per sensor, offline sensors, optional water valve (double tap), demo loop for videos. */
const WLC_VERSION = "1.0.0";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();

const WLC_T = {
  it:{title:'Antiallagamento',dry:'Tutto asciutto',leak:'Perdita',leaks:'Perdite',cD:'Asciutto',cW:'Bagnato',cO:'Offline',
    pOk:'Protetto',pAl:'Allarme',pWn:'Attenzione',pOff:'Offline',since:'dal rilevamento',at:'alle',
    s1:'sensore',sN:'sensori',noLeak:'nessuna perdita',dryN:'asciutti',off1:'sensore offline',offN:'sensori offline',allOff:'Sensori offline',
    chk:'Controlla batterie e rete',lowB:'batteria scarica',lowBN:'batterie scariche',low:'bassa',bat:'Batteria',
    water:'Acqua',vOpen:'Aperta',vClosed:'Chiusa',vMove:'In movimento',close:'Chiudi acqua',open:'Apri acqua',sure:'Tocca di nuovo per confermare',un:'Non disponibile',
    demo:['Lavatrice','Lavastoviglie','Lavandino'],d:'g'},
  en:{title:'Water leak guard',dry:'All dry',leak:'Leak',leaks:'Leaks',cD:'Dry',cW:'Wet',cO:'Offline',
    pOk:'Protected',pAl:'Alarm',pWn:'Check',pOff:'Offline',since:'since detected',at:'at',
    s1:'sensor',sN:'sensors',noLeak:'no leaks',dryN:'dry',off1:'sensor offline',offN:'sensors offline',allOff:'Sensors offline',
    chk:'Check batteries and network',lowB:'low battery',lowBN:'low batteries',low:'low',bat:'Battery',
    water:'Water',vOpen:'Open',vClosed:'Closed',vMove:'Moving',close:'Shut off water',open:'Turn water on',sure:'Tap again to confirm',un:'Unavailable',
    demo:['Washing machine','Dishwasher','Sink'],d:'d'}
};

/* Card look per style (same family values as shutter-card) */
const WLC_RIV=['14px 14px','calc(100% - 14px) 14px','14px calc(100% - 14px)','calc(100% - 14px) calc(100% - 14px)'].map(p=>`radial-gradient(circle at ${p},#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px)`).join(',');
const WLC_S = {
  futuristic:{f:'Orbitron,"Segoe UI",Roboto,sans-serif',n:'Orbitron,ui-monospace,Menlo,monospace',tx:'#dff8ff',dim:'#86aec4',
    ok:'#3DFFA8',al:'#FF3B5C',wn:'#FFC24D',off:'#6f8aa3',okf:'#3DFFA8',alf:'#FF3B5C',wnf:'#FFC24D',offf:'#6f8aa3',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    bd:'1px solid #00E5FF66',r:'18px',sh:'0 0 14px #00E5FF2a'},
  industrial:{f:'"Arial Black","Arial Bold",Arial,sans-serif',n:'"Courier New",Courier,monospace',tx:'#f3e7c4',dim:'#c2b48e',
    ok:'#6fd35c',al:'#ff4b3a',wn:'#E0A800',off:'#a39c8a',okf:'#4fb83e',alf:'#c0161c',wnf:'#E0A800',offf:'#77736a',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:WLC_RIV+',repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    bd:'3px solid #6b6e74',r:'10px',sh:'0 4px 16px #0009'},
  sport:{f:'Rajdhani,"Segoe UI",Roboto,sans-serif',n:'Orbitron,ui-monospace,Menlo,monospace',tx:'#ffffff',dim:'#a8a8a8',
    ok:'#22DD5F',al:'#FF2A2A',wn:'#FFC400',off:'#8a8a8a',okf:'#1fc455',alf:'#FF2A2A',wnf:'#f0a800',offf:'#555555',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    bd:'1px solid #FF2A2A88',r:'14px',sh:'0 0 14px #FF2A2A2a'},
  retro:{f:'Righteous,"Trebuchet MS",sans-serif',n:'Righteous,"Trebuchet MS",sans-serif',tx:'#3d2b1f',dim:'#76604c',
    ok:'#1f7a6f',al:'#c0412a',wn:'#99621a',off:'#7d6e60',okf:'#23887c',alf:'#d9573a',wnf:'#d4962a',offf:'#9a8f80',
    bg:'linear-gradient(170deg,#f3e9d2,#e6d9bb)',deco:'radial-gradient(130% 70% at 50% -10%,#ffffff80,transparent 60%)',
    bd:'3px solid #c9ccd1',r:'22px',sh:'0 10px 26px #3d2b1f4d,0 2px 6px #3d2b1f26,inset 0 0 0 1px #ffffffb0'}
};

const wlEsc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const wlP2=n=>String(n).padStart(2,'0');
const wlXY=(r,a)=>{ const d=a*Math.PI/180; return [(45+r*Math.sin(d)).toFixed(2),(45-r*Math.cos(d)).toFixed(2)]; };
const wlArc=(r,a0,a1)=>{ const p=wlXY(r,a0),q=wlXY(r,a1); return `M${p[0]} ${p[1]}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${q[0]} ${q[1]}`; };
const wlDur=(ms,T)=>{ const s=Math.max(0,Math.floor(ms/1e3)),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60; return d?`${d}${T.d} ${h}h`:h?`${h}:${wlP2(m)}:${wlP2(s%60)}`:`${m}:${wlP2(s%60)}`; };
const wlAt=(t,now)=>{ const d=new Date(t),n=new Date(now),hm=wlP2(d.getHours())+':'+wlP2(d.getMinutes()); return d.toDateString()===n.toDateString()?hm:`${wlP2(d.getDate())}/${wlP2(d.getMonth()+1)} ${hm}`; };
const WLC_WET=['on','wet','detected','leak','true'];
const WLC_STOP=new Set(['antiallagamento','allagamento','umidità','umidita','water','leak','moisture','sensore','sensor','perdita','perdite','acqua','flood','wet','detector','rilevatore','sonda','allarme']);
const wlNm=(st,e)=>{ const f=String((st&&st.attributes&&st.attributes.friendly_name)||e.split('.').pop().replace(/_/g,' ')),w=f.split(/[\s_]+/).filter(x=>x&&!WLC_STOP.has(x.toLowerCase())),s=(w.length?w.join(' '):f).trim(); return s.charAt(0).toUpperCase()+s.slice(1); };
const wlIc=s=>{ s=s.toLowerCase(); return /stovigl|dishwash/.test(s)?'dishwasher':/lavatric|washer|washing|laundry|bucato/.test(s)?'washer':/lavandin|lavell|lavabo|sink/.test(s)?'sink':/boiler|caldaia|scaldabagn|heater/.test(s)?'boiler':/\bwc\b|toilet|gabinett|bidet/.test(s)?'toilet':'pipe'; };

/* ---- the little room of each tile: wall, floor, appliance, puddle, sensor ---- */
const WLC_Y=[50,54.5,60.5,68.5,79,93,112], WLC_XB=[-56,-28,0,28,56,84,112,140,168,196];
const wlFx=(x,y)=>(70+(x-70)*(y+70)/170).toFixed(1);
let WLC_FL=null;
const wlFloor=chk=>{ if(!WLC_FL){ let g='',q=''; const Y=WLC_Y,X=WLC_XB;
  Y.slice(1,-1).forEach(y=>g+=`M0 ${y}H140`); X.forEach(x=>g+=`M${wlFx(x,50)} 50L${wlFx(x,112)} 112`);
  for(let r=0;r<6;r++) for(let c=0;c<X.length-1;c++) if((r+c)%2) q+=`M${wlFx(X[c],Y[r])} ${Y[r]}L${wlFx(X[c+1],Y[r])} ${Y[r]}L${wlFx(X[c+1],Y[r+1])} ${Y[r+1]}L${wlFx(X[c],Y[r+1])} ${Y[r+1]}Z`;
  WLC_FL={g,q}; } return chk?WLC_FL.q:WLC_FL.g; };
const WLC_ROOM = {
  futuristic:(P,col)=>`<rect width="140" height="50" fill="url(#fw)"/><path d="M14 0V50M98 0V50M126 0V50" stroke="#00E5FF" stroke-opacity=".08"/><rect y="50" width="140" height="50" fill="url(#ff)"/><path d="${wlFloor()}" stroke="#00E5FF" stroke-opacity=".3" stroke-width=".6" fill="none"/><path d="M0 50H140" stroke="${col}" stroke-width="1.3" style="filter:drop-shadow(0 0 3px ${col})"/>`,
  industrial:()=>`<rect width="140" height="50" fill="url(#iw)"/><rect y="50" width="140" height="50" fill="url(#idp)"/><rect y="50" width="140" height="50" fill="url(#ifs)"/><rect y="46.5" width="140" height="4.5" fill="url(#ihz)"/><path d="M0 46.5H140M0 51H140" stroke="#111" stroke-width=".8"/>`,
  sport:()=>{ let k=''; for(let i=0;i<15;i++) k+=`<path d="M${i*10-2} 51l3-4.4h10l-3 4.4z" fill="${i%2?'#f2f2f2':'#FF2A2A'}"/>`;
    return `<rect width="140" height="50" fill="url(#scf)"/><rect y="30" width="140" height="3.4" fill="#FF2A2A"/><rect y="35.5" width="140" height="2.2" fill="#FF6A00"/><rect y="50" width="140" height="50" fill="url(#sfl)"/><path d="${wlFloor()}" stroke="#fff" stroke-opacity=".08" stroke-width=".6" fill="none"/>${k}`; },
  retro:()=>`<rect width="140" height="50" fill="url(#rwp)"/><path d="M121 9l1.6 5 5 1.6-5 1.6-1.6 5-1.6-5-5-1.6 5-1.6zM16 20l1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1z" fill="#e76f51" opacity=".55"/><rect y="50" width="140" height="50" fill="#fffaf0"/><path d="${wlFloor(1)}" fill="#33281f"/><rect y="46.5" width="140" height="4" fill="url(#rc)"/>`
};
/* style extras on box appliances (body from y0 to y1, 46 wide) */
const WLC_X = {
  futuristic:(a,b)=>`<path d="M7 ${b-5}H39" stroke="#C77DFF" stroke-width="1.4" stroke-linecap="round" style="filter:drop-shadow(0 0 2px #C77DFF)"/>`,
  industrial:(a,b)=>`<rect x="3" y="${b-6}" width="40" height="4" fill="url(#ihz)" stroke="#111" stroke-width=".5"/>${[[3.4,a+3.4],[42.6,a+3.4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#c4c8ce" stroke="#2a2b2e" stroke-width=".5"/>`).join('')}`,
  sport:(a,b)=>`<path d="M0 ${b-11}L46 ${b-19}v3.6L0 ${b-7.4}Z" fill="#FF2A2A"/><path d="M0 ${b-5.6}L46 ${b-13.6}v2.2L0 ${b-3.4}Z" fill="#FF6A00"/>`,
  retro:(a,b)=>`<rect x="1" y="${b-8}" width="44" height="2.4" fill="url(#rc)"/>`
};
const wlK=P=>`stroke="${P.L}" stroke-width="${P.W}"`;
const wlTop=(P,h)=>{ const r=P.R; return `<path d="M0 ${h}V${r}Q0 0 ${r} 0H${46-r}Q46 0 46 ${r}V${h}Z" fill="${P.T}" ${wlK(P)}/>`; };
const wlFt=(P,y=54)=>P.legs?[4,36].map(x=>`<path d="M${x} ${y}h6l-1.4 4.6h-3.2z" fill="url(#rc)" stroke="#7d828a" stroke-width=".4"/>`).join(''):`<rect x="3" y="${y}" width="7" height="2.4" rx="1" fill="${P.L}"/><rect x="36" y="${y}" width="7" height="2.4" rx="1" fill="${P.L}"/>`;
const WLC_IC = {
  washer:(P,X)=>`${wlFt(P)}<rect width="46" height="54" rx="${P.R}" fill="${P.B}" ${wlK(P)}/>${wlTop(P,11)}${X(11,54)}
<rect x="4" y="3.2" width="13" height="4.6" rx="1.2" fill="${P.K}"/><circle cx="27" cy="5.5" r="1.1" fill="${P.A}"/><circle cx="36" cy="5.5" r="3" fill="${P.A}"/>
<circle cx="23" cy="31.5" r="14.5" fill="${P.T}" ${wlK(P)}/><circle cx="23" cy="31.5" r="10.6" fill="${P.G}" stroke="${P.L}" stroke-width=".7"/>
<path d="M12.6 33.5q5.2-3 10.4 0t10.4 0a10.4 10.4 0 0 1-20.8 0Z" fill="${P.gw}" opacity=".6"/><path d="M16.5 25.5a8 8 0 0 1 7.5-2.6" stroke="#fff" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".55"/>
<rect x="39.3" y="26" width="2.8" height="11" rx="1.3" fill="${P.A}"/>`,
  dishwasher:(P,X)=>`${wlFt(P)}<rect width="46" height="54" rx="${P.R}" fill="${P.B}" ${wlK(P)}/>${wlTop(P,10)}<rect x="4" y="21" width="38" height="27" rx="2" fill="none" stroke="${P.L}" stroke-width=".7" opacity=".5"/>${X(10,54)}
<circle cx="6" cy="5" r="1.4" fill="${P.A}"/><circle cx="11" cy="5" r="1.4" fill="${P.A}"/><circle cx="16" cy="5" r="1.4" fill="${P.A}"/><rect x="26" y="2.4" width="15" height="5.2" rx="1" fill="${P.K}"/><path d="M28.5 5h4" stroke="${P.gw}" stroke-width="1.4"/>
<rect x="8" y="13.5" width="30" height="3.4" rx="1.7" fill="${P.T}" ${wlK(P)}/>`,
  sink:(P,X)=>`<rect x="2" y="53" width="42" height="3" fill="${P.L}"/><rect y="20" width="46" height="34" rx="${P.R/2}" fill="${P.B}" ${wlK(P)}/>${X(20,54)}<path d="M23 23V50" ${wlK(P)}/>
<circle cx="19.4" cy="29" r="1.5" fill="${P.A}"/><circle cx="26.6" cy="29" r="1.5" fill="${P.A}"/>
<path d="M33 15V6.5a4 4 0 0 0-8 0v2.4" fill="none" stroke="${P.L}" stroke-width="3.6" stroke-linecap="round"/><path d="M33 15V6.5a4 4 0 0 0-8 0v2.4" fill="none" stroke="${P.F}" stroke-width="2" stroke-linecap="round"/><path d="M33 10.5h4" stroke="${P.F}" stroke-width="2.2" stroke-linecap="round"/>
<rect x="-4" y="15" width="54" height="5.5" rx="1.5" fill="${P.T}" ${wlK(P)}/>`,
  boiler:(P)=>`<path d="M15 44v12M31 44v12" stroke="${P.L}" stroke-width="4.4"/><path d="M15 44v12M31 44v12" stroke="${P.F}" stroke-width="2.6"/><rect x="7" width="32" height="47" rx="13" fill="${P.B}" ${wlK(P)}/><path d="M7.5 33H38.5" stroke="${P.L}" stroke-width=".7" opacity=".5"/>
<circle cx="23" cy="15" r="6.2" fill="${P.G}" ${wlK(P)}/><path d="M23 15l3.2-3" stroke="${P.A}" stroke-width="1.4" stroke-linecap="round"/><rect x="17" y="37" width="12" height="4.4" rx="1" fill="${P.K}"/>`,
  toilet:(P)=>`<rect x="6" width="34" height="22" rx="${P.R/2}" fill="${P.B}" ${wlK(P)}/><rect x="18" y="3" width="10" height="3" rx="1.5" fill="${P.A}"/>
<path d="M3 29h40q0 11-12 15l2 10H13l2-10Q3 40 3 29Z" fill="${P.B}" ${wlK(P)}/><rect x="1" y="24" width="44" height="5" rx="2.5" fill="${P.T}" ${wlK(P)}/>`,
  pipe:(P)=>`<path d="M0 30H40V56" fill="none" stroke="${P.L}" stroke-width="10" stroke-linejoin="round"/><path d="M0 30H40V56" fill="none" stroke="${P.F}" stroke-width="7.4" stroke-linejoin="round"/>
<rect x="12" y="22" width="14" height="16" rx="2" fill="${P.B}" ${wlK(P)}/><path d="M19 22v-8" stroke="${P.L}" stroke-width="2"/><circle cx="19" cy="10" r="7" fill="none" stroke="${P.A}" stroke-width="2.4"/><path d="M12 10h14M19 3v14" stroke="${P.A}" stroke-width="1.4"/>`
};
/* Scene palettes: B body, L line, W width, T trim, A accent, G glass, K display, F faucet/pipe, R radius, gw glass water, w* puddle, rg ripple, p* sensor puck */
const WLC_P = {
  futuristic:{B:'#0b1d3d',L:'#00E5FF',W:1.1,T:'#102e58',A:'#C77DFF',G:'#00E5FF1c',K:'#020814',F:'#00E5FF',R:5,gw:'#00B8FF',
    wf:'#0a8dff',wo:.55,ws:'#00E5FF',wh:'#c9f7ff',rg:'#00E5FF',pb:'#0b1f40',pt:'#12305c',ps:'#00E5FF',ok:'#3DFFA8',al:'#FF3B5C',of:'#4a6178'},
  industrial:{B:'url(#im)',L:'#1a1a1a',W:1.3,T:'url(#ib)',A:'#c0161c',G:'#16232c',K:'#0d0805',F:'#c9a03c',R:2,gw:'#3d7fb0',
    wf:'#2f78b4',wo:.8,ws:'#9fd0ff',wh:'#e4f3ff',rg:'#cfe8ff',pb:'#1a1a1a',pt:'#E0A800',ps:'#111',ok:'#6fd35c',al:'#ff3b30',of:'#555'},
  sport:{B:'#1d1d1d',L:'#e6e6e6',W:1.1,T:'url(#sr)',A:'#FF6A00',G:'#2b2b2b',K:'#050505',F:'#d9d9d9',R:4,gw:'#2A8CFF',
    wf:'#1f7bff',wo:.66,ws:'#8cc6ff',wh:'#eaf5ff',rg:'#a8d4ff',pb:'#FF2A2A',pt:'#262626',ps:'#FF2A2A',ok:'#22DD5F',al:'#FF2A2A',of:'#555'},
  retro:{B:'url(#re)',L:'#8a7560',W:.9,T:'url(#rc)',A:'url(#rbk)',G:'#bfe3dc',K:'#3d2b1f',F:'#c9ccd1',R:7,gw:'#2a9d8f',legs:1,
    wf:'#3e9fca',wo:.72,ws:'#ffffff',wh:'#ffffff',rg:'#ffffff',pb:'#b7bcc3',pt:'url(#rc)',ps:'#7d828a',ok:'#2a9d8f',al:'#e76f51',of:'#9a8f80'}
};
const WLC_BOX={washer:[11,54],dishwasher:[10,54],sink:[20,54]};
const WLC_BLOB='M-60 1C-62-7-47-12.5-31-11.5C-18-15.5 5-14.5 19-9.5C33-5 35 6 23 10.5C12 14.5-4 12.5-17 13.5C-33 15-58 10-60 1Z';
const WLC_DROP='M0-3s-2 2.6-2 3.9a2 2 0 0 0 4 0C2-.4 0-3 0-3Z';
const WLC_DEFS = {
  futuristic:'<linearGradient id="fw" x2="0" y2="1"><stop offset="0" stop-color="#061230"/><stop offset="1" stop-color="#0d2550"/></linearGradient><linearGradient id="ff" x2="0" y2="1"><stop offset="0" stop-color="#071a3c"/><stop offset="1" stop-color="#020814"/></linearGradient>',
  industrial:'<linearGradient id="im" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a9ea5"/><stop offset=".5" stop-color="#6e7279"/><stop offset="1" stop-color="#4b4e54"/></linearGradient><linearGradient id="ib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a1"/><stop offset=".45" stop-color="#c9a03c"/><stop offset="1" stop-color="#6e5214"/></linearGradient><pattern id="ihz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#E0A800"/><rect x="4" width="4" height="8" fill="#111"/></pattern><pattern id="idp" width="12" height="7" patternUnits="userSpaceOnUse"><rect width="12" height="7" fill="#5b5f66"/><path d="M1.5 3.4l4-1.6M7.5 5.8l3.4 1.2" stroke="#2c2e32" stroke-width="1.6" stroke-linecap="round"/><path d="M1.5 2.7l4-1.6M7.5 5.1l3.4 1.2" stroke="#a3a8b0" stroke-width="1.4" stroke-linecap="round"/></pattern><linearGradient id="ifs" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".6" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient><pattern id="iw" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="7" height="10" fill="#45484d"/><rect width="3.5" height="10" fill="#393b40"/><rect x="3" width="1" height="10" fill="#5d6167"/></pattern><radialGradient id="lh" cx=".38" cy=".32" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="ld" r=".5"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>',
  sport:'<pattern id="scf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#141414"/><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#202020"/></pattern><linearGradient id="sfl" x2="0" y2="1"><stop offset="0" stop-color="#1b1b1b"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient><linearGradient id="sr" x2="1"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient><linearGradient id="spl" x2="1"><stop offset="0" stop-color="#777"/><stop offset=".5" stop-color="#f2f2f2"/><stop offset="1" stop-color="#666"/></linearGradient>',
  retro:'<linearGradient id="rc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset=".55" stop-color="#9ea3ab"/><stop offset="1" stop-color="#e9ebee"/></linearGradient><linearGradient id="re" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e8d9b8"/></linearGradient><radialGradient id="rbk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#2b1a10"/></radialGradient><pattern id="rwp" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#cbe5dd"/><circle cx="3" cy="3" r="1" fill="#fff" opacity=".8"/><circle cx="9" cy="9" r="1" fill="#2a9d8f" opacity=".28"/></pattern>'
};
function wlScene(st,P,r,now){
  const k=r.k,col=k==='w'?P.al:k==='o'?P.of:P.ok,bx=WLC_BOX[r.ic],X=bx?WLC_X[st]:()=>'';
  let s=WLC_ROOM[st](P,col);
  if(k==='w'||r.dr){ const d=k==='w'?Math.min(30,Math.max(0,(now-(r.since||now))/1e3)):0;
    s+=`<g transform="translate(104 81)"><g class="pd${k==='w'?'':' dr'}" style="animation-delay:-${d.toFixed(1)}s"><path d="${WLC_BLOB}" fill="${P.wf}" fill-opacity="${P.wo}" stroke="${P.ws}" stroke-width=".8" stroke-opacity=".8"/><path class="sh" d="M-46-3C-34-8.5-14-9.5-1-7" stroke="${P.wh}" stroke-width="1.4" stroke-linecap="round" fill="none" opacity=".7"/><ellipse class="sh" cx="4" cy="7" rx="8" ry="1.4" fill="${P.wh}" opacity=".45"/></g></g>`; }
  s+=`<g class="ap" transform="translate(24 6)">${WLC_IC[r.ic](P,X)}</g>`;
  if(k==='w') s+=`<g transform="translate(74 48)"><path class="dp" d="${WLC_DROP}" fill="${P.wf}"/><path class="dp" style="animation-delay:-.7s" d="${WLC_DROP}" fill="${P.wf}"/></g><g transform="translate(104 81)">${[0,.8,1.6].map(x=>`<ellipse class="rp" rx="7" ry="2.4" fill="none" stroke="${P.rg}" stroke-width="1.2" style="animation-delay:-${x}s"/>`).join('')}</g>`;
  return s+`<g transform="translate(104 79)"><ellipse cy="3" rx="10" ry="3.2" fill="#000" opacity=".3"/><path d="M-8.5 0v2.4a8.5 2.9 0 0 0 17 0V0" fill="${P.pb}" stroke="${P.ps}" stroke-width=".6"/><ellipse rx="8.5" ry="2.9" fill="${P.pt}" stroke="${P.ps}" stroke-width=".6"/><circle class="led" cy="-.2" r="1.7" fill="${col}"${k==='o'?'':` style="filter:drop-shadow(0 0 2px ${col})"`}/></g>`;
}

/* ---- the status emblem: one per style ---- */
const WLC_EM = {
  futuristic(lv,c){
    let tk=''; for(let i=0;i<24;i++){ const a=wlXY(40,i*15),b=wlXY(i%6?42:44.5,i*15); tk+=`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; }
    const sym=lv==='al'?'<path d="M45 38.5v8.5" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="45" cy="53.4" r="1.9" fill="#fff"/>'
      :lv==='ok'?`<path d="M39.3 48.6l4 4 7.4-8.2" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
      :`<path d="M45 39v7.5" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="45" cy="52.8" r="1.8" fill="${c}"/>`;
    return `<svg viewBox="0 0 90 90" style="color:${c}"><path d="${tk}" stroke="${c}" stroke-opacity=".5"/><g class="rot"><circle cx="45" cy="45" r="36" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="16 7 3 7" opacity=".85"/></g>
<circle class="pr" cx="45" cy="45" r="28" fill="none" stroke="${c}" stroke-width="1.5"/><circle cx="45" cy="45" r="28" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-opacity=".6"/>
<path class="gl" d="M45 26.5S33 40 33 48a12 12 0 0 0 24 0C57 40 45 26.5 45 26.5Z" fill="${c}" fill-opacity="${lv==='al'?.9:.16}" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>${sym}</svg>`;
  },
  industrial(lv,c){
    const rv=[[11,11],[79,11],[11,79],[79,79]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#c4c8ce" stroke="#2a2b2e"/><path d="M${x-1.8} ${y+1}l3.6-2" stroke="#55595f"/>`).join('');
    return `<svg viewBox="0 0 90 90"><rect x="2" y="2" width="86" height="86" rx="7" fill="url(#im)" stroke="#1a1a1a" stroke-width="2"/>${rv}
<circle cx="45" cy="45" r="33" fill="url(#ib)" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="45" cy="45" r="27.5" fill="#111"/>
<g class="lp${lv==='al'?' fl':''}" style="color:${c}"><circle cx="45" cy="45" r="24.5" fill="${lv==='off'?'#3a3a3a':c}"/></g><circle cx="45" cy="45" r="24.5" fill="url(#ld)"/><circle cx="45" cy="45" r="24.5" fill="url(#lh)"/>
<g fill="none" stroke="#1d1d1d" stroke-width="2.4" opacity=".85"><circle cx="45" cy="45" r="14"/><path d="M20.5 45h49M45 20.5v49"/></g><path d="M29 36a18 18 0 0 1 11-11" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".55"/></svg>`;
  },
  sport(lv,c,c2){
    let f=''; for(let i=0;i<12;i++){ const x=(18+i*4.9).toFixed(1); f+=`<g class="fw" style="animation-delay:-${(i*.09).toFixed(2)}s"><rect x="${x}" y="14" width="5.3" height="40" fill="${c}"/><rect x="${x}" y="14" width="5.3" height="40" fill="${i%4<2?'#fff':'#000'}" opacity="${(i%4<2?.1:.22)*Math.abs(Math.sin(i*.8+.4)).toFixed(2)}"/></g>`; }
    return `<svg viewBox="0 0 90 90"><ellipse cx="16.5" cy="86" rx="10" ry="2.4" fill="#000" opacity=".6"/><rect x="14.4" y="9" width="3.8" height="77" rx="1.9" fill="url(#spl)"/><circle cx="16.3" cy="7.6" r="4" fill="url(#spl)"/><g style="filter:drop-shadow(0 0 6px ${c}66)">${f}</g></svg>`;
  },
  retro(lv,c,c2,a0,a1){
    let tk=''; for(let a=-120;a<=120;a+=20){ const p=wlXY(31.5,a),q=wlXY(a%60?28.5:27,a); tk+=`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; }
    const zn=[[-120,-30,'#2a9d8f'],[-30,30,'#e9c46a'],[30,120,'#e76f51']].map(([a,b,k])=>`<path d="${wlArc(25,a,b)}" stroke="${k}"/>`).join('');
    const dr=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-6S-4.5-.8-4.5 2a4.5 4.5 0 0 0 9 0C4.5-.8 0-6 0-6Z" fill="${f?'#e76f51':'none'}" stroke="${f?'none':'#2a9d8f'}" stroke-width="1.6"/>`;
    return `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="44" fill="url(#rc)" stroke="#8e939b" stroke-width=".6"/><circle cx="45" cy="45" r="38" fill="#fffaf0" stroke="#cfc4aa"/>
<g fill="none" stroke-width="4.2">${zn}</g><path d="${tk}" stroke="#3d2b1f" stroke-width="1"/>${dr(25,70,.9,0)}${dr(65,70,.9,1)}
<g class="nd${a0!==a1?' sw':''}" style="--a0:${a0}deg;--a1:${a1}deg"><g class="${lv==='al'?'wb':''}"><path d="M43.7 48L45 15.5L46.3 48Z" fill="#c0412a"/><path d="M44.1 48h1.8l-.4 7h-1z" fill="#3d2b1f"/></g></g>
<circle cx="45" cy="45" r="6.5" fill="url(#rbk)"/><circle cx="45" cy="45" r="2.2" fill="url(#rc)"/><path d="M14 42A31 31 0 0 1 57 12.5A35 35 0 0 0 14 42Z" fill="#fff" opacity=".5"/></svg>`;
  }
};
const WLC_NA={ok:-78,wn:-78,al:80,off:-122};
const WLC_OFF='<svg viewBox="0 0 24 24" width="13" height="13"><path d="M2.5 9a14 14 0 0 1 19 0M6 12.5a9 9 0 0 1 12 0M9.4 16a4 4 0 0 1 5.2 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.7" fill="currentColor"/><path d="M4 3l16 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

/* ---- per-style CSS ---- */
const WLC_CSS = {
futuristic:()=>`
ha-card::after{content:'';position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--lv) 8%,transparent),transparent);animation:wlscan 5s linear infinite;pointer-events:none}
ha-card.al{border-color:#FF3B5C;background:radial-gradient(120% 90% at 0% 0%,#FF3B5C2e 0%,transparent 55%),linear-gradient(160deg,#120a1f,#1a0d2c 60%,#0a0614)}
.nm{color:#9fdcf0}
.hl{font-size:18px;letter-spacing:1px;text-transform:uppercase;text-shadow:0 0 12px var(--lv)}
.tm{color:#f2fdff;text-shadow:0 0 14px var(--lv)}
.em .gl{filter:drop-shadow(0 0 6px currentColor)}
.bn{height:1px;background:linear-gradient(90deg,transparent,var(--lv) 20%,#C77DFF 80%,transparent);box-shadow:0 0 8px var(--lv)}
.t{background:linear-gradient(160deg,#10264cb0,#071229c8);border:1px solid #00E5FF2e;border-radius:8px;box-shadow:inset 0 0 22px #00E5FF0e,0 6px 16px #0007}
.t::before{content:'';position:absolute;inset:-1px;pointer-events:none;z-index:2;background:linear-gradient(var(--k),var(--k)) 0 0/14px 2px,linear-gradient(var(--k),var(--k)) 0 0/2px 14px,linear-gradient(#C77DFF,#C77DFF) 100% 100%/14px 2px,linear-gradient(#C77DFF,#C77DFF) 100% 100%/2px 14px;background-repeat:no-repeat;filter:drop-shadow(0 0 3px var(--k))}
.t.w{border-color:#FF3B5C99}
.sc{border-bottom:1px solid #00E5FF22}
.ap{filter:drop-shadow(0 0 2px #00E5FF99)}
.tn{font-size:10.5px;letter-spacing:1.5px;text-transform:uppercase;color:#cfefff}
.ch{font:700 9px/1 var(--n);letter-spacing:1.4px;text-transform:uppercase;color:var(--k);border:1px solid var(--k);background:color-mix(in srgb,var(--k) 14%,transparent);padding:4px 8px;border-radius:20px;text-shadow:0 0 6px var(--k)}
.vl{background:linear-gradient(160deg,#10264cb0,#071229c8);border:1px solid #00E5FF2e;border-radius:10px}
.vb{border:1.5px solid #00E5FF;color:#00E5FF;background:#00E5FF14;box-shadow:0 0 10px #00E5FF55,inset 0 0 10px #00E5FF22;border-radius:10px}
.vb.ur{border-color:#FF3B5C;color:#FF3B5C;background:#FF3B5C1c;box-shadow:0 0 14px #FF3B5C88,inset 0 0 10px #FF3B5C33}`,
industrial:()=>`
ha-card{padding:20px 20px 22px}
.nm{background:linear-gradient(#f3d77f,#b88a2a);color:#1a1a1a;padding:4px 12px 3px;border:1px solid #111;border-radius:3px;box-shadow:inset 0 1px 0 #fff9,0 2px 0 #000a;opacity:1;font-size:11px;letter-spacing:2px;text-shadow:0 1px 0 #fff6}
.pl{border-radius:3px;color:#111;background:linear-gradient(color-mix(in srgb,var(--lvf) 70%,#fff),var(--lvf) 55%,color-mix(in srgb,var(--lvf) 75%,#000));border:1px solid #111;box-shadow:inset 0 1px 0 #ffffff66,0 2px 0 #000a;font-size:10px}
.al .pl{color:#fff;text-shadow:0 1px 0 #0009}
.pl i{background:currentColor;box-shadow:none}
.hl{font-size:19px;text-transform:uppercase;letter-spacing:.5px;text-shadow:0 1px 0 #000,0 0 10px color-mix(in srgb,var(--lv) 40%,transparent)}
.sb{font-family:var(--n);font-weight:700;color:#d8cba6}
.tm{font:700 26px/1 var(--n);color:#ffb000;background:#111;border:1px solid #000;border-radius:3px;padding:5px 8px 3px;box-shadow:inset 0 2px 5px #000,0 1px 0 #ffffff26;text-shadow:0 0 6px #ffb00080;letter-spacing:-1px}
.em svg{filter:drop-shadow(0 3px 4px #000a)}
.lp{filter:drop-shadow(0 0 9px currentColor)}
.off .lp{filter:none}
.bn{height:8px;border-radius:2px;background:linear-gradient(#111,#2a2b2e);box-shadow:inset 0 1px 2px #000,0 1px 0 #ffffff14}
.al .bn{background:repeating-linear-gradient(-45deg,#E0A800 0 7px,#111 7px 14px);background-size:20px 8px;animation:wlhz 1s linear infinite}
.t{background:repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 5px),linear-gradient(165deg,#65686e,#46494e 55%,#36383c);border:3px solid #1f2023;border-radius:5px;box-shadow:inset 0 1px 0 #ffffff30,0 3px 7px #000a;padding:5px}
.t.w{background:linear-gradient(165deg,#65686e,#46494e 55%,#36383c) padding-box,repeating-linear-gradient(-45deg,#E0A800 0 7px,#111 7px 14px) border-box;border-color:transparent}
.sc{border:2px solid #151515;border-radius:3px;box-sizing:border-box}
.tf{padding:7px 3px 2px}
.tn{font-size:11px;letter-spacing:1px;text-transform:uppercase;text-shadow:0 1px 0 #000}
.ch{font:900 9.5px/1 "Arial Black",Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#111;background:linear-gradient(color-mix(in srgb,var(--kf) 70%,#fff),var(--kf) 55%,color-mix(in srgb,var(--kf) 75%,#000));padding:5px 7px 4px;border:1px solid #111;border-radius:2px;box-shadow:inset 0 1px 0 #ffffff55,0 2px 0 #000a}
.t.w .ch{color:#fff;text-shadow:0 1px 0 #0009}
.ba{color:#e8dcb8}
.vl{background:#1b1c1f;border:1px solid #0b0b0c;border-radius:4px;box-shadow:inset 0 2px 6px #000d,0 1px 0 #ffffff1c}
.vb{border:2px solid #1a1a1a;color:#1a1a1a;background:linear-gradient(#f0d27a,#b88a2a);box-shadow:inset 0 1px 0 #fff8,0 2px 0 #000a;border-radius:6px}
.vb.ur{color:#fff;background:linear-gradient(#e0262d,#8e0f13);text-shadow:0 1px 0 #0008}
.hz{position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);background-size:28px 7px;animation:wlhz 1s linear infinite;z-index:2}`,
sport:()=>`
ha-card{padding:16px 16px 28px}
.nm{font-size:14px;letter-spacing:2px;font-style:italic;opacity:.75}
.pl{transform:skewX(-12deg);border-radius:3px;border:none;color:#fff;background:linear-gradient(135deg,var(--lvf),color-mix(in srgb,var(--lvf) 55%,#000));font-size:12px;font-style:italic;box-shadow:0 0 12px color-mix(in srgb,var(--lvf) 50%,transparent)}
.pl i{background:#fff;box-shadow:none}
.hl{font-size:27px;font-style:italic;text-transform:uppercase;letter-spacing:.5px;line-height:1.02;text-shadow:0 0 14px color-mix(in srgb,var(--lv) 45%,transparent)}
.sb{font-size:14.5px;font-weight:700;color:#c8c8c8}
.sb em{color:var(--wn)}
.tm{font:italic 900 28px/1 var(--n);text-shadow:0 0 12px var(--lv)}
.bn{height:4px;background:linear-gradient(90deg,var(--lvf),#FF6A00 40%,#ffffff26 40.4%,#ffffff08);transform:skewX(-30deg)}
.t{background:linear-gradient(160deg,#222,#0d0d0d);border:1px solid #2f2f2f;border-radius:8px;box-shadow:inset 0 1px 0 #ffffff14,0 4px 10px #000b}
.t::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--k);box-shadow:0 0 10px var(--k);z-index:2}
.t::after{content:'';position:absolute;right:-8px;bottom:0;width:56px;height:4px;background:linear-gradient(90deg,#FF2A2A,#FF6A00);transform:skewX(-40deg)}
.t.w{border-color:#FF2A2A}
.tf{padding:6px 10px 11px 13px}
.tn{font-size:15px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;font-style:italic}
.ch{font:700 12px/1 Rajdhani,"Segoe UI",sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,var(--kf),color-mix(in srgb,var(--kf) 55%,#000));padding:4px 9px 3px;transform:skewX(-12deg);border-radius:2px}
.ba{font-style:italic;font-size:12px}
.vl{background:linear-gradient(135deg,#222,#121212);border-left:3px solid var(--vc);transform:skewX(-6deg)}
.vl>*{transform:skewX(6deg)}
.vb{border:none;color:#fff;background:linear-gradient(135deg,#3a3a3a,#1e1e1e);border-radius:4px;transform:skewX(0);box-shadow:0 0 0 1px #555}
.vb.ur{background:linear-gradient(135deg,#FF2A2A,#FF6A00);box-shadow:0 0 14px #FF2A2A88}`,
retro:()=>`
ha-card{padding:18px 18px 20px}
.nm{font-size:14px;letter-spacing:.6px;text-transform:none;opacity:1;color:#7a6450;font-weight:400}
.pl{color:#fffaf0;background:var(--lvf);border:none;box-shadow:inset 0 1px 0 #ffffff70,inset 0 -2px 0 #00000026,0 1px 2px #3d2b1f50;font-size:11px;font-weight:400;letter-spacing:1px;padding:4px 11px 3px}
.pl i{box-shadow:none;background:#fffaf0}
.hl{font-size:25px;font-weight:400;line-height:1.1}
.sb{font-size:13px}
.sb em{color:var(--wn)}
.tm{font:400 30px/1 var(--n);color:#3d2b1f}
.em svg{filter:drop-shadow(0 2px 3px #3d2b1f55)}
.bn{height:7px;border-radius:4px;overflow:hidden;background:linear-gradient(#fff,#dfe2e6 35%,#9ea3aa 55%,#c9ccd1 75%,#f4f5f7);box-shadow:0 1px 2px #3d2b1f40}
.bn::after{content:'';position:absolute;top:0;bottom:0;width:70px;left:-70px;background:linear-gradient(90deg,transparent,#fff,transparent);animation:wlgt 7s ease-in-out infinite}
.t{background:linear-gradient(170deg,#fffaf0,#f3e8cf);border:2px solid #c9ccd1;border-radius:16px;box-shadow:inset 0 1px 0 #fff,0 3px 8px #3d2b1f2e}
.t.w{border-color:#e76f51}
.sc{border-bottom:2px solid #c9ccd1}
.tn{font-size:15px}
.ch{font-size:10.5px;letter-spacing:1px;text-transform:uppercase;color:#fffaf0;background:var(--kf);padding:4px 10px 3px;border-radius:12px;box-shadow:inset 0 1px 0 #ffffff70,inset 0 -2px 0 #00000026}
.ba{font-family:var(--n);font-weight:400;font-size:12px;color:#76604c}
.t.o .sc{filter:grayscale(.7) opacity(.75)}
.vl{background:linear-gradient(#fffaf0,#f6edd6);border:2px solid #c9ccd1;border-radius:16px;box-shadow:inset 0 1px 0 #fff,0 2px 5px #3d2b1f26}
.vt b{font-weight:400}
.vb{border:2px solid #c9ccd1;color:#fffaf0;background:linear-gradient(#36b2a3,#22867a);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #1b6b61,0 6px 10px #3d2b1f33;border-radius:999px;font-weight:400}
.vb.ur{background:linear-gradient(#ef8a6e,#d0522f);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #9c3b20,0 6px 10px #3d2b1f33}`
};

class WaterLeakCard extends HTMLElement {
  static getStubConfig(h){
    const s=(h&&h.states)||{},ids=Object.keys(s).filter(k=>k.startsWith('binary_sensor.')&&(s[k].attributes||{}).device_class==='moisture').slice(0,4);
    return ids.length?{sensors:ids}:{demo:true};
  }
  setConfig(c){
    if(!c||typeof c!=='object') throw new Error('Invalid configuration');
    let ss=c.sensors; const demo=!!c.demo;
    if(ss!=null&&!Array.isArray(ss)) throw new Error('sensors must be a list: entity ids or {entity, name, battery, icon}');
    if((!ss||!ss.length)&&!demo) throw new Error('sensors is required: a list of leak sensors (binary_sensor with device_class moisture)');
    ss=(ss||[]).map((x,i)=>{ const o=typeof x==='string'?{entity:x}:x&&typeof x==='object'?Object.assign({},x):null;
      if(!o||typeof o.entity!=='string'||!o.entity) throw new Error(`sensors[${i}]: entity is required`); return o; });
    if(!ss.length) ss=['washer','dishwasher','sink'].map((ic,i)=>({entity:'binary_sensor.demo_'+ic,icon:ic,_f:i+1}));
    const bl=parseFloat(c.battery_low);
    this.c=Object.assign({style:'futuristic',lang:'it'},c,{sensors:ss,demo,battery_low:isFinite(bl)?bl:20});
    if(!this.shadowRoot){ this.attachShadow({mode:'open'});
      this.shadowRoot.addEventListener('click',e=>this._click(e));
      this.shadowRoot.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-e],.vb')){ e.preventDefault(); this._click(e); } });
    }
    this._k=null; this._d0=null; this._pv={}; this._dt={};
    if(this._h) this._render();
  }
  getCardSize(){ const n=this.c?this.c.sensors.length:3; return 3+Math.ceil(n/3)*3+(this.c&&this.c.valve?1:0); }
  getGridOptions(){ return {columns:12,rows:'auto'}; }
  connectedCallback(){ this._go(); }
  disconnectedCallback(){ clearInterval(this._iv); clearTimeout(this._at); this._iv=this._at=null; this._arm=0; this._d0=null; }
  _go(){ if(!this._iv&&this.isConnected&&this._h) this._iv=setInterval(()=>this._render(),1000); }
  set hass(h){ this._h=h; if(!this.c) return; this._render(); this._go(); }

  /* ---- readings ---- */
  _bat(s){
    if(s.battery===false||s._f) return null;
    const h=this._h; let id=s.battery;
    if(!id){ const o=s.entity.split('.')[1]||'',b=o.replace(/_(water_leak|leak|moisture|water|flood|wet)$/,''); id=[`sensor.${b}_battery`,`sensor.${o}_battery`].find(x=>h.states[x]); if(!id) return null; }
    const st=h.states[id]; if(!st) return {v:null,lo:false,id};
    const v=String(st.state).toLowerCase(),n=parseFloat(v);
    if(isFinite(n)) return {v:Math.round(n),lo:n<this.c.battery_low,id};
    if(id.startsWith('binary_sensor.')) return {v:null,lo:v==='on',ok:v==='off',id};
    return {v:null,lo:['low','critical','empty'].includes(v),id};
  }
  _rows(now,T){
    const c=this.c,h=this._h,pv=this._pv,dt=this._dt;
    const R=c.sensors.map((s,i)=>{
      const st=s._f?null:h.states[s.entity],n=s.name!=null?String(s.name):s._f?T.demo[s._f-1]:wlNm(st,s.entity);
      const ic=WLC_IC[s.icon]?s.icon:wlIc(s.entity+' '+n+' '+((st&&st.attributes&&st.attributes.friendly_name)||''));
      const v=st?String(st.state).toLowerCase():'',t=st?Date.parse(st.last_changed):NaN;
      return {e:s.entity,n,ic,k:WLC_WET.includes(v)?'w':v==='off'||v==='dry'?'d':'o',since:isFinite(t)?t:null,b:this._bat(s),f:!!s._f};
    });
    if(c.demo){ const D=this._dm(now),w=Math.max(0,R.findIndex(r=>r.ic==='washer'));
      R.forEach((r,i)=>{ r.k=D.w&&i===w?'w':'d'; r.since=D.t0; if(!r.b||r.b.v==null) r.b={v:[86,64,93,71][i%4],lo:false}; }); }
    R.forEach(r=>{ if(pv[r.e]==='w'&&r.k==='d') dt[r.e]=now; pv[r.e]=r.k; r.dr=r.k==='d'&&dt[r.e]&&now-dt[r.e]<2500; });
    return R;
  }
  /* demo loop, 24 s: dry 7 s -> leak at the washing machine 12 s (valve shuts after 4 s) -> dry */
  _dm(now){ if(this._d0==null) this._d0=now; const t=(now-this._d0)%24000; return {t,w:t>=7000&&t<19000,t0:now-t+7000}; }
  _valve(now){
    const c=this.c; if(!c.valve) return null;
    if(c.demo){ const D=this._dm(now); return {o:!(D.w&&D.t>=11000),f:1}; }
    const st=this._h.states[c.valve]; if(!st) return {o:null};
    const v=st.state,d=c.valve.split('.')[0];
    return {o:d==='valve'||d==='cover'?(v==='open'||v==='opening'?true:v==='closed'||v==='closing'?false:null):v==='on'?true:v==='off'?false:null,mv:v==='opening'||v==='closing'};
  }

  /* ---- actions ---- */
  _click(e){
    if(e.target.closest('.vb')){ e.stopPropagation(); this._press(); return; }
    const el=e.target.closest('[data-e]'); if(!el||!el.dataset.e||!this._h||!this._h.states[el.dataset.e]) return;
    const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:el.dataset.e}; this.dispatchEvent(ev);
  }
  _press(){
    const c=this.c,h=this._h,V=h&&this._valve(Date.now()); if(!V||V.o==null) return;
    clearTimeout(this._at);
    if(!this._arm){ this._arm=1; this._at=setTimeout(()=>{ this._arm=0; this._render(); },3000); }
    else { this._arm=0; if(!V.f&&!c.demo){ const d=c.valve.split('.')[0];
      if(d==='valve') h.callService('valve',V.o?'close_valve':'open_valve',{entity_id:c.valve});
      else if(d==='cover') h.callService('cover',V.o?'close_cover':'open_cover',{entity_id:c.valve});
      else h.callService(['switch','input_boolean','fan','light'].includes(d)?d:'homeassistant',V.o?'turn_off':'turn_on',{entity_id:c.valve}); } }
    this._render();
  }

  /* ---- view ---- */
  _render(){
    const h=this._h,c=this.c; if(!h||!c) return;
    const now=Date.now(),T=WLC_T[c.lang]||WLC_T.it,R=this._rows(now,T);
    const W=R.filter(r=>r.k==='w'),O=R.filter(r=>r.k==='o'),L=R.filter(r=>r.b&&r.b.lo);
    const lv=W.length?'al':O.length===R.length?'off':O.length||L.length?'wn':'ok',V=this._valve(now);
    const name=c.name!=null?String(c.name):T.title;
    const k=JSON.stringify([c.style,c.lang,name,lv,R.map(r=>[r.e,r.n,r.ic,r.k,r.k==='w'?r.since:0,r.b&&[r.b.v,r.b.lo,r.b.ok]]),V&&[V.o,V.mv],this._arm]);
    if(k!==this._k){ this._k=k; this._paint(R,W,O,L,lv,V,name,T,now); }
    const tm=this.shadowRoot.getElementById('tm');
    if(tm&&W.length){ const v=wlDur(now-Math.min(...W.map(r=>r.since||now)),T); if(tm.textContent!==v) tm.textContent=v; }
  }
  _paint(R,W,O,L,lv,V,name,T,now){
    const c=this.c,st=WLC_S[c.style]?c.style:'futuristic',S=WLC_S[st],P=WLC_P[st],h=this._h;
    const col=k=>({ok:S.ok,al:S.al,wn:S.wn,off:S.off,d:S.ok,w:S.al,o:S.off})[k],fil=k=>({ok:S.okf,al:S.alf,wn:S.wnf,off:S.offf,d:S.okf,w:S.alf,o:S.offf})[k];
    const lc=col(lv),lf=fil(lv),first=(W[0]||R.find(r=>!r.f&&h.states[r.e])||{}).e||'';
    let hl,sb;
    if(lv==='al'){ const s0=Math.min(...W.map(r=>r.since||now));
      hl=`${W.length>1?T.leaks:T.leak}: ${W.map(r=>wlEsc(r.n)).join(', ')}`;
      sb=`<b class="tm" id="tm">${wlDur(now-s0,T)}</b><span>${T.since} · ${T.at} ${wlAt(s0,now)}</span>`; }
    else if(lv==='off'){ hl=T.allOff; sb=`<span>${T.chk}</span>`; }
    else { const D=R.length-O.length;
      hl=O.length?`${O.length} ${O.length>1?T.offN:T.off1}`:T.dry;
      sb=`<span>${O.length?`${D}/${R.length} ${T.dryN}`:`${R.length} ${R.length>1?T.sN:T.s1} · ${T.noLeak}`}</span>${L.length?`<span><em>${L.length>1?T.lowBN:T.lowB}: ${L.map(r=>wlEsc(r.n)).join(', ')}</em></span>`:''}`; }
    const pill={ok:T.pOk,al:T.pAl,wn:T.pWn,off:T.pOff}[lv];
    const na=WLC_NA[lv],a0=this._na==null?-122:this._na; this._na=na;
    const em=WLC_EM[st](lv,lc,{ok:'#139a40',al:'#b51010',wn:'#c99000',off:'#3d3d3d'}[lv],a0,na);
    const n=R.length,cols=n<=3?n:n===4?2:3;
    const tiles=R.map(r=>{ const ch=r.k==='w'?T.cW:r.k==='o'?T.cO:T.cD;
      return `<div class="t ${r.k}" style="--k:${col(r.k)};--kf:${fil(r.k)}" data-e="${wlEsc(r.e)}" tabindex="0" role="button" aria-label="${wlEsc(r.n)}: ${ch}"><svg class="sc" viewBox="0 0 140 100" aria-hidden="true">${wlScene(st,P,r,now)}</svg>${r.k==='w'?'<span class="bg">!</span>':r.k==='o'?`<span class="bg">${WLC_OFF}</span>`:''}<div class="tf"><div class="tn">${wlEsc(r.n)}</div><div class="tr"><span class="ch">${ch}</span>${r.b?this._batH(r.b,T):''}</div></div></div>`; }).join('');
    let vl='';
    if(V){ const vc=V.o==null?S.off:V.o?S.ok:lv==='al'?S.ok:S.dim, ur=lv==='al'&&V.o===true;
      const vs=V.o==null?T.un:V.mv?T.vMove:V.o?T.vOpen:T.vClosed, ve=V.f?'':wlEsc(c.valve);
      vl=`<div class="vl" style="--vc:${vc}"><span class="vi" data-e="${ve}">${this._vi(st,V.o,vc,P)}</span><span class="vt" data-e="${ve}"><em>${T.water}</em><b>${vs}</b></span>
<button class="vb${this._arm?' arm':''}${ur?' ur':''}${V.o==null?' dis':''}"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z" fill="none" stroke="currentColor" stroke-width="2.2"/>${V.o?'<path d="M4 4l16 16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>':''}</svg><span>${this._arm?T.sure:V.o===false?T.open:T.close}</span></button></div>`; }
    const _cm=[...this.shadowRoot.children].filter(x=>x.localName==='card-mod');
    this.shadowRoot.innerHTML=`<style>${this._css(S,st,lc,lf)}${WLC_CSS[st]()}</style><ha-card class="${st} ${lv}"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${WLC_DEFS[st]}</defs></svg>
<div class="hd"><div class="em" data-e="${wlEsc(first)}" title="${wlEsc(pill)}"${first?' tabindex="0" role="button"':''}>${em}</div><div class="hi">
<div class="tp"><span class="nm" data-e="${wlEsc(first)}">${wlEsc(name)}</span><span class="pl"><i></i>${pill}</span></div>
<div class="hl">${hl}</div><div class="sb">${sb}</div></div></div>
<div class="bn"></div><div class="wr"><div class="gr c${Math.min(n,5)}" style="--c:${cols}">${tiles}</div></div>${vl}${st==='industrial'&&lv==='al'?'<span class="hz"></span>':''}</ha-card>`;
    _cm.forEach(x=>this.shadowRoot.appendChild(x));
  }
  _batH(b,T){
    const w=b.v!=null?Math.max(1.2,14.4*Math.min(1,b.v/100)):b.lo?2:b.ok?14.4:0,tx=b.v!=null?b.v+'%':b.lo?T.low:b.ok?'OK':'—';
    return `<span class="ba${b.lo?' lo':''}" title="${T.bat} ${tx}"><svg viewBox="0 0 22 11" aria-hidden="true"><rect x=".75" y=".75" width="18" height="9.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="19.6" y="3.4" width="2" height="4.2" rx=".9" fill="currentColor"/>${w?`<rect x="2.6" y="2.6" width="${w.toFixed(1)}" height="5.8" rx="1" fill="currentColor"/>`:''}</svg>${tx}</span>`;
  }
  _vi(st,o,vc,P){
    if(st==='retro') return `<svg viewBox="0 0 44 38"><circle cx="22" cy="19" r="17" fill="url(#rc)"/><circle cx="22" cy="19" r="13.6" fill="url(#rbk)"/><g transform="rotate(${o?0:90} 22 19)"><path d="M22 7.5v9" stroke="#fffaf0" stroke-width="3" stroke-linecap="round"/></g><circle cx="22" cy="19" r="3.6" fill="url(#rc)"/><circle cx="22" cy="19" r="17.6" fill="none" stroke="${vc}" stroke-width="1.8"/></svg>`;
    const pc={futuristic:'#12305c',industrial:'#b8902f',sport:'#cfcfcf'}[st],ol=st==='futuristic'?'#00E5FF':st==='industrial'?'#000':'#555';
    return `<svg viewBox="0 0 44 38"><path d="M2 27H42" stroke="${ol}" stroke-width="10" stroke-linecap="round"/><path d="M2 27H42" stroke="${pc}" stroke-width="7.4" stroke-linecap="round"/>${o?`<path class="fl" d="M4 27H40" stroke="${P.gw}" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>`:''}
<rect x="14" y="18" width="16" height="16" rx="3" fill="${P.B}" stroke="${ol}" stroke-width="1.4"/><path d="M22 18v-7" stroke="${ol}" stroke-width="2.6"/><g transform="rotate(${o?0:-90} 22 9)"><path d="M11 9h22" stroke="#000" stroke-opacity=".55" stroke-width="6.6" stroke-linecap="round"/><path d="M11 9h22" stroke="${vc}" stroke-width="4.2" stroke-linecap="round"/></g><circle cx="22" cy="9" r="2.6" fill="${pc}" stroke="${ol}" stroke-width=".8"/></svg>`;
  }
  _css(S,st,lc,lf){ return `:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;box-sizing:border-box;padding:16px;color:${S.tx};font-family:${S.f};background:${S.bg};border:${S.bd};border-radius:${S.r};box-shadow:${S.sh};container-type:inline-size;
 --tx:${S.tx};--dim:${S.dim};--ok:${S.ok};--al:${S.al};--wn:${S.wn};--n:${S.n};--f:${S.f};--lv:${lc};--lvf:${lf};--sh:${S.sh}}
ha-card::before{content:'';position:absolute;inset:0;background:${S.deco};pointer-events:none}
ha-card.ok{animation:wlgo 4s ease-in-out infinite}
ha-card.al{animation:wlga 1.2s ease-in-out infinite}
@keyframes wlgo{50%{box-shadow:var(--sh),0 0 22px color-mix(in srgb,var(--lvf) 40%,transparent)}}
@keyframes wlga{50%{box-shadow:var(--sh),0 0 34px color-mix(in srgb,var(--lvf) 75%,transparent),inset 0 0 26px color-mix(in srgb,var(--lvf) 22%,transparent)}}
.hd,.bn,.wr,.vl{position:relative;z-index:1}
.hd{display:flex;align-items:center;gap:14px}
.em{flex:none;width:86px;height:86px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.em svg{width:100%;height:100%;display:block;overflow:visible}
.hi{flex:1;min-width:0}
.tp{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nm{min-width:0;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.pl{flex:none;display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:4px 9px;border-radius:999px;color:var(--lv);border:1px solid currentColor;background:color-mix(in srgb,var(--lv) 14%,transparent);white-space:nowrap}
.pl i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor}
.ok .pl i{animation:wlbr 3s ease-in-out infinite}.al .pl i{animation:wlbl .8s ease-in-out infinite}
.hl{margin-top:6px;font-size:20px;line-height:1.15;font-weight:700;color:var(--lv);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.sb{margin-top:7px;font-size:12px;color:var(--dim);display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;line-height:1.3}
.sb em{font-style:normal;color:var(--wn)}
.sb span+span::before{content:'· ';color:var(--dim)}
.tm{font:900 28px/1 var(--n);color:var(--tx);font-variant-numeric:tabular-nums;white-space:nowrap}
.bn{margin:14px 0}
.wr{container:wl/inline-size}
.gr{display:grid;gap:10px;grid-template-columns:repeat(var(--c),minmax(0,1fr))}
.gr.c1{max-width:300px;margin:0 auto}
@container wl (max-width:430px){.gr.c3,.gr.c5{--c:2!important}.gr.c3>.t:last-child{grid-column:1/-1;justify-self:center;width:calc(50% - 5px)}}
@container wl (min-width:660px){.gr.c4{--c:4!important}}
@container wl (max-width:250px){.gr{--c:1!important}.gr.c3>.t:last-child{width:auto;justify-self:stretch}}
.t{position:relative;min-width:0;box-sizing:border-box;overflow:hidden;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
.t:focus-visible,.em:focus-visible{outline:2px solid var(--lv);outline-offset:2px}
.sc{display:block;width:100%;height:auto;overflow:hidden}
.t.o .sc{filter:grayscale(.85) brightness(.7)}
.t.w{animation:wltw 1.2s ease-in-out infinite}
@keyframes wltw{50%{box-shadow:0 0 18px color-mix(in srgb,var(--kf) 70%,transparent),inset 0 0 14px color-mix(in srgb,var(--kf) 25%,transparent)}}
.bg{position:absolute;top:8px;right:8px;z-index:3;width:21px;height:21px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 14px/1 Arial,sans-serif;color:#fff;background:var(--kf);box-shadow:0 1px 3px #0008}
.t.w .bg{animation:wlbg .9s ease-in-out infinite;box-shadow:0 0 10px var(--kf)}
@keyframes wlbg{50%{transform:scale(1.2);box-shadow:0 0 18px var(--kf),0 0 0 4px color-mix(in srgb,var(--kf) 30%,transparent)}}
.tf{padding:7px 10px 9px}
.tn{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.2}
.tr{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:6px;min-width:0}
.ch{white-space:nowrap;flex:none}
.ba{display:inline-flex;align-items:center;gap:4px;font:700 11px var(--n);color:var(--dim);white-space:nowrap;min-width:0}
.ba svg{width:19px;height:10px;flex:none}
.ba.lo{color:var(--al);animation:wllo 1.4s ease-in-out infinite}
@keyframes wllo{50%{opacity:.55}}
.pd{animation:wlsp 2.6s cubic-bezier(.2,.7,.3,1) both}
.pd.dr{animation:wldr 2s ease-in both}
.sh{animation:wlbr 2.4s ease-in-out infinite}
.rp{vector-effect:non-scaling-stroke;opacity:0;animation:wlrp 2.4s ease-out infinite}
.dp{opacity:0;animation:wldp 1.4s ease-in infinite}
.t.d .led{animation:wlbr 3.2s ease-in-out infinite}
.t.w .led{animation:wlbl .7s ease-in-out infinite}
.em .rot{transform-origin:45px 45px;animation:wlrot 14s linear infinite}
.al .em .rot{animation-duration:2.6s}
.em .pr{transform-origin:45px 45px;animation:wlpr 3.2s ease-out infinite}
.al .em .pr{animation-duration:1.1s}
.off .em .pr,.off .em .rot{animation:none}
.lp.fl{animation:wlfl .9s ease-in-out infinite}
.ok .lp{animation:wlbr 3.6s ease-in-out infinite}
.fw{animation:wlwv 2.4s ease-in-out infinite}
.al .fw{animation-duration:.85s}
.off .fw{animation:none}
.nd{transform-origin:45px 45px;transform:rotate(var(--a1))}
.nd.sw{animation:wlsw 1.5s cubic-bezier(.3,1.5,.5,1) both}
.wb{transform-origin:45px 45px;animation:wlwb .7s ease-in-out infinite}
.fl{animation:wlfw .8s linear infinite}
.vl{display:flex;align-items:center;gap:10px;margin-top:12px;padding:8px 10px}
.vi{flex:none;width:44px;height:38px;cursor:pointer}
.vi svg{width:100%;height:100%;display:block}
.vt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;cursor:pointer}
.vt em{font-style:normal;font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--dim)}
.vt b{font-size:15px;color:var(--vc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vb{all:unset;box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:center;gap:7px;max-width:62%;padding:9px 14px;cursor:pointer;font:700 12px/1.2 var(--f);letter-spacing:1.2px;text-transform:uppercase;text-align:center}
.vb:active{filter:brightness(1.25)}
.vb.ur{animation:wlur 1.1s ease-in-out infinite}
.vb.arm{animation:wlar .8s ease-in-out infinite}
@keyframes wlur{50%{filter:brightness(1.35) saturate(1.2)}}
@keyframes wlar{50%{opacity:.6}}
.vb.dis{opacity:.45;cursor:default}
.vb svg{flex:none}
@keyframes wlsp{0%{transform:scale(.06);opacity:.2}100%{transform:scale(1);opacity:1}}
@keyframes wldr{0%{transform:scale(1);opacity:1}100%{transform:scale(.25);opacity:0}}
@keyframes wlrp{0%{transform:scale(.5);opacity:.95}100%{transform:scale(4.4);opacity:0}}
@keyframes wldp{0%{transform:translateY(0);opacity:0}15%,80%{opacity:1}100%{transform:translateY(15px);opacity:0}}
@keyframes wlbr{50%{opacity:.4}}
@keyframes wlbl{50%{opacity:.35}}
@keyframes wlrot{to{transform:rotate(360deg)}}
@keyframes wlpr{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.5);opacity:0}}
@keyframes wlfl{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes wlwv{0%,100%{transform:translateY(-3px)}50%{transform:translateY(3px)}}
@keyframes wlsw{from{transform:rotate(var(--a0))}to{transform:rotate(var(--a1))}}
@keyframes wlwb{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes wlfw{to{stroke-dashoffset:-7}}
@keyframes wlscan{to{top:110%}}
@keyframes wlhz{to{background-position:28px 0}}
@keyframes wlgt{55%,100%{left:100%}}
@container wl (max-width:300px){.tn{font-size:11px}}
@container (max-width:420px){.em{width:66px;height:66px}.hd{gap:12px}.hl{font-size:18px}.tm{font-size:24px}}
@media (prefers-reduced-motion:reduce){ha-card,ha-card *,ha-card::after{animation:none!important}}
`; }
}

if(!customElements.get('water-leak-card')) customElements.define('water-leak-card',WaterLeakCard);
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='water-leak-card')) window.customCards.push({type:'water-leak-card',name:'Water Leak Card',description:'Every water leak sensor on its own floor tile: calm dry pulse, spreading puddle with ripples and alarm, time since detection, batteries, offline sensors, optional water valve. Styles: futuristic, industrial, sport, retro.',preview:true});
console.info(`%c WATER-LEAK-CARD %c v${WLC_VERSION} `,'color:#020814;background:#3DFFA8;font-weight:700','color:#3DFFA8;background:#020814');
