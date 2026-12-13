{
const $=id=>document.getElementById(id);
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const A=(f,...a)=>{try{const s=window.SFX;if(s&&typeof s[f]==='function')s[f](...a)}catch(e){}};

/* ---------- data ---------- */
const TYPES=[
 {n:'Stone belt',base:[150,136,126],rim:[110,170,255],spec:.12,crack:'#1c1513',edge:'rgba(255,240,225,.35)',chip:['#9a8c82','#d6c9bc','#5b504a'],acc:'#ffd84d'},
 {n:'Ice field',base:[78,186,232],rim:[210,248,255],spec:.95,crack:'#570b34',edge:'rgba(240,252,255,.7)',chip:['#7fd8f5','#e6faff','#ae206c'],acc:'#7fe3ff',glint:1.2},
 {n:'Crystal reef',base:[214,66,146],rim:[255,214,120],spec:.75,crack:'#4a0f35',edge:'rgba(255,220,240,.6)',chip:['#ff6fb8','#ffd0ea','#9b2a6e'],acc:'#ff7ac0',spikes:true,glint:.6},
 {n:'Magma zone',base:[84,42,36],rim:[255,110,40],spec:.08,crack:'#ffd28a',edge:'rgba(255,170,120,.25)',chip:['#5b2b24','#ff8a2a','#2a1210'],acc:'#ff8a2a',vein:'#ff8a2a',emb:'#ff7a1f'},
 {n:'Gold rush',base:[230,172,38],rim:[255,236,190],spec:1,crack:'#5e3d06',edge:'rgba(255,248,210,.7)',chip:['#ffd84d','#fff3ae','#a3700f'],acc:'#ffe27a',glint:2},
 {n:'Toxic swamp',base:[92,160,58],rim:[210,255,120],spec:.45,crack:'#1d3a0a',edge:'rgba(220,255,180,.35)',chip:['#7ccf4a','#d8ff9a','#2f5a16'],acc:'#a6ff5a',vein:'#9dff5a',emb:'#7dff3a'},
 {n:'Void rift',base:[48,42,72],rim:[120,240,255],spec:.4,crack:'#5ff2ff',edge:'rgba(180,240,255,.3)',chip:['#5b3248','#8fe9ff','#201119'],acc:'#b48bff',vein:'#5ff2ff',emb:'#9fe9ff'},
 {n:'Prism nebula',base:[205,200,225],rim:[255,120,220],spec:.95,crack:'#5a3a7a',edge:'rgba(255,255,255,.7)',chip:['#ffd0f5','#c8f4ff','#b9a6ff'],acc:'#ff9df0',spikes:true,glint:2},
 {n:'Neon grid',base:[34,30,54],rim:[255,60,200],spec:.5,crack:'#ff4fe0',edge:'rgba(255,120,240,.3)',chip:['#432133','#ff4fe0','#4ff0ff'],acc:'#ff4fe0',vein:'#ff4fe0',emb:'#4ff0ff'},
 {n:'Candy belt',base:[255,168,208],rim:[160,240,255],spec:.8,crack:'#c2185b',edge:'rgba(255,255,255,.8)',chip:['#ffb0d6','#ffffff','#9fe9ff'],acc:'#ffb0e0',glint:1.5,spikes:true},
 {n:'Storm front',base:[72,92,142],rim:[180,220,255],spec:.6,crack:'#bfe9ff',edge:'rgba(220,240,255,.4)',chip:['#5a6a9a','#ffecdf','#5c2643'],acc:'#9fd3ff',vein:'#bfe9ff',emb:'#ffecdf',storm:true},
 {n:'Event horizon',base:[24,18,26],rim:[255,140,40],spec:.3,crack:'#ffb347',edge:'rgba(255,180,90,.3)',chip:['#1a1418','#ff8a2a','#ffd84d'],acc:'#ffb347',vein:'#ff9a3d',emb:'#ffd84d'}
];
const ZB=[
 {top:'#1c0a24',bot:'#0a0410',neb:['#ff6a1f','#c2187a','#ffb347'],pl:['#ffb07a','#8a3a2a'],px:.86,py:.2,ring:false},
 {top:'#24103a',bot:'#0c0616',neb:['#16c8e6','#2a5aff','#ff5fb0'],pl:['#e6f8ff','#3a6aa0'],px:.14,py:.18,ring:true},
 {top:'#2a0a2a',bot:'#0e040f',neb:['#ff2a9a','#9a2aff','#ffd23d'],pl:['#ffb0dc','#8a2a5a'],px:.85,py:.16,ring:false},
 {top:'#2a0b06',bot:'#0c0302',neb:['#ff3d1f','#c2002a','#ff9a00'],pl:['#ff9a4a','#6a1a0a'],px:.13,py:.22,ring:false},
 {top:'#2a1606',bot:'#0c0602',neb:['#ffb21f','#ff5a1f','#ff3d8a'],pl:['#ffe6a0','#9a5a10'],px:.86,py:.19,ring:true},
 {top:'#1e160a',bot:'#080602',neb:['#5aef1f','#00a86a','#ffd23d'],pl:['#e6ff8a','#3a6a12'],px:.84,py:.2,ring:false},
 {top:'#200828',bot:'#0a020e',neb:['#8a2aff','#ff1fc8','#1fd8ff'],pl:['#e0a0ff','#4a1460'],px:.15,py:.2,ring:true},
 {top:'#26102e',bot:'#0c0510',neb:['#ff4fc8','#2ac8ff','#ffe25f'],pl:['#ffffff','#c26ad6'],px:.86,py:.18,ring:true},
 {top:'#22042a',bot:'#0a000c',neb:['#ff1fc8','#2a6aff','#00f0c0'],pl:['#ff6fe0','#4a0a4a'],px:.14,py:.2,ring:true},
 {top:'#3a1440',bot:'#140618',neb:['#ff5fb8','#2af0c8','#fff05f'],pl:['#ffd0ea','#c26a9a'],px:.85,py:.18,ring:false},
 {top:'#1e0e30',bot:'#0a0412',neb:['#3d5aff','#9a2aff','#ffd23d'],pl:['#e0c8ff','#5a2a7a'],px:.15,py:.2,ring:false},
 {top:'#1a0806',bot:'#000000',neb:['#ff7a1f','#ff2a1f','#ffd23d'],pl:['#1a1010','#ff8a2a'],px:.84,py:.22,ring:true}
];
const BOSS=['Gravel King','Frost Maw','Prism Brute','Magma Titan','Midas Rock','Sludge Lord','Void Wyrm','Prism Emperor','Glitch Overlord','Sugar Golem','Thunder Colossus','The Singularity'];
const GEMS=[['#5ff2d6','#c8fff4','#16947f'],['#ff5fa2','#ffd0e4','#a3174f'],['#ffd84d','#fff4b8','#a3780a'],['#8fb8ff','#ffede0','#3157b8']];
const K='stroke="#2c0e1e" stroke-width="1.5" stroke-linejoin="round"';
const ICONS={
 pick:`<path d="M9 27 21 12" stroke="#2c0e1e" stroke-width="5.5" stroke-linecap="round"/><path d="M9 27 21 12" stroke="#a8682e" stroke-width="3" stroke-linecap="round"/><path d="M10 25.5 19 14" stroke="#e0a86a" stroke-width="1" stroke-linecap="round"/><path d="M6 12c7-7 16-7 22 0-6-3-12-2.5-16 2Z" fill="#e4cfd7" ${K}/><path d="M10 10c4-3 9-3.5 14-1" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>`,
 crit:`<path d="M16 3 19.5 12.5 29 16 19.5 19.5 16 29 12.5 19.5 3 16 12.5 12.5Z" fill="#ffd84d" ${K}/><path d="M16 3 19.5 12.5 16 16 12.5 12.5Z" fill="#fff6c0"/><path d="M16 16 19.5 19.5 16 29 12.5 19.5Z" fill="#e0a20f"/>`,
 critp:`<path d="M16 2 18.5 10 26 6 21.5 13 30 16 21.5 19 26 26 18.5 22 16 30 13.5 22 6 26 10.5 19 2 16 10.5 13 6 6 13.5 10Z" fill="#ff7a3a" ${K}/><circle cx="16" cy="16" r="5.5" fill="#ffe27a" ${K}/><circle cx="14.3" cy="14.3" r="1.8" fill="#fff"/>`,
 drone:`<path d="M7 16 1 13 2.5 16 1 19Z" fill="#ffb43d"/><path d="M29 16 17 11 8 4 11 13 6 16Z" fill="#fff2e8"/><path d="M29 16 17 21 8 28 11 19 6 16Z" fill="#c46f8e"/><path d="M29 16 17 11 8 4 11 13 6 16 11 19 8 28 17 21Z" fill="none" ${K}/><ellipse cx="20" cy="16" rx="4" ry="2.4" fill="#5ff2d6" stroke="#2c0e1e" stroke-width="1"/><circle cx="21" cy="15.3" r=".9" fill="#fff"/>`,
 dpow:`<path d="M18 2 6 18h8l-3 12 15-17h-9Z" fill="#fff36b" ${K}/><path d="M17 5 9 16h5" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M20 15h4L13 27" stroke="#e0b020" stroke-width="1.4" fill="none"/>`,
 bomb:`<circle cx="14" cy="19" r="10" fill="#472839" ${K}/><circle cx="10.5" cy="15.5" r="3" fill="#7880a6"/><circle cx="9.5" cy="14.5" r="1.2" fill="#fff"/><path d="M18.5 9.5 21.5 6.5 24 9 21 12Z" fill="#7880a6" ${K}/><path d="M23 7c1-3 3-3 4.5-4" stroke="#c98a4a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M28 .5 29 3 31.5 3.5 29 4.5 28 7 27 4.5 24.5 3.5 27 3Z" fill="#ffd84d"/>`,
 greed:`<path d="M8 12 13 16 8 26 3 16Z" fill="#ff5fa2" ${K}/><path d="M24 12 29 16 24 26 19 16Z" fill="#8fb8ff" ${K}/><path d="M16 4 23.5 10.5 16 28 8.5 10.5Z" fill="#2fc9ad" ${K}/><path d="M16 4 19.5 10.5 16 28 12.5 10.5Z" fill="#c8fff4"/><path d="M8.5 10.5h15" stroke="#2c0e1e" stroke-width="1.2"/>`,
 fren:`<path d="M16 2c2 6 10 9 10 18a10 10 0 0 1-20 0c0-5 3-8 5-10 0 3 1.5 5 3.5 5 0-5-1.5-9 1.5-13Z" fill="#ff4f6a" ${K}/><path d="M16 12c1 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-4.5 3-5.5 0 2 1 3 2 3 0-3-.5-5 1-7.5Z" fill="#ffb43d"/><path d="M16 20c.5 2 3 2.5 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-5Z" fill="#fff3a0"/>`,
 lucky:`<path d="M16 3 26 11 16 29 6 11Z" fill="#7dff3a" ${K}/><path d="M16 3 20 11 16 29 12 11Z" fill="#d8ff9a"/><path d="M6 11h20" stroke="#2c0e1e" stroke-width="1.3"/><path d="M25 2l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" fill="#fff36b"/>`,
 chain:`<path d="M4 4 12 13 9 15 18 24 15 25 28 30 21 20 24 19 15 10 18 9Z" fill="#bff4ff" ${K}/><path d="M8 7 13 12" stroke="#fff" stroke-width="1.3"/>`,
 combo:`<path d="M3 23a13 13 0 0 1 26 0Z" fill="#3d172b" ${K}/><path d="M6.5 22a9.5 9.5 0 0 1 12.2-9.1" stroke="#ffd84d" stroke-width="3.2" fill="none"/><path d="M18.7 12.9a9.5 9.5 0 0 1 6.8 9.1" stroke="#ff4f6a" stroke-width="3.2" fill="none"/><path d="M16 22 24.5 14" stroke="#2c0e1e" stroke-width="4" stroke-linecap="round"/><path d="M16 22 24.5 14" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="22" r="2.8" fill="#ff9a3d" ${K}/><path d="M9 29h14" stroke="#ff9a3d" stroke-width="2.4" stroke-linecap="round"/>`,
 shock:`<path d="M16 2.5a13.5 13.5 0 0 1 13.2 10.6M29.2 19.5A13.5 13.5 0 0 1 19 29.2M12.5 29A13.5 13.5 0 0 1 2.6 18M3 12A13.5 13.5 0 0 1 11 3.4" stroke="#b48bff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M16 7.5a8.5 8.5 0 0 1 8.4 7M23.6 20.5A8.5 8.5 0 0 1 9.6 21.6M8 13a8.5 8.5 0 0 1 4.4-4.7" stroke="#e2ccff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12.5 13.5 16 11l4 2 .5 4-3 3-4-.5-1.5-3Z" fill="#a08676" ${K}/><path d="M16 11l4 2-3.5 1.5Z" fill="#fff0dc"/>`,
 orbit:`<path d="M19.5 13 6.5 27.5 10 29 22 14.5Z" fill="#ff4f6a" opacity=".45"/><path d="M20.5 13.5 8 28" stroke="#ffe0e6" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="27.5" r="3.6" fill="#fff3b0" ${K}/><rect x="10" y="5.5" width="7" height="6" fill="#3a6fd8" ${K}/><rect x="25" y="5.5" width="6" height="6" fill="#3a6fd8" ${K}/><path d="M13.5 5.5v6M28 5.5v6M10 8.5h7M25 8.5h6" stroke="#9cc8ff" stroke-width=".9"/><rect x="17" y="3" width="8" height="11" rx="2" fill="#fff2e8" ${K}/><path d="M18.5 12h5" stroke="#6f7889" stroke-width="1.2"/><circle cx="21" cy="7.5" r="2" fill="#ff4f6a" ${K}/>`,
 hole:`<ellipse cx="16" cy="17" rx="14.5" ry="5.6" fill="#ff8a3d" ${K}/><ellipse cx="16" cy="17" rx="10.5" ry="3.4" fill="#ffd84d"/><circle cx="16" cy="15" r="7.6" fill="#05060c" stroke="#c9a8ff" stroke-width="2.2"/><path d="M4 16.5c3 4 21 4 24 0" stroke="#ffd84d" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M4 16.5c3 4 21 4 24 0" stroke="#2c0e1e" stroke-width="1" fill="none" opacity=".5"/><path d="M11.5 11a6 6 0 0 1 4-2" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>`,
 aim:`<circle cx="16" cy="16" r="11" fill="none" stroke="#2c0e1e" stroke-width="5"/><circle cx="16" cy="16" r="11" fill="none" stroke="#7dff3a" stroke-width="2.6"/><path d="M16 1v8M16 23v8M1 16h8M23 16h8" stroke="#2c0e1e" stroke-width="4.5" stroke-linecap="round"/><path d="M16 1v8M16 23v8M1 16h8M23 16h8" stroke="#7dff3a" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="#ff4f6a" ${K}/>`,
 power:`<path d="M16 2 19.4 9.2 27.3 7.6 23.6 14.6 29.5 20 21.6 21.2 21 29 16 23 11 29 10.4 21.2 2.5 20 8.4 14.6 4.7 7.6 12.6 9.2Z" fill="#ff8a4a" ${K}/><path d="M16 2 19.4 9.2 16 16 12.6 9.2Z" fill="#ffd0a0"/><path d="M16 9.5 21.5 15.5h-3.3V21h-4.4v-5.5h-3.3Z" fill="#fff" ${K}/>`,
 nb:`<circle cx="16" cy="16" r="12" fill="#ff6fe0" opacity=".35"/><path d="M16 2 19.3 12.7 30 16 19.3 19.3 16 30 12.7 19.3 2 16 12.7 12.7Z" fill="#ffd84d" ${K}/><circle cx="16" cy="16" r="4" fill="#fff"/>`,
 yield:`<path d="M5 27V16a11 11 0 0 1 22 0v11h-6.5V16a4.5 4.5 0 0 0-9 0v11Z" fill="#ff4f6a" ${K}/><path d="M5 22h6.5v5H5zM20.5 22H27v5h-6.5z" fill="#fff2e8" ${K}/><path d="M8 12a8 8 0 0 1 6-5" stroke="#ffd0d8" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="16" cy="23" r="3.4" fill="#ffd84d" ${K}/><path d="M16 17.5v1.5M12 20l1 1M20 20l-1 1" stroke="#ffd84d" stroke-width="1.4" stroke-linecap="round"/>`,
 rush:`<path d="M3 10h9M2 16h8M3 22h9" stroke="#ff9af0" stroke-width="2.5" stroke-linecap="round"/><path d="M14 4 29 16 14 28l3-12Z" fill="#ff6fe0" ${K}/>`,
 qc:`<rect x="3" y="9" width="23" height="14" rx="3" fill="#9e145e" ${K}/><rect x="26" y="13" width="3.5" height="6" rx="1" fill="#8fe9ff" ${K}/><rect x="6" y="12" width="14" height="8" rx="1.5" fill="#5ff2d6"/><rect x="6" y="12" width="14" height="3" rx="1.5" fill="#c8fff4"/><path d="M15.5 7 9.5 17h5l-2.5 8 9-11h-5l3-7Z" fill="#fff" ${K}/>`,
 start:`<path d="M5 26 16 4l11 22-11-6Z" fill="#8fb8ff" ${K}/><path d="M16 4v16" stroke="#fff" stroke-width="1.4"/><path d="M11 27c1.5 2 3 3 5 3s3.5-1 5-3" stroke="#ffb43d" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 auto:`<circle cx="16" cy="16" r="11" fill="#472839" ${K}/><path d="M16 5v4M16 23v4M5 16h4M23 16h4M8.2 8.2l2.8 2.8M21 21l2.8 2.8M8.2 23.8 11 21M21 11l2.8-2.8" stroke="#ffd84d" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="16" r="4.5" fill="#ffd84d" ${K}/>`,
 timer:`<circle cx="16" cy="18" r="11" fill="#fff2e8" ${K}/><path d="M16 18V11M16 18l5 3" stroke="#2c0e1e" stroke-width="2.4" stroke-linecap="round"/><rect x="12.5" y="2.5" width="7" height="4" rx="1" fill="#ff4f9a" ${K}/>`,
 luck:`<path d="M16 16c-6-9-14-3-8 3 3 3 8 0 8-3Zm0 0c9-6 3-14-3-8-3 3 0 8 3 8Zm0 0c6 9 14 3 8-3-3-3-8 0-8 3Zm0 0c-9 6-3 14 3 8 3-3 0-8-3-8Z" fill="#7dff3a" ${K}/><circle cx="16" cy="16" r="2.5" fill="#fff36b"/>`,
 cargo:`<path d="M4 12 16 18v12L4 24Z" fill="#c98a4a"/><path d="M28 12 16 18v12l12-6Z" fill="#9c5f2a"/><path d="M4 12 16 6l12 6-12 6Z" fill="#e0a868"/><path d="M8.8 9.6l2.4-1.2 12 6-2.4 1.2Z" fill="#f6dcaa"/><path d="M4 12 16 6l12 6v12l-12 6-12-6Z" fill="none" ${K}/><path d="M4 12l12 6 12-6M16 18v12" stroke="#2c0e1e" stroke-width="1.5" fill="none" stroke-linejoin="round"/>`,
 mega:`<path d="M16 1 19 11 29 8 22 16 29 24 19 21 16 31 13 21 3 24 10 16 3 8 13 11Z" fill="#ff4f9a" ${K}/><path d="M16 8 18 14 16 16 14 14Z" fill="#fff"/><circle cx="16" cy="16" r="3" fill="#ffd84d"/>`,
 autobuy:`<path d="M26.5 11.5A11.5 11.5 0 0 0 6.6 8.8" stroke="#b48bff" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M5.5 20.5a11.5 11.5 0 0 0 19.9 2.7" stroke="#b48bff" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M3.5 4.5 5 11.5l7-2Z" fill="#b48bff" ${K}/><path d="M28.5 27.5 27 20.5l-7 2Z" fill="#b48bff" ${K}/><path d="M16 9.5 21.5 15 16 22.5 10.5 15Z" fill="#5ff2d6" ${K}/><path d="M16 9.5 21.5 15h-11Z" fill="#c8fff4"/>`,
 perk2:`<path d="M16 2 19.5 11 29 12.3 21.8 18.6 23.9 28 16 23.2 8.1 28 10.2 18.6 3 12.3 12.5 11Z" fill="#8fb8ff" ${K}/><path d="M16 2 19.5 11 16 15 12.5 11Z" fill="#ffebdc"/><path d="M13.2 13.5v8M18.8 13.5v8" stroke="#2c0e1e" stroke-width="3.4" stroke-linecap="round"/><path d="M13.2 13.5v8M18.8 13.5v8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
 golden:`<path d="M4 25 5.5 9.5l6.5 6 4-9 4 9 6.5-6L28 25Z" fill="#ffd84d" ${K}/><path d="M12 15.5l4-9 4 9-4 3Z" fill="#fff3b0"/><rect x="3.5" y="24" width="25" height="4.5" rx="1.2" fill="#e0a20f" ${K}/><circle cx="16" cy="20.5" r="2.6" fill="#ff4f6a" ${K}/><circle cx="9" cy="21" r="1.6" fill="#5ff2d6" ${K}/><circle cx="23" cy="21" r="1.6" fill="#5ff2d6" ${K}/><circle cx="5.5" cy="9.5" r="1.8" fill="#fff3b0" ${K}/><circle cx="26.5" cy="9.5" r="1.8" fill="#fff3b0" ${K}/>`,
 surge:`<path d="M14 3.5 16.6 11.2 24.2 7.6 20.4 14.8 27.5 17.5 20.4 20.2 24.2 27.4 16.6 23.8 14 31.5 11.4 23.8 3.8 27.4 7.6 20.2.5 17.5 7.6 14.8 3.8 7.6 11.4 11.2Z" fill="#ffc93d" ${K}/><circle cx="14" cy="17.5" r="4.2" fill="#fff6c0" ${K}/><circle cx="24" cy="8.5" r="7" fill="#ff4f9a" ${K}/><text x="24" y="11.4" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="8" fill="#fff">2×</text>`,
 overclock:`<path d="M14 2h4l.8 3.6 3 1.2 3.1-2 2.8 2.8-2 3.1 1.2 3L30 14v4l-3.6.8-1.2 3 2 3.1-2.8 2.8-3.1-2-3 1.2L18 30h-4l-.8-3.6-3-1.2-3.1 2-2.8-2.8 2-3.1-1.2-3L2 18v-4l3.6-.8 1.2-3-2-3.1 2.8-2.8 3.1 2 3-1.2Z" fill="#ff8a4a" ${K}/><circle cx="16" cy="16" r="7.5" fill="#3d172b" ${K}/><path d="M16 10.5 20.5 16h-2.7v5h-3.6v-5h-2.7Z" fill="#ffd84d" ${K}/>`,
 rock:`<path d="M7 9 15 4l9 3 5 8-3 9-9 4-9-3-4-8Z" fill="#a08676" ${K}/><path d="M15 4l9 3-7 5Z" fill="#fff0dc"/><path d="M7 9l8-5 2 8Z" fill="#c9b19f"/><path d="M17 12l12 3-3 9Z" fill="#6f5a6a"/><path d="M17 12l-14 2 5 13Z" fill="#8a7466"/><path d="M17 12l9 12-9 4Z" fill="#544456"/><path d="M15 4l2 8M7 9l10 3M24 7l-7 5" stroke="#2c0e1e" stroke-width=".9" opacity=".5"/>`,
 goldrock:`<path d="M7 9 15 4l9 3 5 8-3 9-9 4-9-3-4-8Z" fill="#e0a20f" ${K}/><path d="M15 4l9 3-7 5Z" fill="#fff3b0"/><path d="M7 9l8-5 2 8Z" fill="#ffd84d"/><path d="M17 12l12 3-3 9Z" fill="#b07a12"/><path d="M17 12l-14 2 5 13Z" fill="#c98a12"/><path d="M17 12l9 12-9 4Z" fill="#8a5a0a"/><path d="M24.5 5.5 26 2.5l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5Z" fill="#fff"/>`,
 flag:`<ellipse cx="16" cy="25" rx="13" ry="5" fill="#7a6a8a" ${K}/><ellipse cx="13" cy="24" rx="5" ry="1.6" fill="#a99ab8"/><path d="M11 24V3" stroke="#2c0e1e" stroke-width="3.4" stroke-linecap="round"/><path d="M11 24V3" stroke="#fff2e8" stroke-width="1.6" stroke-linecap="round"/><path d="M12 4h14l-3.5 4.5L26 13H12Z" fill="#ff4f6a" ${K}/><path d="M16.5 6.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3Z" fill="#fff3b0"/>`,
 skull:`<path d="M5 16 7 7l9-4 9 4 2 9-2 9-9 4-9-4Z" fill="#8a7466" ${K}/><path d="M7 7l9-4 9 4-9 3Z" fill="#c9b19f"/><path d="M8.5 13l6 2.5M23.5 13l-6 2.5" stroke="#2c0e1e" stroke-width="2.4" stroke-linecap="round"/><circle cx="11.5" cy="17" r="2.6" fill="#fff" ${K}/><circle cx="20.5" cy="17" r="2.6" fill="#fff" ${K}/><circle cx="12" cy="17.4" r="1.2" fill="#ff2a3a"/><circle cx="20" cy="17.4" r="1.2" fill="#ff2a3a"/><path d="M10.5 23.5h11l-1.5 2.5h-8Z" fill="#3a0d14" ${K}/><path d="M12.5 23.5l1 1.5 1-1.5 1 1.5 1-1.5 1 1.5 1-1.5" stroke="#fff" stroke-width="1" fill="none"/>`,
 comet:`<path d="M30 2 6.5 17.5 12 23Z" fill="#ffb43d" opacity=".35"/><path d="M30 2 8.5 18.5 11 21Z" fill="#ffd84d" opacity=".7"/><path d="M30 2 9.8 19.6" stroke="#fff6c0" stroke-width="1.6" stroke-linecap="round"/><path d="M9 14.5l2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1L1.5 20l5.2-.8Z" fill="#ffd84d" ${K}/><path d="M9 14.5l2.3 4.7L9 21.5l-2.3-2.3Z" fill="#fff6c0"/>`,
 shield:`<path d="M16 2 28 6.5v8c0 7-5 12.5-12 15.5C9 27 4 21.5 4 14.5v-8Z" fill="#3a6fd8" ${K}/><path d="M16 2v28C9 27 4 21.5 4 14.5v-8Z" fill="#5a8fff"/><path d="M16 6 24.5 9v5.5c0 5-3.5 9-8.5 11.5Z" fill="#9cc8ff" opacity=".35"/><path d="M22 8 13 17" stroke="#ff6a1f" stroke-width="4" stroke-linecap="round" opacity=".6"/><circle cx="12" cy="18" r="3.6" fill="#ff8a2a" ${K}/><path d="M7.5 21.5l2-1.5M13 23l-.5-2.5M8.5 15.5l2 1" stroke="#fff3b0" stroke-width="1.4" stroke-linecap="round"/>`,
 quest:`<rect x="5" y="4" width="22" height="26" rx="3" fill="#fff2e8" ${K}/><rect x="11" y="2" width="10" height="5" rx="1.5" fill="#8fb8ff" ${K}/><path d="M9 13l2 2 3.5-4M9 20.5l2 2 3.5-4" stroke="#1fa18b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 13h6M17 20.5h6M9 27h14" stroke="#6f7889" stroke-width="2" stroke-linecap="round"/>`,
 ufo:`<path d="M12 23 8.5 31h15L20 23Z" fill="#c8ff9a" opacity=".45"/><path d="M10 17c0-6 12-6 12 0Z" fill="#9cf0ff" ${K}/><path d="M12.5 13.5a4 4 0 0 1 3.5-2" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="16" cy="18.5" rx="14" ry="5" fill="#bf9aa8" ${K}/><ellipse cx="16" cy="17.3" rx="10" ry="2.2" fill="#e6c8d3"/><circle cx="7.5" cy="19.5" r="1.4" fill="#7dff3a" ${K}/><circle cx="16" cy="21" r="1.4" fill="#ffd84d" ${K}/><circle cx="24.5" cy="19.5" r="1.4" fill="#ff4f9a" ${K}/>`,
 meteor:`<path d="M30.5 1.5 9 14.5 17.5 23Z" fill="#ff6a1f" opacity=".35"/><path d="M30.5 1.5 11 16 16 21Z" fill="#ffb43d" opacity=".75"/><path d="M30.5 1.5 13 17.8" stroke="#fff3b0" stroke-width="1.8" stroke-linecap="round"/><path d="M4 21l4-7.5 7.5-1 5 5-1 7.5-6.5 4-7-2Z" fill="#8a5a4a" ${K}/><path d="M8 13.5l7.5-1-4 6.5Z" fill="#ffb43d"/><path d="M4 21l7.5-2 2 8.5-7-2Z" fill="#5a3a3a"/>`,
 chest:`<path d="M4 14h24v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" fill="#a8682e" ${K}/><path d="M4 14c0-6 5-9 12-9s12 3 12 9Z" fill="#c98a4a" ${K}/><rect x="7.8" y="8.2" width="2.4" height="20.6" rx=".6" fill="#ffd84d" stroke="#2c0e1e" stroke-width=".9"/><rect x="21.8" y="8.2" width="2.4" height="20.6" rx=".6" fill="#ffd84d" stroke="#2c0e1e" stroke-width=".9"/><path d="M4 14h24v3H4z" fill="#ffd84d" ${K}/><rect x="13" y="13" width="6" height="7" rx="1.2" fill="#ffd84d" ${K}/><circle cx="16" cy="16.5" r="1.2" fill="#2c0e1e"/><path d="M10.9 9.4c1.5-.9 3.2-1.4 5.1-1.4s3.6.5 5.1 1.4v1.5c-1.5-.8-3.2-1.2-5.1-1.2s-3.6.4-5.1 1.2Z" fill="#e8b47a"/><path d="M5.6 19.5h1.6v6.6H5.6z" fill="#c98a4a"/>`,
 storm:`<path d="M8 19a6 6 0 0 1 .5-12A8 8 0 0 1 24 8.5 5.5 5.5 0 0 1 24 19Z" fill="#6f7fae" ${K}/><path d="M9 8.5a6 6 0 0 1 4.5-3.5" stroke="#e6c8d3" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M17.5 16 12 24h4.5L14 31l9-10h-5l3-5Z" fill="#ffd84d" ${K}/>`
};ICONS.ptap=ICONS.auto;
ICONS.pass=`<path d="M4 9.5a2.5 2.5 0 0 1 2.5-2.5h19A2.5 2.5 0 0 1 28 9.5v3.2a3.3 3.3 0 0 0 0 6.6v3.2a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 4 22.5v-3.2a3.3 3.3 0 0 0 0-6.6Z" fill="#5a2a8a" ${K}/><path d="M16 9.6l1.9 4.1 4.5.5-3.4 3 1 4.4L16 19.3l-4 2.3 1-4.4-3.4-3 4.5-.5Z" fill="#ffb84d" ${K}/><path d="M7 10h5" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>`;
ICONS.vault=`<rect x="4" y="5" width="24" height="22" rx="3.5" fill="#c89aab" ${K}/><rect x="7" y="8" width="18" height="16" rx="2.2" fill="#545d8c" ${K}/><circle cx="16" cy="16" r="5.4" fill="#ffd84d" ${K}/><path d="M16 11.4v9.2M11.4 16h9.2M12.8 12.8l6.4 6.4M19.2 12.8l-6.4 6.4" stroke="#2c0e1e" stroke-width="1.3" stroke-linecap="round"/><circle cx="16" cy="16" r="1.9" fill="#fff" ${K}/><path d="M8 27v2.6M24 27v2.6" stroke="#2c0e1e" stroke-width="2.6" stroke-linecap="round"/><path d="M8.5 9.5h6" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55"/><path d="M25 12v8" stroke="#4d273b" stroke-width="2.2" stroke-linecap="round"/>`;
ICONS.fleet=`<g transform="translate(13 -1) scale(.6)">${ICONS.drone}</g><g transform="translate(2 7) scale(.6)">${ICONS.drone}</g><g transform="translate(13 15) scale(.6)">${ICONS.drone}</g>`;
/* relic + explore icons (32px, same style: dark outline, 2-3 tone fill, white highlight) */
{const k=`stroke="#2c0e1e" stroke-width="1.5" stroke-linejoin="round"`,k1=`stroke="#2c0e1e" stroke-width="1" stroke-linejoin="round"`;
Object.assign(ICONS,{
 pebble:`<path d="M4 20c0-8 6-13 13-13 7 0 11 5 11 11s-5 10-12 10C9 28 4 25 4 20Z" fill="#d9b48c" ${k}/><path d="M6.5 23.5c3 2.6 6.5 3.4 10 3.4 5 0 8.8-2 10.3-5.6-3 1.9-6.8 2.8-10.8 2.8-3.6 0-6.6-.3-9.5-.6Z" fill="#a8764e"/><path d="M9 13c2-2.5 5-3.5 8-3.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M18 20l2.6 4.2" stroke="#2c0e1e" stroke-width="1.6" stroke-linecap="round"/><g ${k1}><circle cx="15.2" cy="16.2" r="2.5" fill="#5be36a"/><circle cx="18.8" cy="16.2" r="2.5" fill="#5be36a"/><circle cx="15.2" cy="19.8" r="2.5" fill="#5be36a"/><circle cx="18.8" cy="19.8" r="2.5" fill="#5be36a"/></g><circle cx="17" cy="18" r="1.1" fill="#f0ffb0"/>`,
 lamp:`<circle cx="16" cy="18.5" r="11" fill="#ffb43d" opacity=".28"/><path d="M11 8.5a5 5 0 0 1 10 0" stroke="#2c0e1e" stroke-width="3.2" fill="none"/><path d="M11 8.5a5 5 0 0 1 10 0" stroke="#e0a86a" stroke-width="1.4" fill="none"/><path d="M8.5 9h15l-2.2 3.4H10.7Z" fill="#c2482a" ${k}/><rect x="11" y="12.4" width="10" height="11.6" rx="2" fill="#fff0b8" ${k}/><path d="M16 14.2c2 3 3 4.6 3 6.6a3 3 0 0 1-6 0c0-2 1-3.6 3-6.6Z" fill="#ff7a1f"/><path d="M16 17.6c1 1.5 1.5 2.3 1.5 3.2a1.5 1.5 0 0 1-3 0c0-.9.5-1.7 1.5-3.2Z" fill="#fff6c0"/><path d="M12.6 14.2v8" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".7"/><path d="M8.5 24h15l-1.2 4.2H9.7Z" fill="#c2482a" ${k}/>`,
 chart:`<path d="M6 7.5h20v17H6Z" fill="#ffe6b0" ${k}/><path d="M9.5 21 14 14.5l4 3.4 4.5-6.4" stroke="#e0245e" stroke-width="1.5" stroke-dasharray="2.2 1.6" fill="none" stroke-linecap="round"/><circle cx="9.5" cy="21" r="1.7" fill="#ff4f6a" ${k1}/><circle cx="14" cy="14.5" r="1.4" fill="#ff8a2a" ${k1}/><circle cx="18" cy="17.9" r="1.4" fill="#ff8a2a" ${k1}/><path d="M22.5 8.3l1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3Z" fill="#ffd84d" ${k1}/><rect x="3" y="5.5" width="5" height="21" rx="2.5" fill="#d97a2a" ${k}/><rect x="24" y="5.5" width="5" height="21" rx="2.5" fill="#d97a2a" ${k}/><path d="M4.8 8v16" stroke="#ffd0a0" stroke-width="1.2" stroke-linecap="round"/>`,
 crown:`<path d="M5 24 3.8 11l6.2 5 3-9.2 3 7.2 3-7.2 3 9.2 6.2-5L27 24Z" fill="#c99a70" ${k}/><path d="M13 6.8 16 14l-3 3.2Z" fill="#f0d0b0"/><path d="M3.8 11 10 16l-2 4Z" fill="#e6c4a0"/><path d="M19 6.8 22 16l-3-1Z" fill="#9a6a48"/><path d="M5 24h22v4.2H5Z" fill="#8a5a3a" ${k}/><circle cx="16" cy="20.4" r="2.6" fill="#ff2a5a" ${k1}/><circle cx="9.6" cy="21" r="1.8" fill="#ffd84d" ${k1}/><circle cx="22.4" cy="21" r="1.8" fill="#ffd84d" ${k1}/><circle cx="3.8" cy="11" r="1.7" fill="#ffd84d" ${k1}/><circle cx="13" cy="6.8" r="1.6" fill="#ffd84d" ${k1}/><circle cx="19" cy="6.8" r="1.6" fill="#ffd84d" ${k1}/><circle cx="28.2" cy="11" r="1.7" fill="#ffd84d" ${k1}/><circle cx="15.3" cy="19.6" r=".8" fill="#fff"/>`,
 fang:`<circle cx="9.5" cy="5" r="2.4" fill="none" stroke="#2c0e1e" stroke-width="3.2"/><circle cx="9.5" cy="5" r="2.4" fill="none" stroke="#ffd84d" stroke-width="1.5"/><path d="M9 6.5c7 .8 12.6 5 13.6 12.3.8 5.7-2 10-6.2 11.7.8-4.7-.2-8.4-2.2-11.5-2.4-3.6-5-6.4-5.2-12.5Z" fill="#a8eaff" ${k}/><path d="M16.4 30.5c.8-4.7-.2-8.4-2.2-11.5-1.7-2.6-3.6-4.7-4.6-8.2 4.4 2.6 7.6 7.4 8.4 12.4.4 2.7 0 5.2-1.6 7.3Z" fill="#3aa8ff"/><path d="M11.5 8.4c4 1.3 7.6 4.6 9.2 9.4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M25 5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="#fff"/>`,
 globe:`<circle cx="16" cy="14.5" r="11" fill="#c8f2ff" ${k}/><path d="M7.5 20.5c2-1.6 5-2.4 8.5-2.4s6.5.8 8.5 2.4A11 11 0 0 1 16 25.5a11 11 0 0 1-8.5-5Z" fill="#ffffff"/><path d="M12 21.5l2.6-4 3.6.4 2.6 3.6Z" fill="#c99a70" ${k1}/><g fill="#fff"><circle cx="11" cy="10" r="1.1"/><circle cx="20" cy="8.5" r=".9"/><circle cx="22" cy="14" r="1.1"/><circle cx="14" cy="14.5" r=".8"/><circle cx="17.5" cy="12" r=".7"/></g><path d="M9 9.5a8 8 0 0 1 5-4.2" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M6.5 24h19l-2 5.5h-15Z" fill="#e0245e" ${k}/><path d="M9 26.2h14" stroke="#ffd84d" stroke-width="1.6" stroke-linecap="round"/>`,
 heart:`<path d="M16 28 4.5 15.5C1 11.5 3.5 5 9 5c3 0 5.5 2 7 4 1.5-2 4-4 7-4 5.5 0 8 6.5 4.5 10.5Z" fill="#7fe3ff"/><path d="M16 9l-5 6 5 13 5-13Z" fill="#d6f8ff"/><path d="M4.5 15.5 11 15l5 13Z" fill="#2a8fe6"/><path d="M27.5 15.5 21 15l-5 13Z" fill="#f05990"/><path d="M9 5l2 10-6.5.5Z" fill="#b0efff"/><circle cx="16" cy="14.6" r="2.8" fill="#ff4fb0" ${k1}/><circle cx="15.2" cy="13.8" r=".9" fill="#fff"/><path d="M16 28 4.5 15.5C1 11.5 3.5 5 9 5c3 0 5.5 2 7 4 1.5-2 4-4 7-4 5.5 0 8 6.5 4.5 10.5Z" fill="none" ${k}/><path d="M6.2 9.5A4 4 0 0 1 9.5 7" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
 hourglass:`<path d="M9 7h14c0 5.2-5 7-5 9s5 3.8 5 9H9c0-5.2 5-7 5-9s-5-3.8-5-9Z" fill="#e6faff" ${k}/><path d="M10.6 9h10.8c-1 3-4 4.4-5.4 6-1.4-1.6-4.4-3-5.4-6Z" fill="#7fe3ff"/><path d="M16 15.2v6" stroke="#3aa8ff" stroke-width="1.3"/><path d="M10 25c1-3.2 3.6-4.2 6-4.6 2.4.4 5 1.4 6 4.6Z" fill="#3aa8ff"/><path d="M11 8.5c.4 2 1.6 3.4 3 4.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/><rect x="6" y="3" width="20" height="4.2" rx="1.5" fill="#c2482a" ${k}/><rect x="6" y="24.8" width="20" height="4.2" rx="1.5" fill="#c2482a" ${k}/><path d="M9 4.8h9" stroke="#ffb08a" stroke-width="1.2" stroke-linecap="round"/><path d="M27 12l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z" fill="#fff"/>`,
 coal:`<circle cx="16" cy="18" r="13" fill="#ff6a1f" opacity=".22"/><path d="M5 19l3-8 8-4 8 3 4 8-3 8-9 2.5-8-3Z" fill="#3a2424" ${k}/><path d="M8 11l8-4 1.2 8Z" fill="#5e3a36"/><path d="M24 10l4 8-6-2Z" fill="#4a2e2c"/><path d="M10 16.5l5 3 4-5.2 5 2.2M15 19.5l-1 6M19 14.3l.8-4.2" stroke="#ff7a1f" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M10 16.5l5 3 4-5.2 5 2.2M15 19.5l-1 6M19 14.3l.8-4.2" stroke="#ffe27a" stroke-width=".9" stroke-linecap="round" fill="none"/><circle cx="23" cy="4.5" r="1.3" fill="#ffb43d"/><circle cx="27" cy="7" r=".9" fill="#ff7a1f"/><circle cx="12" cy="4" r="1" fill="#ffb43d"/>`,
 hammer:`<path d="M7.5 28.5 18.5 15.5" stroke="#2c0e1e" stroke-width="5.8" stroke-linecap="round"/><path d="M7.5 28.5 18.5 15.5" stroke="#b0682e" stroke-width="3" stroke-linecap="round"/><path d="M8.6 26.6 16.8 17" stroke="#f0b87a" stroke-width="1" stroke-linecap="round"/><g transform="rotate(-40 20 11)"><rect x="10.5" y="6" width="19" height="10" rx="2" fill="#ccaab6" ${k}/><rect x="10.5" y="6" width="19" height="3.4" rx="1.5" fill="#f4ece6"/><rect x="17.8" y="5" width="4.4" height="12" fill="#ff7a1f" ${k}/><path d="M28 7.5v7" stroke="#ff7a1f" stroke-width="1.6"/></g><path d="M29 22l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="#ffd84d"/><path d="M25 26.5l.7 1.4 1.4.7-1.4.7-.7 1.4-.7-1.4-1.4-.7 1.4-.7Z" fill="#ff8a2a"/>`,
 cell:`<path d="M16 2.5 27.5 9.2v13.6L16 29.5 4.5 22.8V9.2Z" fill="#6a1a5a" ${k}/><path d="M16 2.5 27.5 9.2 16 16Z" fill="#8a2a78"/><path d="M16 7.6 23 11.7v8.6L16 24.4 9 20.3v-8.6Z" fill="#ff7a1f" ${k}/><circle cx="16" cy="16" r="4.4" fill="#ffd84d"/><circle cx="16" cy="16" r="2.4" fill="#fff8d0"/><g fill="#ffd84d" ${k1}><circle cx="16" cy="5" r="1"/><circle cx="25.4" cy="10.5" r="1"/><circle cx="25.4" cy="21.5" r="1"/><circle cx="16" cy="27" r="1"/><circle cx="6.6" cy="21.5" r="1"/><circle cx="6.6" cy="10.5" r="1"/></g>`,
 feather:`<path d="M25 2.5C15 5.6 8.8 13.6 7.4 25l2.2 1.2C15 22 23.4 15.6 25 2.5Z" fill="#ff4a1f" ${k}/><path d="M25 2.5C18 7.8 12.6 15 9.6 24.2 14 20.4 21.6 14.2 25 2.5Z" fill="#ffb43d"/><path d="M24 4.6C20 9 16.6 13.6 14 19" stroke="#fff3a0" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M25 2.5 6 29.5" stroke="#2c0e1e" stroke-width="2.2" stroke-linecap="round"/><path d="M24 4 7 28" stroke="#fff3c0" stroke-width=".9" stroke-linecap="round"/><path d="M12.6 18.6l-3.4-.8M15.6 14.6l-3.2-1.2M18.6 10.6l-2.8-1.6" stroke="#2c0e1e" stroke-width="1.2" stroke-linecap="round"/><path d="M27.5 9c1.2 1.8 1.4 3.4.4 5-1-1.3-1.6-2.8-.4-5Z" fill="#ff7a1f"/><path d="M22 20.5c1 1.4 1.1 2.6.3 3.8-.8-1-1.2-2.1-.3-3.8Z" fill="#ffb43d"/>`,
 lens:`<path d="M21.5 21.5 28.5 28.5" stroke="#2c0e1e" stroke-width="4.8" stroke-linecap="round"/><path d="M21.5 21.5 28.5 28.5" stroke="#ffd84d" stroke-width="2.2" stroke-linecap="round"/><circle cx="14" cy="14" r="10.5" fill="#3a0f5a" stroke="#2c0e1e" stroke-width="5"/><circle cx="14" cy="14" r="10.5" fill="none" stroke="#ffc23d" stroke-width="2.6"/><path d="M14 7.4a6.6 6.6 0 1 1-6.2 8.8c1.1 2.6 3.8 3.6 5.8 2.7 2-.9 2.4-3.6.6-4.5-1.8-.9-3.3.8-2 1.9" stroke="#ff6fe0" stroke-width="1.9" fill="none" stroke-linecap="round"/><circle cx="14" cy="14" r="1.2" fill="#fff"/><path d="M7.4 10.2a7.6 7.6 0 0 1 3.8-3.6" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/>`,
 compass:`<circle cx="16" cy="4.6" r="2.4" fill="none" stroke="#2c0e1e" stroke-width="3.2"/><circle cx="16" cy="4.6" r="2.4" fill="none" stroke="#ffd84d" stroke-width="1.5"/><circle cx="16" cy="18" r="12" fill="#e0a20f" ${k}/><circle cx="16" cy="18" r="9" fill="#24103a" ${k}/><path d="M16 10.4v1.8M16 23.8v1.8M8.4 18h1.8M21.8 18h1.8" stroke="#ffd84d" stroke-width="1.4" stroke-linecap="round"/><path d="M16 10.6l2.6 7.4L16 25.4l-2.6-7.4Z" fill="#7dff3a" ${k1}/><path d="M16 18h2.6L16 25.4l-2.6-7.4Z" fill="#ff4f9a"/><ellipse cx="16" cy="18" rx="1.8" ry="2.4" fill="#2c0e1e"/><circle cx="15.5" cy="17.2" r=".6" fill="#fff"/><path d="M8.2 13a9.6 9.6 0 0 1 4-3.6" stroke="#fff3b0" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
 coin:`<circle cx="16" cy="16" r="13" fill="#ffd84d" ${k}/><circle cx="16" cy="16" r="9.6" fill="#f0a818" stroke="#b06a0a" stroke-width="1"/><path d="M16 16a1.5 1.5 0 1 1 1.5 1.5 3.5 3.5 0 0 1-5-3.5 5.5 5.5 0 0 1 9.5-2.6 7 7 0 0 1-2.4 10.6" stroke="#8a1aa8" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M7 12a10 10 0 0 1 5-6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M25.5 21.5a10 10 0 0 1-3 3.6" stroke="#b06a0a" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
 seed:`<path d="M3 18.5a13 4.6 0 0 1 26 0" stroke="#2c0e1e" stroke-width="4.2" fill="none"/><path d="M3 18.5a13 4.6 0 0 1 26 0" stroke="#ff6fe0" stroke-width="2.2" fill="none"/><path d="M16 6.5c6 4 8 9 6 14-1.5 4-4 6-6 6s-4.5-2-6-6c-2-5 0-10 6-14Z" fill="#2a0f48" ${k}/><path d="M16 10.5c2.6 3 3.6 6 3 10" stroke="#ffb22d" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M13.5 12a8 8 0 0 0-1.6 5" stroke="#b48bff" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M16 6.5c-.2-2.2.8-3.9 3.2-4.6-.1 2.2-1.2 3.7-3.2 4.6Z" fill="#7dff3a" ${k1}/><path d="M3 18.5a13 4.6 0 0 0 26 0" stroke="#2c0e1e" stroke-width="4.2" fill="none"/><path d="M3 18.5a13 4.6 0 0 0 26 0" stroke="#ffb22d" stroke-width="2.2" fill="none"/><circle cx="16" cy="19" r="1.4" fill="#fff"/>`,
 charm:`<path d="M8.5 2.5c0 5.4 3.2 8.6 7.5 8.6s7.5-3.2 7.5-8.6" stroke="#2c0e1e" stroke-width="3" fill="none"/><path d="M8.5 2.5c0 5.4 3.2 8.6 7.5 8.6s7.5-3.2 7.5-8.6" stroke="#e0a86a" stroke-width="1.4" fill="none"/><circle cx="16" cy="19.5" r="10" fill="#ffc23d" ${k}/><circle cx="16" cy="19.5" r="6.8" fill="#4a1a8a" ${k1}/><path d="M17.6 13.6 12.4 20.4h3.2L14 26l5.8-7.8h-3.2l1-4.6Z" fill="#fff36b" ${k1}/><path d="M8.4 15.4a8.6 8.6 0 0 1 4-4" stroke="#fff6c0" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
 bottle:`<path d="M13.4 6.6h5.2v4.4c4 1.5 7 5 7 9.5 0 5.5-4.2 8.6-9.6 8.6s-9.6-3.1-9.6-8.6c0-4.5 3-8 7-9.5Z" fill="#bfe6ff" ${k}/><path d="M9.6 21.6a3 3 0 0 1 2.1-5.6 4.2 4.2 0 0 1 7.8 0 3 3 0 0 1 1.6 5.6Z" fill="#6a5aa8" ${k1}/><path d="M17 21.2 14.2 25.4h2.2l-1 3.4 3.8-5.2h-2.2l1.2-2.4Z" fill="#ffd84d" ${k1}/><path d="M9 18.5a7.6 7.6 0 0 1 3.6-5.2" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="12.6" y="2.4" width="6.8" height="4.6" rx="1.2" fill="#d97a2a" ${k}/><path d="M14 4.2h3" stroke="#ffd0a0" stroke-width="1" stroke-linecap="round"/>`,
 dice:`<g transform="rotate(-14 10 12)"><rect x="2.5" y="5" width="14" height="14" rx="3.2" fill="#ff3d5a" ${k}/><rect x="3.8" y="6.2" width="11.4" height="4" rx="2" fill="#ff8a9a"/><g fill="#fff"><circle cx="6.6" cy="9.4" r="1.5"/><circle cx="9.5" cy="12" r="1.5"/><circle cx="12.4" cy="14.6" r="1.5"/></g></g><g transform="rotate(10 21 20)"><rect x="14" y="13" width="14.5" height="14.5" rx="3.2" fill="#fff4dc" ${k}/><g fill="#e0245e"><circle cx="18" cy="17" r="1.5"/><circle cx="24.5" cy="17" r="1.5"/><circle cx="18" cy="23.5" r="1.5"/><circle cx="24.5" cy="23.5" r="1.5"/></g></g><path d="M28 3l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="#ffd84d"/>`,
 eye:`<path d="M2 16.5c4-7 9-10.5 14-10.5s10 3.5 14 10.5c-4 7-9 10.5-14 10.5S6 23.5 2 16.5Z" fill="#fff6ea" ${k}/><circle cx="16" cy="16.5" r="7.4" fill="#ff7a1f" ${k}/><circle cx="16" cy="16.5" r="5" fill="#ffc23d"/><path d="M17.2 10.6 12.8 17.4h2.8l-1.6 5.2 4.8-7h-2.8l1.4-5Z" fill="#4a1a8a" ${k1}/><path d="M6 12.5C8.5 9.5 12 7.6 16 7.6" stroke="#ffd0a0" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M7 4.5l2 3M16 2.5v3.6M25 4.5l-2 3" stroke="#2c0e1e" stroke-width="1.8" stroke-linecap="round"/>`,
 vial:`<path d="M13 4.5h6v7l6.2 9.6c2.4 4-.6 8.4-5 8.4H12c-4.4 0-7.4-4.4-5-8.4L13 11.5Z" fill="#ffe8f6" ${k}/><path d="M8.6 19.6h14.8l2 3.2c1.4 2.8-.6 5.4-3.4 5.4H10c-2.8 0-4.8-2.6-3.4-5.4Z" fill="#ff4fb0"/><path d="M11 21.8h4" stroke="#ffb0e0" stroke-width="1.4" stroke-linecap="round"/><path d="M17 23.2l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7Z" fill="#ffd84d"/><circle cx="13" cy="25.5" r=".9" fill="#fff"/><circle cx="21.5" cy="22.5" r=".8" fill="#fff"/><path d="M19 10.6l.6 1.3 1.3.6-1.3.6-.6 1.3-.6-1.3-1.3-.6 1.3-.6Z" fill="#ffd84d"/><path d="M11 15.5c-.6 1.2-1.6 2.8-2 3.6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><rect x="11.6" y="1.8" width="8.8" height="4" rx="1.2" fill="#d97a2a" ${k}/>`,
 whistle:`<path d="M11.5 4.5 4 11" stroke="#ff6fe0" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M11.5 4.5 6.5 9" stroke="#ffd84d" stroke-width="1.6" stroke-linecap="round"/><circle cx="12.2" cy="4" r="2.4" fill="#fff6c0" ${k1}/><path d="M2.5 12.4h14v5.6h-14Z" fill="#ff7a1f" ${k}/><circle cx="20.5" cy="19.5" r="8" fill="#ffc23d" ${k}/><rect x="12.4" y="12.4" width="4.4" height="2.6" fill="#2c0e1e"/><circle cx="20.5" cy="19.5" r="3" fill="#e0245e" ${k1}/><path d="M15.4 14.2a7 7 0 0 1 4.4-2.6" stroke="#fff6c0" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="26.6" cy="12.6" r="2.2" fill="none" stroke="#2c0e1e" stroke-width="3"/><circle cx="26.6" cy="12.6" r="2.2" fill="none" stroke="#e0a86a" stroke-width="1.3"/>`,
 watch:`<path d="M16 1.5v4" stroke="#2c0e1e" stroke-width="3.4" stroke-linecap="round"/><path d="M16 1.5v4" stroke="#ffd84d" stroke-width="1.6" stroke-linecap="round"/><rect x="13.4" y="4.2" width="5.2" height="3.6" rx="1" fill="#e0a20f" ${k}/><circle cx="16" cy="18.5" r="11.5" fill="#ffc23d" ${k}/><circle cx="16" cy="18.5" r="8.6" fill="#3a0f5a" ${k1}/><path d="M16 11v15M8.5 18.5h15" stroke="#ff6fe0" stroke-width="1.3" opacity=".8"/><path d="M10.7 13.2l10.6 10.6M21.3 13.2 10.7 23.8" stroke="#ff9af0" stroke-width=".8" opacity=".6"/><path d="M16 14.6l1.1 2.8 2.8 1.1-2.8 1.1-1.1 2.8-1.1-2.8-2.8-1.1 2.8-1.1Z" fill="#fff"/><path d="M7 14a9.8 9.8 0 0 1 4.6-4.6" stroke="#fff6c0" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
 shard:`<circle cx="16" cy="15" r="13" fill="#ff6fe0" opacity=".25"/><path d="M16 2 23 12 19 30h-6L9 12Z" fill="#ff5fc8"/><path d="M16 2 19 12 16 30 13 12Z" fill="#ffd6f6"/><path d="M19 12h4l-4 18Z" fill="#c2186b"/><path d="M9 12h4l3 18h-3Z" fill="#ff8ad8"/><path d="M16 2 23 12 19 30h-6L9 12Z" fill="none" ${k}/><path d="M9 12h14" stroke="#2c0e1e" stroke-width="1.2"/><path d="M25.5 3.5l1.3 2.9 2.9 1.3-2.9 1.3-1.3 2.9-1.3-2.9-2.9-1.3 2.9-1.3Z" fill="#ffd84d" ${k1}/><path d="M14.2 6.4 12 10" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
 rocket:`<path d="M12.6 21.5h6.8L16 31Z" fill="#ffd84d" ${k}/><path d="M14.4 22h3.2L16 27.5Z" fill="#fff6c0"/><path d="M10.4 15 4.8 21.5v5l6.4-3.6ZM21.6 15l5.6 6.5v5l-6.4-3.6Z" fill="#ff7a1f" ${k}/><path d="M16 1.5c5 3.8 7.2 10 6 20.5H10C8.8 11.5 11 5.3 16 1.5Z" fill="#fff0dc" ${k}/><path d="M16 1.5c2.6 2 4.4 4.5 5.3 7.6H10.7C11.6 6 13.4 3.5 16 1.5Z" fill="#ff3d5a" ${k}/><circle cx="16" cy="13.6" r="3.2" fill="#ffc23d" ${k}/><circle cx="15.1" cy="12.7" r="1" fill="#fff"/><path d="M12 11c0 3.6.2 6.8.6 9.6" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>`,
 relic:`<path d="M10 2.5c0 4 2.4 6.5 6 6.5s6-2.5 6-6.5" stroke="#2c0e1e" stroke-width="3" fill="none"/><path d="M10 2.5c0 4 2.4 6.5 6 6.5s6-2.5 6-6.5" stroke="#e0a86a" stroke-width="1.4" fill="none"/><path d="M16 8 26 13.5v10L16 29 6 23.5v-10Z" fill="#ffc23d" ${k}/><path d="M16 12.4 21.6 15.6v6.2L16 25l-5.6-3.2v-6.2Z" fill="#c2186b" ${k1}/><path d="M16 12.4 21.6 15.6 16 18.6l-5.6-3Z" fill="#ff6fd0"/><path d="M8.4 14.6 14 11.4" stroke="#fff6c0" stroke-width="1.4" stroke-linecap="round"/>`,
 jackpot:`<path d="M6 10l6-6.5h9l7 7.5.8 9.5-6.6 8H11l-6.4-6.6Z" fill="#ffb22d" ${k}/><path d="M6 10l6-6.5 4 4.5-5 4Z" fill="#ffe08a"/><path d="M28.8 20.5l-6.6 8-3-5 4.4-4Z" fill="#d9730a"/><path d="M10.6 11.6l4.2-3.2h4.8l4 4v7.2l-4 4.2h-6l-4-4Z" fill="#9a1a6a" ${k1}/><path d="M12 13l2-1.6 1 3-2 1Z" fill="#ff8ad8"/><path d="M22.6 13l-1.4 3.2 1.8 1Z" fill="#ff6fd0"/><text x="16.6" y="21.6" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="12.5" fill="#fff36b" stroke="#2c0e1e" stroke-width="1.2" paint-order="stroke">7</text><path d="M27 2.5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="#fff"/>`
});}
const SKULL='<svg viewBox="0 0 24 24"><path d="M12 2a9 9 0 0 0-9 9c0 3 1.5 5 3.5 6v3h3v-2h1v2h3v-2h1v2h3v-3c2-1 3.5-3 3.5-6a9 9 0 0 0-9-9Z" fill="#fff" stroke="#05060c" stroke-width="1.2"/><circle cx="8.5" cy="11" r="2.4" fill="#ff2a3a"/><circle cx="15.5" cy="11" r="2.4" fill="#ff2a3a"/></svg>';
const AX=[['#f2eae4','#6f7889'],['#ffe27a','#b07a12'],['#a8fff0','#159c84'],['#ffb8dc','#c2185b'],['#ffffff','#4fb8ff']];
const SUF=['K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];for(let a=0;a<26;a++)for(let b=0;b<26;b++)SUF.push(String.fromCharCode(97+a,97+b));
const sfx=k=>{if(k<SUF.length)return SUF[k];let j=k-SUF.length,len=3,cnt=17576;while(j>=cnt){j-=cnt;len++;cnt*=26}let t='';for(let q=0;q<len;q++){t=String.fromCharCode(97+j%26)+t;j=Math.floor(j/26)}return t};
const dmgB=l=>{const m=Math.pow(10,l);return m<10?'+'+fmt(Math.round((m-1)*100))+'%':'×'+fmtL(l)};
function fmtL(l){if(!isFinite(l))return '∞';if(l<300)return fmt(Math.pow(10,l));let i=Math.floor(l/3),m=Math.pow(10,l-3*i);if(m>=999.5){i++;m/=1000}return m.toFixed(m<10?2:m<100?1:0)+sfx(i-1)}
function fmt(n){if(typeof n!=='number'||Number.isNaN(n))return '?';if(!isFinite(n))return '∞';if(n<0)return '-'+fmt(-n);if(n<1000){if(n<10&&n%1){const r=Math.round(n*10)/10;return r>=10?'10':r.toFixed(1)}return Math.floor(n).toString()}
 let i=Math.floor(Math.log10(n)/3),r=+(n/Math.pow(1000,i)).toFixed(n/Math.pow(1000,i)<10?2:n/Math.pow(1000,i)<100?1:0);if(r>=1000){i++;r=+(n/Math.pow(1000,i)).toFixed(2)}
 return r.toFixed(r<10?2:r<100?1:0)+sfx(i-1)}
const msN=L=>(L>=10?1:0)+(L>=25?1:0)+Math.max(0,Math.floor((L-25)/25));
const nextMs=L=>L<10?10:L<25?25:(Math.floor(L/25)+1)*25;
const tapD=L=>(1+L)*Math.pow(1.18,L)*Math.pow(2,msN(L))*(nm(9)?1.25:1);
const critC=L=>Math.min(L>15?.75:.5,.05+.03*L);
const critM=L=>(5+L)*(nm(35)?1.5:1);
const droneD=L=>10*Math.pow(1.5,L)*Math.pow(2,msN(L))*(nm(6)?1.5:1)*(nm(22)?2:1);
const bombN=L=>Math.max(L>10?3:6,26-2*L);
const frenDur=L=>6+L+(nm(14)?2:0);
const luckyC=L=>Math.min(.6,.02+.02*L),chainC=L=>L>12?Math.min(.95,.8+.025*(L-12)):Math.min(.8,.1+.06*L),chainN=L=>Math.min(8,2+Math.floor(L/3)),comboCap=L=>100+50*L,shockP=L=>.15+.05*L,orbitT=L=>Math.max(L>10?4:8,30-2*L),holeT=L=>Math.max(L>10?10:20,50-3*L);
const r1=x=>Math.round(x*10)/10;
const UPS=[
 {id:'pick',name:'Pickaxe',c:'#f0c6d5',base:25,grow:1.5,max:999,eff:L=>fmtL(Math.log10(tapD(L))+novaML())},
 {id:'crit',name:'Crit chance',c:'#ffd84d',base:40,grow:3,max:24,eff:L=>Math.round(critC(L)*100)+'%'},
 {id:'critp',name:'Crit power',c:'#ff8a4a',base:120,grow:3,max:40,eff:L=>'×'+critM(L)},
 {id:'drone',name:'Laser drones',c:'#7fe3ff',base:60,grow:1.5,max:20,eff:L=>String(L)},
 {id:'dpow',name:'Laser power',c:'#5ff2d6',base:40,grow:1.6,max:999,eff:L=>fmtL(Math.log10(droneD(L))+novaML())},
 {id:'bomb',name:'Bombs',c:'#ff6fae',base:300,grow:3,max:20,eff:L=>L?'×'+r1(1+L*.5):'off'},
 {id:'greed',name:'Greed',c:'#8ffbe6',base:200,grow:1.8,max:999,eff:L=>'+'+L*10+'%'},
 {id:'fren',name:'Frenzy',c:'#ff9ac6',base:500,grow:3,max:16,eff:L=>frenDur(L)+'s'},
 {id:'lucky',name:'Lucky gems',c:'#7dff3a',un:6,base:150,grow:3,max:15,eff:L=>L?Math.round(luckyC(L)*100)+'%':'off'},
 {id:'chain',name:'Chain lightning',c:'#8fe9ff',un:8,base:400,grow:3,max:18,eff:L=>L?Math.round(chainC(L)*100)+'%':'off'},
 {id:'combo',name:'Overdrive',c:'#ff9a3d',un:10,base:800,grow:3,max:10,eff:L=>'×'+(1+comboCap(L)*.02).toFixed(0)},
 {id:'shock',name:'Shockwave',c:'#b48bff',un:12,base:3000,grow:3,max:20,eff:L=>L?Math.round(shockP(L)*100)+'%':'off'},
 {id:'orbit',name:'Orbital strike',c:'#ff4f6a',un:18,base:2e4,grow:3,max:20,eff:L=>L?'×'+r1(1+.25*L):'off'},
 {id:'hole',name:'Black hole',c:'#7a3dff',un:24,base:1.5e5,grow:3,max:20,eff:L=>L?'×'+r1(1+.3*L):'off'}
];
/* Star perks: K small levels per old level (same max effect), cost rises every level */
const pkC=(b,g,K,L)=>Math.max(1,Math.round(b/K*Math.pow(g,L/K)*K*(Math.pow(g,1/K)-1)/(g-1)));
const PERKS=[
 {id:'start',name:'Head start',c:'#8fb8ff',K:5,max:6,mx2:4,cost:L=>pkC(10,2.1,5,L),eff:L=>'Stage '+(1+L)},
 {id:'ptap',name:'Power taps',c:'#ffd84d',K:5,max:8,mx2:4,cost:L=>pkC(8,2,5,L),eff:L=>'+'+L*3+'%'},
 {id:'timer',name:'Boss timer',c:'#fff2e8',K:5,max:6,mx2:4,cost:L=>pkC(5,1.9,5,L),eff:L=>'+'+L+'s'},
 {id:'luck',name:'Lucky stars',c:'#7dff3a',K:5,max:5,mx2:3,cost:L=>pkC(8,2.1,5,L),eff:L=>'+'+L*4+'%'},
 {id:'mega',name:'Mega crits',c:'#ff4f9a',K:5,max:6,mx2:4,cost:L=>pkC(12,2,5,L),eff:L=>L+'%'},
 {id:'cargo',name:'Cargo hold',c:'#c98a4a',K:4,max:6,mx2:2,cost:L=>pkC(5,1.9,4,L),eff:L=>(8+L)+'h'},
 {id:'yield',name:'Core magnet',c:'#ffd84d',K:5,max:10,mx2:5,cost:L=>pkC(20,2.1,5,L),eff:L=>'+'+L*2+'%'},
 {id:'rush',name:'Nova rush',c:'#ff6fe0',K:5,max:6,mx2:4,cost:L=>pkC(10,2,5,L),eff:L=>rushDur(L/5)+'s'},
 {id:'power',name:'Star power',c:'#ff8a4a',max:999,cost:L=>Math.round(50*Math.pow(1.25,L)),eff:L=>'+'+L*10+'%'},
 {id:'qc',name:'Quick charge',c:'#8fe9ff',K:4,max:5,mx2:3,cost:L=>pkC(15,2.1,4,L),eff:L=>'-'+Math.round(L*12.5)/10+'%'}
];
const UDESC={pick:'Damage per tap.',crit:'Chance a tap is a critical hit.',critp:'How much harder critical hits are.',drone:'Drones that shoot rocks for you.',dpow:'Damage per drone shot.',bomb:'A bomb goes off every few taps. Bigger number, bigger blast.',greed:'More gems from every rock.',fren:'Tap to fill the Frenzy bar. When it is full, every hit is a crit for this long.',lucky:'Chance a rock drops 10× gems.',chain:'Chance a tap also zaps nearby rocks.',combo:'Tapping fast builds a combo. This is the biggest boost it can give.',shock:'Breaking a rock also damages the rocks around it.',orbit:'A laser from space hits the biggest rock every few seconds. Bigger number, bigger hit.',hole:'A black hole crushes nearby rocks every few seconds. Bigger number, bigger hit.'};
const PDESC={ptap:'More damage per tap',start:'Start each run at a later stage, with the gems you skipped',auto:'Hits a random rock for you',timer:'More time to beat bosses',luck:'More comets and golden rocks',mega:'Some crits hit 3× harder',cargo:'Drones mine longer while the game is closed',yield:'More Star Cores from each Supernova',rush:'Nova Rush (×5 damage after a Supernova) lasts longer',qc:'Abilities recharge faster',power:'More damage. No max level'};
function upDet(u,core){const L=core?planK(u).L:lv(u.id);if(core)return '';
 if((u.id==='pick'||u.id==='dpow')&&nextMs(L)<=umax(u))return 'Damage doubles at Lv '+nextMs(L);
 if(u.id==='drone'&&L>=umax(u)&&nextOC())return 'More drones at Supernova #'+nextOC();
 if(!L)return '';if(u.id==='bomb')return 'A bomb every '+bombN(L)+' taps';if(u.id==='chain')return 'Hits up to '+chainN(L)+' rocks';
 if(u.id==='orbit')return 'Every '+orbitT(L)+' seconds';if(u.id==='hole')return 'Every '+holeT(L)+' seconds';return ''}
function upInfo(u,core){A('click');const d=upDet(u,core),t1=TR((core?PDESC:UDESC)[u.id]||''),cj=/[。、]$/.test(t1),txt=t1+(d?(cj?'':' ')+TR(d)+(cj?'。':'.'):'');acAsk({t:u.name,p:txt,ok:'OK',info:1})}
const pmax=u=>(u.max+(u.mx2&&nm(3)?u.mx2:0)+(u.max<999?2*((nm(13)?1:0)+(nm(45)?1:0)+(nm(3000)?1:0)):0))*(u.K||1);
const OC_AT=[2,6,10,16,25,40,60,90,125,175,250,400];/* Overclock = +5 drone slots each (max 80); other capped upgrades have fixed limits */const ocN=()=>OC_AT.filter(n=>nm(n)).length;
const nextOC=()=>OC_AT.find(n=>S.st.novas<n);
const UHC={crit:24,chain:18};/* past these levels the effect is already at its ceiling */
const umax=u=>{if(u.max>=999)return u.max;const n=ocN();const m=u.id==='drone'?u.max+5*n:u.max;return UHC[u.id]?Math.min(UHC[u.id],m):m};
const rushDur=L=>Math.round((60+15*L)*(nm(30)?2:1)*(1+(RV.rush||0)));
const NOVA_MS=[
 {n:1,ic:'drone',c:'#7fe3ff',t:'Starting fleet',d:'Every run starts with 3 laser drones'},
 {n:2,ic:'greed',c:'#5ff2d6',t:'Gem rain',d:'+25% gems, forever'},
 {n:3,ic:'perk2',c:'#8fb8ff',t:'Star perks II',d:'Higher max level on every star perk'},
 {n:3,ic:'rocket',c:'#ff7a1f',t:'Hangar II',d:'A second expedition ship'},
 {n:4,ic:'pick',sk:'pulsar',c:'#7ad8ff',t:'Pulsar pickaxe',d:'New skin: +50% tap damage, +25% gems'},
 {n:5,ic:'fleet',c:'#5ff2d6',t:'Big fleet',d:'Every run starts with 8 drones and Pickaxe Lv 10'},
 {n:6,ic:'dpow',c:'#5ff2d6',t:'Drone uplink',d:'+50% drone damage, forever'},
 {n:7,ic:'nb',c:'#ff6fe0',t:'Nova Bomb',d:'New ability: blasts every rock on screen'},
 {n:8,ic:'rocket',c:'#ff4f6a',t:'Hangar III',d:'A third expedition ship'},
 {n:9,ic:'pick',c:'#f0c6d5',t:'Sharp edges',d:'+25% tap damage, forever'},
 {n:11,ic:'lucky',c:'#7dff3a',t:'Lucky streak',d:'+25% more comets and golden rocks'},
 {n:12,ic:'golden',c:'#ffd84d',t:'Golden age',d:'2× gems, forever'},
 {n:13,ic:'perk2',c:'#b48bff',t:'Star perks III',d:'Higher max level on every star perk'},
 {n:14,ic:'fren',c:'#ff9ac6',t:'Long frenzy',d:'+2s frenzy, forever'},
 {n:15,ic:'pick',sk:'quasar',c:'#ff9af0',t:'Quasar pickaxe',d:'New skin: 2× all damage, +50% gems'},
 {n:17,ic:'rocket',c:'#7fe3ff',t:'Hangar IV',d:'A fourth expedition ship'},
 {n:18,ic:'greed',c:'#8ffbe6',t:'Gem rain II',d:'+50% gems, forever'},
 {n:22,ic:'drone',c:'#7fe3ff',t:'Drone swarm',d:'2× drone damage, forever'},
 {n:25,ic:'surge',c:'#ffd84d',t:'Core surge',d:'2× Star Cores from every Supernova'},
 {n:30,ic:'rush',c:'#ff6fe0',t:'Endless rush',d:'Nova Rush lasts twice as long'},
 {n:35,ic:'critp',c:'#ff8a4a',t:'Crit storm',d:'1.5× crit power, forever'},
 {n:45,ic:'perk2',c:'#ff6fe0',t:'Star perks IV',d:'Higher max level on every star perk'},
 {n:75,ic:'rush',c:'#5ff2d6',t:'Warp drive I',d:'Below half your best stage, every clear jumps 2 stages'},
 {n:100,ic:'pick',c:'#ffd84d',t:'Hyperdrive',d:'Every run starts with Pickaxe and Laser power Lv 100'},
 {n:150,ic:'rush',c:'#7fe3ff',t:'Warp drive II',d:'Below half your best stage, every clear jumps 3 stages'},
 {n:200,ic:'surge',c:'#ff6fe0',t:'Core surge II',d:'3× Star Cores from every Supernova'},
 {n:300,ic:'rush',c:'#b48bff',t:'Warp drive III',d:'Below half your best stage, every clear jumps 5 stages'},
 {n:500,ic:'pick',sk:'singularity',c:'#ffb84d',t:'Singularity pickaxe',d:'New skin: 2× tap damage, 2× gems'},
 {n:750,ic:'golden',c:'#ffd84d',t:'Gem rain III',d:'2× gems, forever'},
 {n:1000,ic:'rush',c:'#ff3d9a',t:'Hyper rush',d:'Nova Rush hits ×10 instead of ×5'},
 {n:2000,ic:'surge',c:'#ffd84d',t:'Core surge III',d:'4× Star Cores from every Supernova'},
 {n:3000,ic:'perk2',c:'#ffffff',t:'Star perks V',d:'Higher max level on every star perk'},
 {n:5000,ic:'pick',sk:'eternity',c:'#ffffff',t:'Eternity pickaxe',d:'Color-shifting skin that reacts to your hits: 3× damage, 3× gems, +10% crit, +3s frenzy'}
];
{const R=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'],C=['#ff8a4a','#ff6a3a','#ff3d9a','#b48bff'];
 OC_AT.forEach((n,k)=>NOVA_MS.push({n,ic:'overclock',c:C[k%4],t:'Overclock '+R[k],d:k===0?'+5 drone slots (max 25)':'+5 more drone slots (max '+(25+5*k)+')'}));
 NOVA_MS.sort((a,b)=>a.n-b.n)};
const ACH=[
 ['a1','First Crack','Smash a rock',()=>S.smashed>=1],['a2','Rock Breaker','Smash 100 rocks',()=>S.smashed>=100],['a3','Demolition Crew','Smash 1,000 rocks',()=>S.smashed>=1000],['a4','Planet Cracker','Smash 10,000 rocks',()=>S.smashed>=1e4],
 ['a5','Deep Space','Reach stage 10',()=>S.best>=10],['a6','Far Out','Reach stage 25',()=>S.best>=25],['a7','Edge of the Map','Reach stage 50',()=>S.best>=50],['a29','Edge of Forever','Reach stage 60',()=>S.best>=60],['a8','Beyond','Reach stage 100',()=>S.best>=100],
 ['a9','Giant Slayer','Defeat a boss',()=>S.st.bosses>=1],['a10','Boss Hunter','Defeat 10 bosses',()=>S.st.bosses>=10],
 ['a11','On Fire','Hit a 25 combo',()=>S.st.maxCombo>=25],['a12','Unstoppable','Hit a 100 combo',()=>S.st.maxCombo>=100],['a13','Godlike','Hit a 300 combo',()=>S.st.maxCombo>=300],
 ['a14','Critical Thinker','Land 100 crits',()=>S.st.crits>=100],['a15','Star Catcher','Catch a golden comet',()=>S.st.comets>=1],['a16','Comet Chaser','Catch 10 golden comets',()=>S.st.comets>=10],
 ['a17','Midas Touch','Smash a golden rock',()=>S.st.gold>=1],['a18','Chain Reaction','Set off 10 TNT rocks',()=>S.st.tnt>=10],['a19','Bodyguard','Shoot down 25 boss meteors',()=>S.st.haz>=25],
 ['a20','Full Fleet','Own 12 laser drones',()=>lv('drone')>=12],['a21','Gem Hoarder','Earn 1M gems in total',()=>S.total>=1e6],
 ['a22','Supernova','Go supernova',()=>S.st.novas>=1],['a23','Stellar Cycle','Go supernova 5 times',()=>S.st.novas>=5],['a24','Quest Master','Finish every daily quest in a day',()=>S.st.qall>=1],
 ['a25','Close Encounter','Shoot down a UFO',()=>S.st.ufo>=1],['a26','Meteor Hunter','Smash 50 shower meteors',()=>S.st.shower>=50],['a27','Treasure Hunter','Crack 5 treasure rocks',()=>S.st.chest>=5],['a28','Thunder God','Call down 10 storms',()=>S.st.storm>=10],
 ['a30','Deep Field','Reach stage 250',()=>S.best>=250],['a31','Event Horizon','Reach stage 500',()=>S.best>=500],['a32','Far Beyond','Reach stage 1,000',()=>S.best>=1000],['a33','Lost in Space','Reach stage 2,500',()=>S.best>=2500],['a34','The Infinite','Reach stage 5,000',()=>S.best>=5000],
 ['a35','Star Forge','Go Supernova 50 times',()=>S.st.novas>=50],['a36','Nova Engine','Go Supernova 500 times',()=>S.st.novas>=500],['a37','Eternal Light','Go Supernova 5,000 times',()=>S.st.novas>=5000],
 ['a38','Event Champion','Finish a 3-day event',()=>Object.keys(S.evs||{}).length>=1],['a39','Collector','Win all four event pickaxes',()=>Object.keys(S.evs||{}).length>=4],['a40','Race Champion','Beat your record in the Weekly Rock Race',()=>(S.st.race||0)>=1],
 ['a41','Liftoff','Finish an expedition',()=>(S.ex&&S.ex.n||0)>=1],['a42','Star Voyager','Finish 25 expeditions',()=>(S.ex&&S.ex.n||0)>=25],['a43','Relic Hunter','Find 10 different relics',()=>relN()>=10],['a44','Set Collector','Complete a relic set',()=>RSETS.some((x,i)=>setDone(i))],['a45','Curator','Find all 24 relics',()=>relN()>=24],['a46','Jackpot!','Crack a jackpot rock',()=>(S.st.jack||0)>=1],['a47','Lucky Sevens','Hit the ×777 mega jackpot',()=>(S.st.j777||0)>=1]
];
const QT=[
 {k:'smash',ns:[60,150,300],t:n=>`Smash ${n} rocks`,ic:'pick'},
 {k:'crit',ns:[30,80,150],t:n=>`Land ${n} crits`,ic:'crit'},
 {k:'combo',ns:[20,40,70],t:n=>`Reach a ${n} combo`,ic:'fren'},
 {k:'boss',ns:[1,2,3],t:n=>`Defeat ${n} boss${n>1?'es':''}`,ic:'bomb'},
 {k:'comet',ns:[1,2,3],t:n=>`Catch ${n} golden comet${n>1?'s':''}`,ic:'crit'},
 {k:'stage',ns:[5,10,15],t:n=>`Clear ${n} stages`,ic:'drone'},
 {k:'haz',ns:[3,8,15],t:n=>`Shoot down ${n} boss meteors`,ic:'dpow'},
 {k:'gold',ns:[1,2,3],t:n=>`Smash ${n} golden rock${n>1?'s':''}`,ic:'greed'}
];

/* ---------- state ---------- */
const defSt=()=>({taps:0,crits:0,bosses:0,comets:0,maxCombo:0,novas:0,gold:0,tnt:0,haz:0,time:0,qall:0,ufo:0,shower:0,chest:0,storm:0,race:0,jack:0,j777:0,shares:0});
const defOpt=()=>({music:55,sfx:80,shake:true,hap:true,q:'auto',muted:false,flash:!matchMedia('(prefers-reduced-motion: reduce)').matches,buy:1,buyk:1,notif:false,sheet:true,autob:true,aim:true,fps:'auto'});
const fresh=()=>({acct:'',gems:0,total:0,rate:0,pkv:2,stage:1,best:1,runBest:1,ups:{},saved:Date.now(),smashed:0,cores:0,coresTotal:0,perks:{},ach:{},st:defSt(),opt:defOpt(),qd:null,tut:0,coach:{},login:{last:'',streak:0},tips:{},unl:{},iap:{},cdmg:{},skin:'classic',ad:{gemUntil:0,chest:''},vault:0,vgain:0,vfull:0,pass:{until:0,day:''},offers:{},promo:{},wk:null,ev:null,evs:{},evSeen:'',rel:{lv:{},pity:0},ex:null,v:3});
let S=fresh(),RV={};
const lv=id=>S.ups[id]||0, pk=id=>S.perks[id]||0;
const PKK=Object.fromEntries(PERKS.map(u=>[u.id,u.K||1])),pe=id=>pk(id)/PKK[id];
const novaML=(dc,dn)=>Math.log10(1+.1*(S.coresTotal+(dc||0)))+Math.log10(1+.1*pk('power'))+(S.st.novas+(dn||0))*0.0413927;
const novaMRaw=()=>Math.pow(10,Math.min(300,novaML()));
const novaM=()=>Math.pow(10,Math.min(300,novaML()-cS()));
const achN=()=>Object.keys(S.ach).length;
let noEvt=false;const evt=()=>{if(noEvt)return '';const d=new Date().getDay();return d===0||d===6?'rush':d===3?'comet':''};
function adGemOn(){return !!(S&&S.ad&&S.ad.gemUntil>Date.now())}
const gemM=()=>(jackT>0?7:1)*(gemBoostT>0?2:1)*(adGemOn()?2:1)*(nm(12)?2:1)*(nm(2)?1.25:1)*(nm(18)?1.5:1)*(nm(750)?2:1)*(1+.1*lv('greed'))*(1+.02*achN())*(evt()==='rush'?2:1)*(S.iap&&S.iap['rocknova.doubler']?2:1)*sbv('gem',1);
const luck=()=>(1+.2*pe('luck'))*(nm(11)?1.25:1);
const baseGem=s=>Math.min(1e290,0.12*Math.pow(1.2,s-1));
const HPB=+(window.RN_HPB??8);/* 1.0.6: stages 27-81 used to clear in about 1s each */
const hpEase=s=>(s>8&&s<40?1-.5*Math.sin(Math.PI*(s-8)/32):1)*(s>26&&s<82?1+HPB*Math.sin(Math.PI*(s-26)/56):1);
const logHP=s=>1.2552725+(s-1)*0.0863598+1.2*Math.log10(Math.max(1,s))+Math.log10(hpEase(s));
let cSs=-1,cSv=0;const cS=()=>{if(S.stage!==cSs){cSs=S.stage;cSv=Math.max(0,logHP(S.stage)-150)}return cSv};
const hpFor=s=>Math.pow(10,Math.min(300,logHP(s)-cS()));
const isBoss=s=>s%5===0;
const zone=s=>Math.floor((s-1)/5)%TYPES.length;const snowy=()=>TYPES[zone(S.stage)]&&TYPES[zone(S.stage)].n==='Ice field';
const startStage=()=>1+Math.floor(5*pe('start')+1e-9);
/* Head start payout: gems a normal run earns by stage n (fit to the human-play sim), at today's gem multipliers minus run-only boosts */
const hsCum=n=>n<=1?0:0.12*(Math.pow(1.2,n-1)-1)/.2*(150+15*(n-1));
const hsMult=()=>gemM()/(1+.1*lv('greed'))/(gemBoostT>0?2:1)/(adGemOn()?2:1)/(jackT>0?7:1);
const offM=()=>gemM()/(gemBoostT>0?2:1)/(adGemOn()?2:1)/(jackT>0?7:1);
const hsGems=(a,b)=>b>a?Math.max(0,hsCum(b)-hsCum(a))*hsMult():0;
function giveHS(a,b){const g=hsGems(a,b);if(g>0&&isFinite(g)){S.gems+=g;S.total+=g}S.hsRun=S.st.novas;return g>0&&isFinite(g)?g:0}
const NOVA_AT=100,nm=n=>S.st.novas>=n;
/* Supernova gate: stage 100 for the first, +10 stages per Supernova after, capped at 500 */
const novaAt=()=>Math.min(500,NOVA_AT+10*S.st.novas);
/* cores: same curve up to stage 200, slower growth after (x^1.5) so pushing far doesn't explode */
const coresFor=rb=>{if(rb<NOVA_AT)return 0;const x=(rb-80)/20;return x<=6?20*Math.pow(x,2.5):20*Math.pow(6,2.5)*Math.pow(x/6,1.5)};
const coreYM=()=>(1+.1*pe('yield'))*(1+(RV.core||0))*(nm(2000)?4:nm(200)?3:nm(25)?2:1);
const gainAt=rb=>rb<novaAt()?0:Math.max(0,Math.floor((coresFor(rb)-coresFor(startStage()))*coreYM()));
const nextCore=()=>{const g=gainAt(S.runBest);let nx=Math.max(novaAt(),S.runBest+1);while(gainAt(nx)<=g&&nx<S.runBest+400)nx++;return nx};
const novaGain=()=>gainAt(S.runBest);
const FREN_NEED=100;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let pieces=[],parts=[],gemsF=[],floats=[],lasers=[],droneCd=[],axes=[],hazards=[],scr=[],warpS=[],bolts=[],shower=[];
let autoRef=0,crowdK=1,lastLaserSnd=0,ttFree=false,autoMsgT=0,nsAnim=null,rushT=0,autoAcc=0,autoSnd=0,novaB=null,nmsKey=-1,ufo=null,ufoNext=140,showerT=0,showerNext=170,showerAcc=0,hole=null,holeCd=30,orbit=null,orbitCd=20,stormT=0,stormAcc=0,overT=0,abCd={storm:0,over:0},gemBoostT=0,bgBoltT=3;
let jack=null,jackNext=40,jackT=0,reel=null;
let combo=0,comboT=0,fren=0,frenLeft=0,shake=0,zoom=0,hs=0,flashA=0,flashR=0,taps=0,stageTotal=1,dealt=0,stageH=8,bossT=0,clearT=0,clearing=false,comet=null,cometNext=25,swarmT=0,lookX=0,lookY=0,type=TYPES[0],curZone=-1,Q=1,ft=16,warp=0,shown=0,prevDr=0,titleOn=true,hazT=3,autoCd=1,novaT=0,offEarn=0,inten=-1;
const comboMult=()=>1+Math.min(combo,comboCap(lv('combo')))*.02;
const NP=()=>(window.Capacitor&&window.Capacitor.Plugins)||{};
/* save slots: TestFlight builds keep their own save and iCloud slot so testing never touches the App Store save on the same iPhone */
let SVK='shatter-v1',CLOUD_KEY='rocknova-save',TF=false;const PNK=()=>TF?'rocknova-tf-prenova':'rocknova-prenova';
function useTF(){TF=true;SVK='rocknova-tf-v1';CLOUD_KEY='rocknova-save-tf'}
const nat=(pl,fn,arg)=>{try{const P=NP()[pl];if(P&&typeof P[fn]==='function'){const r=P[fn](arg);if(r&&r.catch)r.catch(()=>{});return r}}catch(e){}};
let tbzT=0;const tapBuzz=c=>{if(!S.opt.hap)return;const n=performance.now();if(n-tbzT<45)return;tbzT=n;if(NP().Haptics){nat('Haptics','impact',{style:c>1?'HEAVY':c?'MEDIUM':'LIGHT'});return}try{navigator.vibrate&&navigator.vibrate(c?12:6)}catch(e){}};
const buzz=ms=>{if(!S.opt.hap)return;if(NP().Haptics){nat('Haptics','impact',{style:ms>=40?'HEAVY':ms>=15?'MEDIUM':'LIGHT'});return}try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const LB_ON=false;/* Game Center leaderboards come later, once there are enough players */
/* TestFlight builds and the browser preview never post scores (Nathen: test accounts must not count) */
const lbOk=()=>LB_ON&&!TF&&!testMode();
const gcScore=()=>lbOk()&&nat('CapacitorGameConnect','submitScore',{leaderboardID:'rocknova.beststage',totalScoreAmount:S.best});
/* Google Play Games ids (Play Console import, Dec 5 2026), 'CgkI4JHPppYZEAIQ' + suffix */
const PGA={a1:'Ew',a2:'IA',a3:'KA',a4:'BA',a5:'HA',a6:'Eg',a7:'Kw',a29:'HQ',a8:'CQ',a9:'IQ',a10:'Iw',a11:'LQ',a12:'Hg',a13:'Cg',a14:'Aw',a15:'GA',a16:'DA',a17:'Cw',a18:'DQ',a19:'LA',a20:'Fw',a21:'Jg',a22:'GQ',a23:'KQ',a24:'EQ',a25:'Bg',a26:'Gg',a27:'Lg',a28:'CA',a30:'MA',a31:'EA',a32:'Ag',a33:'Jw',a34:'BQ',a35:'Dg',a36:'Dw',a37:'Ig',a38:'Hw',a39:'FA',a40:'JA',a41:'Lw',a42:'Gw',a43:'Bw',a44:'FQ',a45:'JQ',a46:'Kg',a47:'Fg'};
const gcAch=id=>{if(AND){if(PGA[id])nat('CapacitorGameConnect','unlockAchievement',{achievementID:'CgkI4JHPppYZEAIQ'+PGA[id]});return}nat('CapacitorGameConnect','unlockAchievement',{achievementID:'rocknova.'+id})};
function nextUnlock(){const L=[...UPS.filter(u=>u.un).map(u=>[u.name,u.un]),...Object.values(AB).filter(a=>a.un).map(a=>[a.name,a.un]),['Supernova tab',40],['Expeditions',EXP_AT]];if(!S.st.novas)L.push(['Supernova',100]);let b=null;for(const x of L)if(x[1]>S.best&&(!b||x[1]<b[1]))b=x;return b}
function tip(id,text){if(S.tut<3||S.tips[id])return;S.tips[id]=1;hint(text);clearTimeout(tip.t);tip.t=setTimeout(()=>{if($('hint').dataset.src===text)hint('')},4200)}

/* ---------- sprites ---------- */
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};
const GC={};
function glow(c){if(GC[c])return GC[c];const s=mkc(64,64),g=s.getContext('2d'),[r,gg,b]=hex(c),rg=g.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,`rgba(${r},${gg},${b},1)`);rg.addColorStop(.22,`rgba(${r},${gg},${b},.5)`);rg.addColorStop(1,`rgba(${r},${gg},${b},0)`);g.fillStyle=rg;g.fillRect(0,0,64,64);return GC[c]=s}
const STAR=(()=>{const s=mkc(64,64),g=s.getContext('2d');g.globalCompositeOperation='lighter';for(const[w,h]of[[30,1.8],[1.8,30]]){const rg=g.createRadialGradient(32,32,0,32,32,30);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.beginPath();g.ellipse(32,32,w,h,0,0,7);g.fill()}g.drawImage(glow('#ffffff'),20,20,24,24);return s})();
const TEX=[0,1,2,3].map(()=>{const s=mkc(64,64),g=s.getContext('2d');for(let i=0;i<90;i++){const a=Math.random()*6.28,d=Math.sqrt(Math.random())*29;g.fillStyle=Math.random()<.6?`rgba(0,0,0,${.1+Math.random()*.15})`:`rgba(255,255,255,${.06+Math.random()*.1})`;g.beginPath();g.arc(32+Math.cos(a)*d,32+Math.sin(a)*d,.5+Math.random()*1.6,0,7);g.fill()}return s});
let seed=1;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

/* ---------- canvas & background ---------- */
const cv=$('cv'),cx=cv.getContext('2d',{alpha:false}),stage=$('stage');
let W=360,H=400,dpr=1,bgc=null,neb2=null,bgm=null,bgmK=-1,bgmS=null,bgmN=null,vig=null,fedge=null,twk=[],dust=[],far=[],shoot=null,shootNext=4;
/* Neon Pop boost baked into a cached layer: saturate s then contrast k. Safari (iPhone/iPad) has canvas filters off, so it gets the same math done on the pixels (build 130) */let FXOK=null;function fxOK(){if(FXOK!==null)return FXOK;try{const c=mkc(2,2),x=c.getContext('2d');x.filter='grayscale(1)';x.fillStyle='#ff0000';x.fillRect(0,0,2,2);const d=x.getImageData(0,0,1,1).data;FXOK=x.filter==='grayscale(1)'&&Math.abs(d[0]-d[1])<40}catch(e){FXOK=false}return FXOK}function bgFx(cv,s,k){try{const o=mkc(cv.width,cv.height),x=o.getContext('2d');if(!window.__noFx&&fxOK()){x.filter='saturate('+s+')'+(k!==1?' contrast('+k+')':'');x.drawImage(cv,0,0);return o}x.drawImage(cv,0,0);const im=x.getImageData(0,0,o.width,o.height),d=im.data,a=.213,b=.715,c=.072,off=127.5*(1-k),m0=(a+(1-a)*s)*k,m1=(b-b*s)*k,m2=(c-c*s)*k,m3=(a-a*s)*k,m4=(b+(1-b)*s)*k,m5=(c-c*s)*k,m6=(a-a*s)*k,m7=(b-b*s)*k,m8=(c+(1-c)*s)*k;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],bl=d[i+2];d[i]=m0*r+m1*g+m2*bl+off;d[i+1]=m3*r+m4*g+m5*bl+off;d[i+2]=m6*r+m7*g+m8*bl+off}x.putImageData(im,0,0);return o}catch(e){return cv}}
function buildBg(z){let neb2,bgc,far;const Z=ZB[z];seed=7919+z*104729;const c=mkc(W*dpr,H*dpr),g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);const M=Math.max(W,H),m=Math.min(W,H);
 const lg=g.createLinearGradient(0,0,0,H);if(LOOK==='vivid'){lg.addColorStop(0,mixC(Z.neb[2],'#12002a',.6));lg.addColorStop(.5,mixC(Z.neb[0],'#12002a',.46));lg.addColorStop(1,mixC(Z.neb[1],'#12002a',.68))}else if(LOOK==='sunset'){lg.addColorStop(0,mixC(Z.neb[2],'#1a0030',.58));lg.addColorStop(.5,mixC(Z.neb[0],'#1a0030',.42));lg.addColorStop(1,mixC(Z.neb[1],'#1a0030',.6))}else{lg.addColorStop(0,Z.top);lg.addColorStop(1,Z.bot)}g.fillStyle=lg;g.fillRect(0,0,W,H);
 const NA=LOOK==='vivid'?3.4:LOOK==='sunset'?2.2:1;
 g.globalCompositeOperation=LOOK==='classic'?'lighter':'source-over';
 Z.neb.forEach(col=>{const x0=W*(.1+rnd()*.8),y0=H*(.1+rnd()*.8),sp=glow(col);for(let j=0;j<50;j++){const a=rnd()*6.283,d=Math.pow(rnd(),1.5)*M*.5,r=M*(.05+rnd()*.2);g.globalAlpha=Math.min(.5,(.03+rnd()*.07)*NA);g.drawImage(sp,x0+Math.cos(a)*d*1.4-r,y0+Math.sin(a)*d*.7-r,r*2,r*2)}});
 g.globalCompositeOperation='source-over';
 for(let j=0;j<(LOOK==='classic'?34:14);j++){const r=M*(.03+rnd()*.1);g.globalAlpha=(.15+rnd()*.2)*(LOOK==='classic'?1:.6);g.drawImage(glow('#000000'),rnd()*W-r,rnd()*H-r,r*2,r*2)}
 const SC=['#ffffff','#ffe3cf','#ffe6c4','#ffd0f0'];
 for(let i=0;i<280;i++){const s=rnd()<.93?.4+rnd()*.7:1.1+rnd()*.8;g.globalAlpha=.3+rnd()*.65;g.fillStyle=SC[Math.floor(rnd()*4)];g.beginPath();g.arc(rnd()*W,rnd()*H,s,0,7);g.fill()}
 g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=rnd()*W,y=rnd()*H,s=14+rnd()*18;g.globalAlpha=.5+rnd()*.4;g.drawImage(STAR,x-s,y-s,s*2,s*2)}
 const px=W*Z.px,py=H*Z.py,pr=m*.15;
 g.globalAlpha=.55;g.drawImage(glow(Z.pl[0]),px-pr*1.7,py-pr*1.7,pr*3.4,pr*3.4);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 const ring=a0=>{g.beginPath();g.ellipse(px,py,pr*1.95,pr*.46,-.32,a0,a0+Math.PI);g.strokeStyle=Z.pl[0]+'88';g.lineWidth=pr*.13;g.stroke();g.strokeStyle=Z.pl[1]+'aa';g.lineWidth=pr*.04;g.stroke()};
 if(Z.ring)ring(Math.PI);
 const pg=g.createRadialGradient(px-pr*.45,py-pr*.45,pr*.1,px,py,pr);pg.addColorStop(0,Z.pl[0]);pg.addColorStop(.75,Z.pl[1]);pg.addColorStop(1,'#000000');g.fillStyle=pg;g.beginPath();g.arc(px,py,pr,0,7);g.fill();
 g.save();g.beginPath();g.arc(px,py,pr,0,7);g.clip();g.globalAlpha=.16;for(let i=0;i<6;i++){g.fillStyle=i%2?'#ffffff':'#000000';g.fillRect(px-pr,py-pr+(i/6)*pr*2+rnd()*6,pr*2,pr*(.08+rnd()*.12))}
 g.globalAlpha=.7;const sh=g.createRadialGradient(px-pr*.6,py-pr*.6,pr*.9,px-pr*.3,py-pr*.3,pr*2);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.35,'rgba(0,0,0,.85)');g.fillStyle=sh;g.fillRect(px-pr,py-pr,pr*2,pr*2);g.restore();g.globalAlpha=1;
 if(Z.ring)ring(0);
 neb2=mkc(W,H);const n2=neb2.getContext('2d');n2.globalCompositeOperation=LOOK==='classic'?'lighter':'source-over';for(let j=0;j<24;j++){const col=Z.neb[j%3],x=rnd()*W,y=rnd()*H,r=M*(.08+rnd()*.16);n2.globalAlpha=(.035+rnd()*.05)*NA;for(const ox of[-W,0,W])n2.drawImage(glow(col),x+ox-r,y-r*.6,r*2,r*1.2)}
 /* Neon Pop (build 129): the vivid look gets an extra colour boost baked into the cached background once (not per frame) */
 bgc=LOOK==='vivid'?bgFx(c,1.45,1.1):c;if(LOOK==='vivid')neb2=bgFx(neb2,1.45,1);
 far=Array.from({length:5},(_,k)=>{const p=[];for(let i=0;i<9;i++)p.push(.75+rnd()*.3);const nc=Z.neb[(k+1)%3];return{x:rnd()*W,y:H*(.15+rnd()*.75),r:m*(.025+rnd()*.05),rot:rnd()*6,vr:(rnd()-.5)*.3,v:4+rnd()*8,p,c1:mixC(nc,'#ffffff',.28),c2:mixC(nc,'#120a1e',.5),rim:'#ffffff'}});return{bgc,neb2,far}}
/* backgrounds are painted ahead of time and kept for the current and next zone, so a zone change never stalls */
const BGC=new Map(),bgKey=z=>z+'|'+W+'x'+H+'@'+dpr+LOOK;
function makeBg(z){const k=bgKey(z);let o=BGC.get(k);if(!o){o=buildBg(z);BGC.set(k,o)}bgc=o.bgc;neb2=o.neb2;far=o.far.map(f=>Object.assign({},f));for(const key of [...BGC.keys()])if(key!==k&&key!==bgKey((z+1)%12))BGC.delete(key)}
let preT=0;function preBg(z){const k=bgKey(z);if(BGC.has(k)||preT)return;preT=setTimeout(()=>{preT=0;if(BGC.has(bgKey(z)))return;const o=buildBg(z);BGC.set(bgKey(z),o);try{cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=.01;cx.drawImage(o.bgc,0,0,1,1);cx.drawImage(o.neb2,0,0,1,1);cx.restore()}catch(e){}},400)}
let hsCd=0;const hstop=v=>{if(hsCd>0&&v<.2)return;hs=Math.max(hs,v);hsCd=.8};
let dprCap=2,layoutDirty=true,stageR=null,tabsH=0,pwLow=false,pwHeat=0,ecoD=false,ecoN=0;const ecoAt=[0,-1e9,-1e9];
let LOOK='vivid';try{LOOK=localStorage.getItem('rn-look')||'vivid'}catch(e){}
const mixC=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const satA=(c,k,l)=>{const m=(c[0]+c[1]+c[2])/3;return c.map(v=>Math.max(0,Math.min(255,Math.round((m+(v-m)*k)*l))))};
const BOOST={};function tyL(t){if(LOOK==='classic')return t;const k=LOOK+t.n;if(BOOST[k])return BOOST[k];const V=LOOK==='vivid',S=LOOK==='sunset'?1.75:V?2.25:1.55,L=LOOK==='sunset'?1.12:V?1.15:1.08;return BOOST[k]=Object.assign({},t,{base:satA(t.base,S,L),rim:satA(t.rim,V?1.7:1.3,V?1.22:1.1)})}
function size(){layoutDirty=true;const b=stage.getBoundingClientRect();dpr=Math.min(ecoD?Math.min(dprCap,1.25):dprCap,window.devicePixelRatio||1);W=Math.max(200,b.width);H=Math.max(200,b.height);cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
 vig=null;{const ve=$('vigl');if(ve)ve.style.background='radial-gradient(circle '+(Math.max(W,H)*.75)+'px at 50% 50%,rgba(0,0,0,0) '+(Math.min(W,H)*.35)+'px,rgba(0,0,0,'+(LOOK==='classic'?.6:LOOK==='vivid'?.18:.22)+') '+(Math.max(W,H)*.75)+'px)'}let g,rg;
 fedge=mkc(W,H);g=fedge.getContext('2d');rg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);rg.addColorStop(0,'rgba(255,79,154,0)');rg.addColorStop(1,'rgba(255,79,154,.55)');g.fillStyle=rg;g.fillRect(0,0,W,H);
 twk=Array.from({length:24},()=>({x:Math.random()*W,y:Math.random()*H,p:Math.random()*6,s:5+Math.random()*9}));
 dust=Array.from({length:46},()=>({x:Math.random()*W,y:Math.random()*H,z:.25+Math.random()*.75}));
 warpS=Array.from({length:90},()=>({a:Math.random()*6.28,d:Math.random()*Math.max(W,H)*.6,v:.4+Math.random()*.8}));
 makeBg(Math.max(0,curZone))}
const ro=new ResizeObserver(size);ro.observe(stage);

/* ---------- rocks ---------- */
const LX=-.48,LY=-.62,LZ=.62,LL=Math.hypot(LX,LY,LZ),L0=LX/LL,L1=LY/LL,L2=LZ/LL,LA=Math.atan2(LY,LX);
function rock(x,y,r,cls,hp,v){const n=9+cls*2,P=[],T=[];
 for(let i=0;i<n;i++){const a=(i+(Math.random()-.5)*.35)/n*6.283,m=.82+Math.random()*.2;P.push(Math.cos(a)*m,Math.sin(a)*m)}
 for(let i=0;i<n;i++){const a=(i+.5+(Math.random()-.5)*.3)/n*6.283,m=.4+Math.random()*.18;P.push(Math.cos(a)*m,Math.sin(a)*m)}
 P.push((Math.random()-.5)*.12,(Math.random()-.5)*.12);const C=2*n;
 const tri=(a,b,c,band)=>T.push({a,b,c,band,tx:(Math.random()-.5)*.55,ty:(Math.random()-.5)*.55,tone:1+(Math.random()-.5)*.16,cx:(P[a*2]+P[b*2]+P[c*2])/3,cy:(P[a*2+1]+P[b*2+1]+P[c*2+1])/3});
 for(let i=0;i<n;i++){const j=(i+1)%n;tri(i,j,n+i,1);tri(n+i,j,n+j,1);tri(C,n+i,n+j,0)}
 const cr=[],ck=[],sp=[],gm=[];
 if(cls>=2)for(let i=0;i<2+(cls>2?2:0);i++){const a=Math.random()*6.28,d=.15+Math.random()*.4;cr.push({x:Math.cos(a)*d,y:Math.sin(a)*d,s:.09+Math.random()*.11})}
 for(let i=0;i<7;i++){let a=Math.random()*6.28,d=.06+Math.random()*.12;const l=[[Math.cos(a)*d,Math.sin(a)*d]];for(let j=0;j<3;j++){a+=(Math.random()-.5)*.9;d+=.17+Math.random()*.12;l.push([Math.cos(a)*Math.min(d,.82),Math.sin(a)*Math.min(d,.82)])}ck.push(l)}
 if(cls>=2&&v!=='tnt')for(let i=0;i<1+Math.floor(Math.random()*2)+(cls>2?1:0);i++){const a=Math.random()*6.28,d=.25+Math.random()*.33;gm.push({x:Math.cos(a)*d,y:Math.sin(a)*d,c:v==='gold'?2:Math.floor(Math.random()*4),s:.08+Math.random()*.04})}
 if(type.spikes&&cls>=2)for(let i=0;i<3+(cls>2?2:0);i++)sp.push({a:i/(3+(cls>2?2:0))*6.28+Math.random()*.6,len:.4+Math.random()*.35,w:.17+Math.random()*.06});
 return{x,y,vx:0,vy:0,r,cls,hp,max:hp,v:v||'',rot:Math.random()*6.28,vr:cls>=3?(Math.random()-.5)*.15:(Math.random()-.5)*2,P,T,n,cr,ck,sp,gm,tex:TEX[Math.floor(Math.random()*4)],flash:0,punch:0,spawn:1,anchor:cls>=3}}

function outline(P,n,r){cx.beginPath();for(let i=0;i<n;i++){const x=P[i*2]*r,y=P[i*2+1]*r;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.closePath()}
function drawRock(p,t){const sc=(1+p.punch)*(p.spawn<1?.25+.75*p.spawn:1),r=p.r*sc,ty=tyL(p.v==='gold'?TYPES[4]:type),co=Math.cos(p.rot),si=Math.sin(p.rot),[br,bg,bb]=ty.base,[rr,rg2,rb]=ty.rim;
 cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);
 for(const s of p.sp){const wa=s.a+p.rot,ca=Math.cos(s.a),sa=Math.sin(s.a),b0=.55,tl=(b0+s.len)*r,bx=ca*b0*r,by=sa*b0*r,qx=-sa*s.w*r,qy=ca*s.w*r;
  for(const side of[-1,1]){const lit=.5+.5*Math.cos(wa+side*1.5708-LA),k=.45+.85*lit;cx.fillStyle=`rgb(${Math.min(255,(br*.6+110)*k)|0},${Math.min(255,(bg*.6+90)*k)|0},${Math.min(255,(bb*.6+120)*k)|0})`;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(bx+qx*side,by+qy*side);cx.lineTo(ca*tl,sa*tl);cx.closePath();cx.fill()}
  cx.strokeStyle='#05060c';cx.lineWidth=2;cx.lineJoin='round';cx.beginPath();cx.moveTo(bx+qx,by+qy);cx.lineTo(ca*tl,sa*tl);cx.lineTo(bx-qx,by-qy);cx.stroke();cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(ca*tl,sa*tl);cx.stroke()}
 outline(p.P,p.n,r);cx.fillStyle=`rgb(${br*.6|0},${bg*.6|0},${bb*.6|0})`;cx.fill();
 const P=p.P;
 for(const tr of p.T){const ux=tr.cx*co-tr.cy*si,uy=tr.cx*si+tr.cy*co,k=tr.band?1.05:.55;let nx=ux*k+(tr.tx*co-tr.ty*si)*.5,ny=uy*k+(tr.tx*si+tr.ty*co)*.5;const q=nx*nx+ny*ny;if(q>.92){const f=Math.sqrt(.92/q);nx*=f;ny*=f}const nz=Math.sqrt(1-nx*nx-ny*ny);
  const df=Math.max(0,nx*L0+ny*L1+nz*L2),rim=Math.pow(Math.max(0,nx*.72+ny*.62),2)*(1-nz)*1.8,spc=Math.pow(df,14)*ty.spec*255,m=tr.tone*(.2+df*1.05);
  cx.fillStyle=`rgb(${Math.min(255,br*m+rr*rim*.6+spc)|0},${Math.min(255,bg*m+rg2*rim*.6+spc)|0},${Math.min(255,bb*m+rb*rim*.6+spc)|0})`;
  cx.beginPath();cx.moveTo(P[tr.a*2]*r,P[tr.a*2+1]*r);cx.lineTo(P[tr.b*2]*r,P[tr.b*2+1]*r);cx.lineTo(P[tr.c*2]*r,P[tr.c*2+1]*r);cx.closePath();cx.fill()}
 if(Q>.8)cx.drawImage(p.tex,-r*.8,-r*.8,r*1.6,r*1.6);
 if(p.v==='chest'){cx.save();outline(p.P,p.n,r);cx.clip();const mg=cx.createLinearGradient(0,-r,0,r);mg.addColorStop(0,'#fff1b0');mg.addColorStop(.5,'#c98a2a');mg.addColorStop(1,'#6a3a0a');cx.fillStyle=mg;cx.strokeStyle='#05060c';cx.lineWidth=2;for(const[a,b,c2,d2]of[[-r,-r*.13,r*2,r*.26],[-r*.13,-r,r*.26,r*2]]){cx.fillRect(a,b,c2,d2);cx.strokeRect(a,b,c2,d2)}cx.fillStyle='#fff3c0';for(const k of[-.72,-.42,.42,.72]){cx.beginPath();cx.arc(k*r,0,r*.035+1,0,7);cx.fill();cx.beginPath();cx.arc(0,k*r,r*.035+1,0,7);cx.fill()}cx.restore()}
 const la=Math.PI*.25-p.rot;
 for(const c of p.cr){const x=c.x*r,y=c.y*r,s=c.s*r;cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.arc(x,y,s,0,7);cx.fill();cx.lineWidth=Math.max(1.2,s*.28);cx.strokeStyle='rgba(255,255,255,.28)';cx.beginPath();cx.arc(x,y,s*.8,la-1.2,la+1.2);cx.stroke();cx.strokeStyle='rgba(255,255,255,.22)';cx.lineWidth=1.3;cx.beginPath();cx.arc(x,y,s*1.08,la+Math.PI-1.1,la+Math.PI+1.1);cx.stroke()}
 for(const g of p.gm){const x=g.x*r,y=g.y*r,s=Math.max(4,g.s*r),[c,l,d]=GEMS[g.c];cx.fillStyle=d;cx.beginPath();cx.moveTo(x,y-s);cx.lineTo(x+s*.8,y);cx.lineTo(x,y+s);cx.lineTo(x-s*.8,y);cx.closePath();cx.fill();cx.strokeStyle='#05060c';cx.lineWidth=1.5;cx.stroke();cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y-s);cx.lineTo(x+s*.8,y);cx.lineTo(x,y+s*.2);cx.closePath();cx.fill();cx.fillStyle=l;cx.beginPath();cx.moveTo(x,y-s*.85);cx.lineTo(x-s*.45,y-s*.1);cx.lineTo(x,y);cx.closePath();cx.fill()}
 const dmg=1-Math.max(0,p.hp)/p.max,show=ty.vein?Math.max(3,Math.ceil(dmg*7)):Math.ceil(dmg*7),w=Math.max(1.5,r*.035);cx.lineCap='round';cx.lineJoin='round';
 const crack=(L,lw,col)=>{cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();L.forEach(([a,b],j)=>j?cx.lineTo(a*r,b*r):cx.moveTo(a*r,b*r));cx.stroke()};
 if(ty.vein){const[vr,vg,vb]=hex(ty.vein);cx.globalCompositeOperation='lighter';const pu=.55+.45*Math.sin(t*3+p.rot);for(let i=0;i<show&&i<p.ck.length;i++){crack(p.ck[i],w*4,`rgba(${vr},${vg},${vb},${.22*pu})`);crack(p.ck[i],w*1.8,`rgba(${vr},${vg},${vb},${.5*pu+.2})`);crack(p.ck[i],w*.7,'rgba(255,255,235,.9)')}cx.globalCompositeOperation='source-over'}
 else{const ox=(co+si)*1.2,oy=(co-si)*1.2;for(let i=0;i<show&&i<p.ck.length;i++){const L=p.ck[i];crack(L,w,ty.crack);cx.save();cx.translate(ox,oy);crack(L,w*.45,ty.edge);cx.restore()}}
 outline(p.P,p.n,r);
 if(p.flash>.02){cx.fillStyle=`rgba(255,255,255,${p.flash*.75})`;cx.fill()}
 cx.lineWidth=Math.max(2.5,r*.045);cx.strokeStyle='#05060c';cx.stroke();
 if(frenLeft>0||p.v==='gold'||p.v==='rainbow'){cx.globalCompositeOperation='lighter';cx.strokeStyle=p.v==='rainbow'?`hsl(${(t*240+p.rot*60)%360|0},100%,62%)`:p.v==='gold'?`rgba(255,200,60,${.5+.3*Math.sin(t*6)})`:'rgba(255,79,154,.55)';cx.lineWidth=7;cx.stroke();cx.globalCompositeOperation='source-over'}
 cx.restore();
 if(p.v==='chest'){cx.save();cx.translate(p.x,p.y);const s2=Math.max(6,r*.17);cx.lineCap='round';cx.strokeStyle='#05060c';cx.lineWidth=s2*.55;cx.beginPath();cx.arc(0,-s2*.5,s2*.7,Math.PI,0);cx.stroke();cx.strokeStyle='#ffe27a';cx.lineWidth=s2*.3;cx.stroke();cx.fillStyle='#ffd84d';cx.fillRect(-s2,-s2*.5,s2*2,s2*1.6);cx.lineWidth=2;cx.strokeStyle='#05060c';cx.strokeRect(-s2,-s2*.5,s2*2,s2*1.6);cx.fillStyle='#05060c';cx.beginPath();cx.arc(0,s2*.15,s2*.26,0,7);cx.fill();cx.restore()}
 if(p.v==='tnt'){const bl=.5+.5*Math.sin(t*10);cx.save();cx.translate(p.x,p.y);cx.globalCompositeOperation='lighter';cx.globalAlpha=.45+.55*bl;cx.drawImage(glow('#ff2a1a'),-r,-r,r*2,r*2);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  cx.fillStyle='#2a0505';cx.strokeStyle='#05060c';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,r*.42,0,7);cx.fill();cx.stroke();cx.fillStyle=bl>.5?'#ff4a2a':'#ffd84d';cx.font=`${Math.max(11,r*.36)}px 'Lilita One','Arial Rounded MT Bold','Avenir Next',sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('TNT',0,1);cx.restore()}
 if(p.cls===4){const ex=r*.3,ey=-r*.14,er=r*.17,dx=lookX-p.x,dy=lookY-p.y,dl=Math.hypot(dx,dy)||1;cx.save();cx.translate(p.x,p.y);cx.lineCap='round';
  for(const s of[-1,1]){const pxx=s*ex+dx/dl*er*.4,pyy=ey+dy/dl*er*.4;cx.fillStyle='#fff8ee';cx.strokeStyle='#05060c';cx.lineWidth=3;cx.beginPath();cx.arc(s*ex,ey,er,0,7);cx.fill();cx.stroke();
   cx.fillStyle='#ff2a3a';cx.beginPath();cx.arc(pxx,pyy,er*.5,0,7);cx.fill();cx.fillStyle='#05060c';cx.beginPath();cx.arc(pxx,pyy,er*.28,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(pxx-er*.15,pyy-er*.18,er*.12,0,7);cx.fill();
   cx.strokeStyle='#05060c';cx.lineWidth=Math.max(5,r*.08);cx.beginPath();cx.moveTo(s*(ex+er*1.15),ey-er*1.55);cx.lineTo(s*(ex-er*.9),ey-er*.95);cx.stroke()}
  const mo=r*.13+Math.sin(t*8)*r*.025;cx.fillStyle='#3a0008';cx.strokeStyle='#05060c';cx.lineWidth=3;cx.beginPath();cx.ellipse(0,r*.33,r*.34,mo,0,0,7);cx.fill();cx.stroke();
  cx.fillStyle='#fff8ee';for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(i*r*.12-r*.05,r*.33-mo*.85);cx.lineTo(i*r*.12+r*.05,r*.33-mo*.85);cx.lineTo(i*r*.12,r*.33-mo*.1);cx.fill()}cx.restore()}}

const DSPR={};
function droneSpr(gold){const D=dpr,k=gold?1:0;let o=DSPR[k];if(o&&o.D===D)return o;const c=mkc(Math.ceil(28*D),Math.ceil(28*D)),g=c.getContext('2d');g.scale(D,D);g.translate(12,14);
 const lg=g.createLinearGradient(0,-10,0,10);lg.addColorStop(0,gold?'#fff1a8':'#fff0f4');lg.addColorStop(1,gold?'#b8790c':'#c2386a');g.fillStyle=lg;g.strokeStyle='#05060c';g.lineWidth=1.6;g.lineJoin='round';
 g.beginPath();g.moveTo(14,0);g.lineTo(1,-4.5);g.lineTo(-8,-11);g.lineTo(-5,-3);g.lineTo(-9,0);g.lineTo(-5,3);g.lineTo(-8,11);g.lineTo(1,4.5);g.closePath();g.fill();g.stroke();
 g.fillStyle=gold?'#ff8a2a':'#ffd84d';g.beginPath();g.ellipse(4,0,4,2.2,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(4,-1,1.6,1.2);c.D=D;DSPR[k]=c;return c}
const GSPR={},GSN=12;
function gemSpr(ci,wi){const k=ci*GSN+wi,D=dpr;let o=GSPR[k];if(o&&o.D===D)return o;const[c,l,d]=GEMS[ci],s=8,w=.3+.7*wi/(GSN-1),cv2=mkc(Math.ceil(24*D),Math.ceil(24*D)),g=cv2.getContext('2d');g.scale(D,D);const x=12,y=12;
 g.fillStyle=d;g.beginPath();g.moveTo(x-s*.8*w,y-s*.25);g.lineTo(x,y+s);g.lineTo(x,y-s*.25);g.fill();
 g.fillStyle=c;g.beginPath();g.moveTo(x+s*.8*w,y-s*.25);g.lineTo(x,y+s);g.lineTo(x,y-s*.25);g.fill();
 g.fillStyle=l;g.beginPath();g.moveTo(x-s*.8*w,y-s*.25);g.lineTo(x-s*.35*w,y-s);g.lineTo(x+s*.35*w,y-s);g.lineTo(x+s*.8*w,y-s*.25);g.closePath();g.fill();
 g.strokeStyle='#05060c';g.lineWidth=1.4;g.lineJoin='miter';g.beginPath();g.moveTo(x-s*.8*w,y-s*.25);g.lineTo(x-s*.35*w,y-s);g.lineTo(x+s*.35*w,y-s);g.lineTo(x+s*.8*w,y-s*.25);g.lineTo(x,y+s);g.closePath();g.stroke();
 cv2.D=D;GSPR[k]=cv2;return cv2}
function drawGem(g,t){const w=Math.abs(Math.cos(t*6+g.sp));cx.drawImage(gemSpr(g.c,Math.round(w*(GSN-1))),g.x-12,g.y-12,24,24)}

function drawAxe(a){const t=a.t,tier=Math.min(4,Math.floor(lv('pick')/6)),sk=curSkin(),ec=sk&&sk.rb?etC():sk,hl=sk?ec.hl:AX[tier][0],hd=sk?ec.hd:AX[tier][1],gw=sk?ec.glow:hd,imp=-.5,ph=t<.07?imp+1.15*(1-Math.pow(t/.07,2)):imp+Math.min(.1,(t-.07)*.8),al=t<.18?1:Math.max(0,1-(t-.18)/.14);
 cx.save();cx.globalAlpha=al;cx.translate(a.x,a.y);cx.scale(a.side,1);cx.translate(45,32.4);
 if(t<.12){cx.globalCompositeOperation='lighter';cx.strokeStyle=sk?gw:hl;cx.globalAlpha=al*.5*(1-t/.12);cx.lineWidth=10;cx.lineCap='round';cx.beginPath();cx.arc(0,0,55,-2.02+ph,-2.02+ph+.9);cx.stroke();cx.globalCompositeOperation='source-over';cx.globalAlpha=al}
 cx.rotate(ph);
 const hg=cx.createLinearGradient(-4,0,4,0);hg.addColorStop(0,'#e0a86a');hg.addColorStop(1,'#7a4a22');cx.fillStyle=hg;cx.strokeStyle='#05060c';cx.lineWidth=2;cx.beginPath();cx.rect(-3.5,-52,7,62);cx.fill();cx.stroke();cx.fillStyle='#3a2418';cx.fillRect(-3.5,-1,7,10);
 if(tier>=2||sk){cx.globalCompositeOperation='lighter';cx.globalAlpha=al*.7;cx.drawImage(glow(gw),-34,-84,68,68);cx.globalCompositeOperation='source-over';cx.globalAlpha=al}
 const g=cx.createLinearGradient(0,-62,0,-44);g.addColorStop(0,hl);g.addColorStop(1,hd);cx.fillStyle=g;cx.strokeStyle='#05060c';cx.beginPath();cx.moveTo(-24,-50);cx.quadraticCurveTo(-12,-63,0,-60);cx.lineTo(16,-58);cx.quadraticCurveTo(23,-54,21,-49);cx.lineTo(0,-45);cx.quadraticCurveTo(-12,-46,-24,-50);cx.closePath();cx.fill();cx.lineWidth=2.2;cx.stroke();
 cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(-18,-53);cx.quadraticCurveTo(-8,-60,4,-58);cx.stroke();
 cx.fillStyle='#5a3b4c';cx.strokeStyle='#05060c';cx.lineWidth=1.6;cx.fillRect(-5,-61,10,15);cx.strokeRect(-5,-61,10,15);
 cx.restore()}

function drawHaz(h,t){const k=h.t/h.dur,r=h.r,pu=.5+.5*Math.sin(t*14);
 cx.globalCompositeOperation='lighter';cx.globalAlpha=.75;cx.drawImage(glow('#ff6a1f'),h.x-r*2.6,h.y-r*2.6,r*5.2,r*5.2);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 const g=cx.createRadialGradient(h.x-r*.35,h.y-r*.35,r*.1,h.x,h.y,r);g.addColorStop(0,'#fff0b0');g.addColorStop(.45,'#ff6a1f');g.addColorStop(1,'#5a0a05');cx.fillStyle=g;cx.strokeStyle='#05060c';cx.lineWidth=2.5;cx.beginPath();cx.arc(h.x,h.y,r,0,7);cx.fill();cx.stroke();
 cx.fillStyle='rgba(60,5,0,.45)';cx.beginPath();cx.arc(h.x+r*.3,h.y+r*.15,r*.22,0,7);cx.arc(h.x-r*.25,h.y+r*.35,r*.14,0,7);cx.fill();
 const rr=r+8+(1-k)*26;cx.strokeStyle=`rgba(255,42,58,${.55+.45*pu})`;cx.lineWidth=3;cx.beginPath();cx.arc(h.x,h.y,rr,0,7);cx.stroke();
 cx.lineWidth=3;for(let i=0;i<4;i++){const a=i*1.5708+t*2;cx.beginPath();cx.moveTo(h.x+Math.cos(a)*(rr+4),h.y+Math.sin(a)*(rr+4));cx.lineTo(h.x+Math.cos(a)*(rr+14),h.y+Math.sin(a)*(rr+14));cx.stroke()}}

/* ---------- fx ---------- */
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pLd=()=>parts.length<240?1:Math.max(.2,1-(parts.length-240)/320);
function debris(x,y,n,big){n=Math.ceil(n*Q*pLd());for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(big?280:160)*(.35+Math.random());parts.push({k:'deb',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,rot:Math.random()*6,vr:(Math.random()-.5)*14,s:(big?4:3)+Math.random()*(big?8:4),c:pick(type.chip),t:0,life:.6+Math.random()*.5})}}
function sparks(x,y,n,c){n=Math.ceil(n*Q*pLd());for(let i=0;i<n;i++){const a=Math.random()*6.28,v=200+Math.random()*420;parts.push({k:'spk',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:.2+Math.random()*.3,c,w:1.5+Math.random()*2})}}
function smoke(x,y,n,R){n=Math.ceil(n*Q*pLd());for(let i=0;i<n;i++){const a=Math.random()*6.28,v=20+Math.random()*60;parts.push({k:'smk',x:x+Math.cos(a)*R*.4,y:y+Math.sin(a)*R*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:R*(.25+Math.random()*.35),c:type.chip[2],t:0,life:.8+Math.random()*.6})}}
const ringFx=(x,y,R,c,w)=>parts.push({k:'ring',x,y,R,c,w:w||5,t:0,life:.45});
const flashFx=(x,y,R,c,life)=>parts.push({k:'gl',x,y,vx:0,vy:0,s:R,c,t:0,life:life||.22,a:1});
const glowP=(x,y,vx,vy,s,c,life)=>parts.push({k:'gl',x,y,vx,vy,s,c,t:0,life,a:.9});
const twinkle=(x,y,s)=>parts.push({k:'twk',x,y,s,t:0,life:.5});
const TR=x=>window.RN_T?window.RN_T(x):x;
function float(x,y,txt,c,s,cr){floats.push({x:x+(Math.random()-.5)*20,y,txt:TR(txt),c,s,t:0,cr})}
/* Floating numbers: drawn as text only while they pop (first ~0.12s, size changes). After that each one is drawn once into a
   small picture (outline in the top half, fill in the bottom half, so fading looks the same as text) and that picture is moved.
   Same text+colour+size share one picture. At most FS_MAX pictures exist; if none is free the number is drawn as text. */
const FSC=new Map(),FS_MAX=48,FFONT="px 'Lilita One','Arial Rounded MT Bold','Avenir Next',sans-serif";let fsFont=false;
function fSpr(f){const K=(f.k||(f.k=f.txt+'|'+f.c+'|'+f.s))+'|'+dpr;let sp=FSC.get(K);if(sp){sp.last=fc;return sp}
 if(!fsFont){try{fsFont=!document.fonts||document.fonts.check("20px 'Lilita One'")}catch(e){fsFont=true}if(!fsFont)return null}
 let cv=null;if(FSC.size<FS_MAX)cv=document.createElement('canvas');else for(const [k,v] of FSC)if(v.last<fc-1){FSC.delete(k);cv=v.cv;break}
 if(!cv)return null;
 const g=cv.getContext('2d'),fs=f.s,lw=fs>30?7:5,font=fs+FFONT;g.font=font;const m=g.measureText(f.txt),pad=lw/2+2,asc=(m.actualBoundingBoxAscent||fs*.8)+pad,des=(m.actualBoundingBoxDescent||fs*.25)+pad;
 const pw=Math.max(2,Math.ceil((m.width+pad*2+fs*.2)*dpr)),ph=Math.max(2,Math.ceil((asc+des)*dpr));cv.width=pw;cv.height=ph*2;
 const bx=pw/dpr/2,by=asc;g.setTransform(dpr,0,0,dpr,0,0);g.font=font;g.textAlign='center';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#05060c';g.strokeText(f.txt,bx,by);
 const y2=ph/dpr+by,gr=g.createLinearGradient(0,y2-fs*.8,0,y2);gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,f.c);gr.addColorStop(1,f.c);g.fillStyle=gr;g.fillText(f.txt,bx,y2);
 sp={cv,pw,ph,w:pw/dpr,h:ph/dpr,bx,by,last:fc};FSC.set(K,sp);return sp}
const reanim=(el,c)=>{el.classList.remove(c);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add(c)))};
/* banners play one at a time (about 0.85s each) and wait for the boss WARNING strip; a long backlog keeps only the newest 2 */
let bnQ=[],bnBusy=false,warnUntil=0;
function banner(t){if(bnQ[bnQ.length-1]===t)return;bnQ.push(t);if(bnQ.length>2)bnQ.splice(0,bnQ.length-2);if(!bnBusy)bnNext()}
function bnNext(){const w=warnUntil-performance.now();if(w>0){bnBusy=true;setTimeout(bnNext,w);return}const t=bnQ.shift();if(t==null){bnBusy=false;return}bnBusy=true;const b=$('banner');b.textContent=t;reanim(b,'on');setTimeout(bnNext,850)}
const APPV='1.0.13',BUILD='130';const tq=[];let tBusy=false,tT=0,ttNow=false;function toast(m){if(ttNow){tBusy=true;showToast(m);return}if(tq[tq.length-1]!==m)tq.push(m);if(!tBusy)nextToast()}
function showToast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>{t.classList.remove('on');tT=setTimeout(nextToast,350)},2600)}
function toastNow(m){clearTimeout(tT);tBusy=true;showToast(m)}
let busyT=0;function busyOn(m){const b=$('busy');if(!b)return;b.textContent=m;b.hidden=false;clearTimeout(busyT);busyT=setTimeout(busyOff,20000)}
function busyOff(){clearTimeout(busyT);const b=$('busy');if(b)b.hidden=true}
function nextToast(){if(!tq.length){tBusy=false;return}tBusy=true;if(document.querySelector('.modal:not([hidden])')){setTimeout(nextToast,700);return}showToast(tq.shift())}
function hint(t){const h=$('hint');if(t){h.dataset.src=t;h.textContent=t;h.dataset.off='0'}else h.dataset.off='1'}
function spawnGems(x,y,val,n,c){n=Math.max(1,Math.min(n,10));if(gemsF.length>36)n=Math.max(1,Math.ceil(n*(1-(gemsF.length-36)/54)));if(!(val>0))return;if(gemsF.length>90){S.gems+=val;S.total+=val;return}
 for(let i=0;i<n;i++){const a=Math.random()*6.28,v=120+Math.random()*240;gemsF.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:0,val:val/n,c:c!=null?c:i%4,sp:Math.random()*6,sx:0,sy:0})}}
function crackScreen(x,y){const L=[];for(let i=0;i<9;i++){let a=i/9*6.28+Math.random()*.5,d=6;const l=[[x+Math.cos(a)*d,y+Math.sin(a)*d]];const len=70+Math.random()*130;while(d<len){a+=(Math.random()-.5)*.5;d+=18+Math.random()*22;l.push([x+Math.cos(a)*d,y+Math.sin(a)*d])}L.push(l)}scr.push({x,y,L,t:0})}

/* ---------- quests ---------- */
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function ensureQuests(){const k=dayKey();if(S.qd&&S.qd.day===k&&Array.isArray(S.qd.list)&&S.qd.list.length===3&&S.qd.list.every(q=>q&&QT[q.i]&&Number.isInteger(q.tier)&&q.n===QT[q.i].ns[q.tier]&&typeof q.p==='number'&&q.p>=0&&q.p<=q.n&&typeof q.claimed==='boolean'))return;let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))%2147483647;seed=h||7;const pool=QT.map((q,i)=>i);const list=[];
 while(list.length<3){const i=pool.splice(Math.floor(rnd()*pool.length),1)[0],tier=Math.floor(rnd()*3);list.push({k:QT[i].k,i,n:QT[i].ns[tier],tier,p:0,claimed:false})}
 S.qd={day:k,list,bonus:false};qDirty=true}
let qDirty=true,aDirty=true,actG=0,rateT=0;
function bump(k,v){if(!S.qd||!Array.isArray(S.qd.list))return;for(const q of S.qd.list)if(q.k===k&&!q.claimed){const np=k==='combo'?Math.max(q.p,v):q.p+(v||1);if(Math.min(q.n,np)!==q.p){q.p=Math.min(q.n,np);qDirty=true}}}

/* ---------- game ---------- */
/* bosses: extra HP so the timer matters (build 117). 1x at stages 5 (tutorial), ramps to BHP x by stage 30 */
const BHP=4,BRMP=25,bossHp=s=>s<10?1:Math.min(BHP,1+(BHP-1)*(s-5)/BRMP);
function spawnStage(){if(S.stage<startStage()&&!ttFree){giveHS(S.stage,startStage());S.stage=startStage();S.runBest=Math.max(S.runBest,S.stage)}const s=S.stage,boss=isBoss(s),z=zone(s);type=TYPES[z];if(s%5>=3)preBg((z+1)%12);if(z!==curZone){curZone=z;makeBg(z);document.documentElement.style.setProperty('--acc',type.acc);document.documentElement.style.setProperty('--zn',ZB[z].neb[0]);document.documentElement.style.setProperty('--zn2',ZB[z].neb[1]);document.documentElement.style.setProperty('--zn3',ZB[z].neb[2]);A('setZone',z%8)}stageH=hpFor(s)*(boss?bossHp(s):1);
 const gold=!boss&&Math.random()<.04*luck()*(evIs('gold')?3:1)*(1+(RV.goldc||0)),chest=!boss&&!gold&&S.stage>=5&&Math.random()<.035*luck();
 const r=Math.max(24,Math.min(W,(PB-hudB)*1.1)*(boss?.27:.22)),p=rock(W/2,CY,r,boss?4:3,stageH*(boss?0.8:1),gold?'gold':chest?'chest':'');p.spawn=0;pieces=[p];hazards=[];
 ringFx(W/2,CY,r*1.6,type.acc,6);flashFx(W/2,CY,r*2.2,type.acc,.4);
 stageTotal=stageH*(boss?0.8+4*.35+8*.15:1+3*.35+6*.15);dealt=0;bossT=boss?80+5*pe('timer')+(RV.btime||0):0;if(boss)bossAdUsed=false;hazT=2.5;clearing=false;
 $('stg').textContent=boss?`Boss: ${BOSS[z]}`:`Stage ${s} · ${type.n}`;$('stgbox').classList.toggle('boss',boss);$('em').innerHTML=boss?SKULL:'';
 if(gold&&!titleOn)banner('GOLDEN ROCK!');if(chest&&!titleOn){banner('TREASURE ROCK!');tip('chest','Treasure rocks burst with gems and a bonus')}
 if(boss){$('wname').textContent=BOSS[z];$('banner').classList.remove('on');reanim($('warn'),'on');warnUntil=performance.now()+1900;A('siren')}}

function damage(p,d,x,y,crit,src){if(p.hp<=0)return;if(rushT>0)d*=nm(1000)?10:5;if(jackT>0)d*=7;d=Math.min(d,1e300);const light=src==='drone'||src==='auto'||src==='hole'||src==='storm';dealt+=Math.min(d,p.hp);p.hp-=d;p.flash=light?.5:1;p.punch=src==='tap'?.14:.05;
 if(!light||Math.random()<crowdK){debris(x,y,crit?10:light?1:4,crit);sparks(x,y,crit?14:light?2:6,crit?'#ffd84d':type.acc)}
 if(!light){flashFx(x,y,crit?70:40,crit?'#ffd84d':'#ffffff',.15);if(crit)ringFx(x,y,60,'#ffd84d',4)}
 if(!light||Math.random()<.35*Math.min(1,8/Math.max(1,droneCount())))float(x,y-12,(crit?'CRIT ':'')+(cSv>0?fmtL(Math.log10(d)+cSv):fmt(d)),crit?'#ffd84d':src==='drone'?'#ffa8ea':src==='chain'||src==='storm'?'#ffe08a':src==='auto'?'#ffe9a0':src==='orbit'?'#ff7a8a':src==='hole'?'#c9a8ff':'#ffffff',crit?28:light?14:19,crit);
 const dx=p.x-x,dy=p.y-y,l=Math.hypot(dx,dy)||1,imp=(src==='tap'?(p.anchor?90:150):src==='bomb'?260:40)*(p.anchor?1:Math.max(.15,1-Math.hypot(p.vx,p.vy)/Math.max(300,Math.min(W,H)*.7)));p.vx+=dx/l*imp;p.vy+=dy/l*imp;
 if(p.hp<=0)shatter(p)}

function explode(x,y,R){ringFx(x,y,R,'#ff8a2a',10);ringFx(x,y,R*.6,'#ffd84d',7);flashFx(x,y,R*1.3,'#ff5a1f',.35);sparks(x,y,26,'#ffb43d');smoke(x,y,6,R*.5);if(S.opt.shake&&!RM){shake=Math.max(shake,12);zoom=Math.max(zoom,.025)}hstop(.06);A('tnt');buzz(40);S.st.tnt++;
 for(const q of pieces.slice())if(Math.hypot(q.x-x,q.y-y)<R+q.r)damage(q,stageH*.5*novaMRaw(),q.x,q.y,true,'bomb')}

function shatter(p){const i=pieces.indexOf(p);if(i<0)return;pieces.splice(i,1);S.smashed++;bump('smash');
 if(S.opt.shake&&!RM){shake=Math.max(shake,p.cls*3+2);zoom=Math.max(zoom,.012*p.cls)}if(p.cls>=4)hstop(.06);if(p.cls===4)flashA=.6;A('boom',p.cls);buzz(p.cls*6);
 debris(p.x,p.y,14+p.cls*7,true);sparks(p.x,p.y,10+p.cls*6,p.v==='gold'?'#ffd84d':type.acc);smoke(p.x,p.y,4+p.cls*2,p.r);
 ringFx(p.x,p.y,p.r*1.8,p.v==='gold'?'#ffd84d':type.acc,7);ringFx(p.x,p.y,p.r*1.2,'#ffffff',4);flashFx(p.x,p.y,p.r*2.6,type.acc,.3);
 const lucky=lv('lucky')>0&&Math.random()<luckyC(lv('lucky'));let gm=(p.v==='gold'?8:1)*(lucky?10:1)*(p.v==='chest'?15:1)*(evIs('boss')&&isBoss(S.stage)?2:1);if(p.v==='gold')evPts('gold',1);if(lucky){float(p.x,p.y-p.r-24,'LUCKY ×10','#7dff3a',28,1);for(let k=0;k<6;k++)twinkle(p.x+(Math.random()-.5)*p.r*2,p.y+(Math.random()-.5)*p.r*2,14)}
 if(p.v==='chest'){S.st.chest++;float(p.x,p.y-p.r,'TREASURE!','#ffd84d',32,1);if(Math.random()<.5)startFrenzy(3);else{gemBoostT=Math.min(180,gemBoostT+30);banner(gemBoostT>30?'GEM BOOST +30s':'GEM BOOST ×2')}}
 if(p.v==='rainbow'){float(p.x,p.y-p.r,'RAINBOW!','#ff9df0',30,1);startFrenzy(3)}
 if(p.v==='gold'){S.st.gold++;bump('gold');tip('gold','Golden rocks drop 8× gems');float(p.x,p.y-p.r,'GOLDEN!','#ffd84d',30,1)}
 {const v=baseGem(S.stage)*[0,1,2,4,15][p.cls]*gemM()*comboMult()*(frenLeft>0?2:1)*gm;actG+=v;spawnGems(p.x,p.y,v,2+p.cls*2+(gm>1?4:0),gm>1?2:null)}
 if(S.tut===0&&p.cls>=3){S.tut=1;TK.once('tut1')}
 const kids=p.cls===4?4:p.cls===3?3:p.cls===2?2:0,kc=p.cls===4?2:p.cls-1,kr=p.r*(p.cls===4?.5:p.cls===3?.52:.6);
 for(let k=0;k<kids;k++){const a=k/kids*6.28+Math.random()*.8,v=150+Math.random()*130,roll=Math.random(),vv=roll<.008*luck()?'rainbow':roll<.033*luck()?'gold':(kc===1&&S.stage>=8&&roll<.033*luck()+.06)?'tnt':'',c=rock(p.x+Math.cos(a)*p.r*.35,p.y+Math.sin(a)*p.r*.35,kr,kc,stageH*(kc===2?.35:.15),vv);c.vx=Math.cos(a)*v+p.vx*.3;c.vy=Math.sin(a)*v+p.vy*.3;c.spawn=.4;pieces.push(c)}
 if(lv('shock')>0){const RR=p.r*2.6+40,kidsN=kids,old=pieces.slice(0,pieces.length-kidsN);ringFx(p.x,p.y,RR,'#b48bff',7);for(const q of old)if(q.hp>0&&Math.hypot(q.x-p.x,q.y-p.y)<RR+q.r)damage(q,p.max*shockP(lv('shock')),q.x,q.y,false,'shock')}
 if(p.v==='tnt')explode(p.x,p.y,p.r*3+70);
 if(!pieces.length&&!clearing)stageClear()}

function stageClear(){const boss=isBoss(S.stage);clearing=true;bossT=0;if(S.stage>=S.runBest)vaultAdd(vaultCap()/120*(boss?3:1)*(1+(RV.vault||0)));
 for(const h of hazards){sparks(h.x,h.y,8,'#ff8a2a')}hazards=[];
 {const v=baseGem(S.stage)*(boss?25:5)*gemM();actG+=v;spawnGems(W/2,CY,v,boss?10:6)}
 if(boss){S.st.bosses++;bump('boss');bossRelic();evPts('boss',3);if(S.st.bosses===3)setTimeout(notifAsk,2600);if(S.st.bosses>=5&&!S.unl.rvb&&(S.st.time||0)>=420)S.unl.rvp=1}bump('stage');
 banner(boss?'BOSS DOWN!':'CLEAR!');A('fanfare');A('warp');S.stage+=(S.stage<S.best*.5?(nm(300)?5:nm(150)?3:nm(75)?2:1):1);{const ob=S.best;S.best=Math.max(S.best,S.stage);if(S.best>ob){gcScore();TK.best(ob,S.best)}}S.runBest=Math.max(S.runBest,S.stage);wkCheck();if(S.stage>S.wk.best){S.wk.best=S.stage;if(wkOn())wkAward()}clearT=.9;
 if(S.tut===1){S.tut=2;TK.once('tut2');setTab('up');if(navOn){const tb=document.querySelector('.tab[data-tab=up]');if(tb)tb.classList.add('pulse')}const c=$('u-pick');if(c)c.classList.add('pulse')}
 save()}
function startFrenzy(extra){tip('fren','FRENZY! Every hit is a crit');frenLeft=frenDur(lv('fren'))+sbv('fren',0)+(extra||0);fren=0;banner('FRENZY!');A('fanfare');buzz(30);flashA=.35}
function bomb(x,y){const R=Math.min(W,H)*.45;ringFx(x,y,R,'#ffd84d',10);ringFx(x,y,R*.6,'#ff4f9a',8);flashFx(x,y,R*1.4,'#ff8a2a',.35);sparks(x,y,30,'#ffd84d');if(S.opt.shake&&!RM){shake=14;zoom=.03}hstop(.07);A('boom',4);buzz(40);
 const d=tapD(lv('pick'))*novaM()*sbv('tap',1)*bossM()*8*(1+lv('bomb')*.5)*(1+(RV.bombd||0));for(const p of pieces.slice())if(Math.hypot(p.x-x,p.y-y)<R+p.r)damage(p,d,p.x,p.y,true,'bomb')}

function bolt(x1,y1,x2,y2,c,w,life,bg){const d=Math.hypot(x2-x1,y2-y1),n=Math.max(4,Math.floor(d/18)),nx=-(y2-y1)/(d||1),ny=(x2-x1)/(d||1),P=[];for(let i=0;i<=n;i++){const t=i/n,o=i&&i<n?(Math.random()-.5)*Math.min(60,d*.16)*Math.sin(Math.PI*t):0;P.push([x1+(x2-x1)*t+nx*o,y1+(y2-y1)*t+ny*o])}
 const B=[];if(d>80&&Math.random()<.7){const k=Math.floor(n*(.3+Math.random()*.4)),[bx,by]=P[k],a=Math.atan2(y2-y1,x2-x1)+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),L=d*(.15+Math.random()*.2);let px=bx,py=by;B.push([px,py]);for(let j=0;j<4;j++){px+=Math.cos(a)*L/4+(Math.random()-.5)*10;py+=Math.sin(a)*L/4+(Math.random()-.5)*10;B.push([px,py])}}
 bolts.push({P,B,c,w:w||2,t:0,life:life||.18,bg:!!bg});if(bolts.length>60)bolts.splice(0,bolts.length-60)}
function ufoDown(){const u=ufo;ufo=null;evPts('ufo',5);ufoNext=150+Math.random()*90;S.st.ufo++;ringFx(u.x,u.y,150,'#7dff3a',9);ringFx(u.x,u.y,90,'#ffffff',5);flashFx(u.x,u.y,200,'#7dff3a',.4);sparks(u.x,u.y,34,'#bfffa0');debris(u.x,u.y,16,true);if(S.opt.shake&&!RM)shake=14;hstop(.08);A('tnt');buzz(50);banner('UFO DOWN!');
 spawnGems(u.x,u.y,Math.max(baseGem(S.stage)*40*gemM(),recentG(.75))*(1+(RV.ufo||0)),10,0);if(Math.random()<.3){S.cores++;S.coresTotal++;float(u.x,u.y-40,'+1 STAR CORE','#ffd84d',30,1)}}
const aimOn=()=>!!S.iap['rocknova.aim']&&S.opt.aim!==false;
function aimFx(x1,y1,x2,y2){bolt(x1,y1,x2,y2,'#7dff3a',1.6,.12);ringFx(x1,y1,14,'#7dff3a',2)}
function hit(x,y){lookX=x;lookY=y;
 if(ufo&&Math.hypot(ufo.x-x,ufo.y-y)<48){ufo.hp--;ufo.fl=1;sparks(x,y,10,'#bfffa0');flashFx(x,y,50,'#ffffff',.12);A('hit',true,combo);axes.push({x,y,t:0,side:x>W/2?-1:1});if(ufo.hp<=0)ufoDown();else float(ufo.x,ufo.y-34,ufo.hp+' hits left','#7dff3a',18);return}
 for(let i=shower.length-1;i>=0;i--){const m=shower[i];if(Math.hypot(m.x-x,m.y-y)<m.r+20){shower.splice(i,1);evPts('met',1);ringFx(m.x,m.y,40,type.acc,4);sparks(m.x,m.y,12,type.acc);flashFx(m.x,m.y,50,'#ffffff',.14);spawnGems(m.x,m.y,baseGem(S.stage)*2.5*gemM(),3);S.st.shower++;A('zap');return}}
 if(comet&&Math.hypot(comet.x-x,comet.y-y)<46){cometHit();return}
 if(jack&&Math.hypot(jack.x-x,jack.y-y)<jack.r+26){jackHit();return}
 const aim=aimOn();if(aim&&hazards.length){let hb=null,hd=1e9;for(const h of hazards){const dd=Math.hypot(h.x-x,h.y-y);if(dd<hd){hd=dd;hb=h}}if(hd>=hb.r+18){aimFx(x,y,hb.x,hb.y);x=hb.x;y=hb.y}}
 for(let i=hazards.length-1;i>=0;i--){const h=hazards[i];if(Math.hypot(h.x-x,h.y-y)<h.r+18){hazards.splice(i,1);ringFx(h.x,h.y,h.r*2.4,'#ff8a2a',6);flashFx(h.x,h.y,h.r*3,'#ffb43d',.25);sparks(h.x,h.y,16,'#ffb43d');debris(h.x,h.y,8,true);float(h.x,h.y-h.r,'BLOCKED','#ffb43d',22,1);spawnGems(h.x,h.y,baseGem(S.stage)*2*gemM(),3);A('zap');S.st.haz++;bump('haz');return}}
 let best=null,bd=1e9;for(const p of pieces){const d=Math.hypot(p.x-x,p.y-y);if(d<p.r*1.2+10&&d/p.r<bd){bd=d/p.r;best=p}}
 if(!best&&aim&&pieces.length){for(const p of pieces){const d=Math.hypot(p.x-x,p.y-y)-p.r;if(d<bd){bd=d;best=p}}if(best){aimFx(x,y,best.x,best.y);x=best.x+(Math.random()-.5)*best.r*.6;y=best.y+(Math.random()-.5)*best.r*.6}}
 if(!best){ringFx(x,y,22,'#ffffff',2);A('whiff');return}
 combo++;comboT=1.5;S.st.taps++;if(combo>S.st.maxCombo)S.st.maxCombo=combo;bump('combo',combo);
 if([10,25,50,100,200,300,500].includes(combo)){const cc=combo>=50?'#ff4f9a':combo>=25?'#ff9a3d':'#ffd84d';floats.push({x:W/2,y:hudB+(PB-hudB)*.2,txt:TR(combo+' COMBO!'),c:cc,s:42,t:-.25,cr:1});ringFx(W/2,hudB+(PB-hudB)*.2,130,cc,5)}
 const crit=frenLeft>0||Math.random()<Math.min(.9,critC(lv('crit'))+sbv('crit',0)),mega=crit&&Math.random()<Math.min(.9,pe('mega')*.05);
 const d=tapD(lv('pick'))*novaM()*sbv('tap',1)*bossM()*(crit?critM(lv('critp'))+sbv('critp',0):1)*(mega?3:1)*comboMult()*(frenLeft>0?1.5:1);
 if(crit){S.st.crits++;bump('crit')}
 const bx=best.x,by=best.y;damage(best,d,x,y,crit,'tap');A('hit',crit,combo);tapBuzz(mega?2:crit?1:0);
 if(lv('chain')>0&&Math.random()<chainC(lv('chain'))){const tg=pieces.filter(q=>q!==best&&q.hp>0).sort((a,b)=>Math.hypot(a.x-bx,a.y-by)-Math.hypot(b.x-bx,b.y-by)).slice(0,chainN(lv('chain')));let fx=bx,fy=by;for(const q of tg){const qx=q.x,qy=q.y;bolt(fx,fy,qx,qy,'#ffd84d',2.4,.22);flashFx(qx,qy,40,'#fff0b0',.15);damage(q,d*.6,qx,qy,false,'chain');fx=qx;fy=qy}if(tg.length)A('zap')}axes.push({x,y,t:0,side:x>W/2?-1:1});if(axes.length>4)axes.shift();
 if(S.skin==='eternity'&&curSkin()){etH+=crit?60:18;sparks(x,y,crit?8:4,etC().glow)}
 if(mega){float(x,y-50,'MEGA!','#ff4f9a',34,1);ringFx(x,y,100,'#ff4f9a',7)}
 if(crit){if(S.opt.shake&&!RM)shake=Math.max(shake,mega?10:5);if(mega)hstop(.05)}
 if(frenLeft<=0){fren++;if(fren>=fNeed())startFrenzy()}
 taps++;if(lv('bomb')>0&&taps%bombN(lv('bomb'))===0)bomb(x,y)}
function cometHit(){const c=comet;comet=null;cometNext=(40+Math.random()*40)/luck()/(evt()==='comet'?3:1)/sbv('comet',1);ringFx(c.x,c.y,110,'#ffd84d',8);flashFx(c.x,c.y,160,'#ffd84d',.4);sparks(c.x,c.y,30,'#ffd84d');A('comet');buzz(30);hstop(.07);S.st.comets++;bump('comet');
 const r=Math.random();if(r<.45)startFrenzy(4);else if(r<.8){banner('GEM BURST!');spawnGems(c.x,c.y,Math.max(baseGem(S.stage)*60*gemM(),recentG(1)),10,2)}else{swarmT=15;banner('DRONE SWARM!')}}

function startNova(force){const g=novaGain();if((g<=0&&force!==true)||novaT>0)return;novaB={m:novaML(),g};novaT=3.4;clearing=true;clearT=0;bossT=0;hazards=[];ufo=null;shower=[];hole=null;orbit=null;
 for(const p of pieces){p.vx=p.vy=0;flashFx(p.x,p.y,p.r*2,'#ffffff',.3)}A('warp');buzz(40);if(S.opt.shake&&!RM)shake=6}
function novaBlast(){for(const p of pieces){debris(p.x,p.y,12,true);sparks(p.x,p.y,10,'#ffd84d')}pieces=[];
 const M=Math.max(W,H);ringFx(W/2,CY,M,'#ffd84d',18);ringFx(W/2,CY,M*.75,'#ffffff',14);ringFx(W/2,CY,M*.5,'#ff6fe0',10);ringFx(W/2,CY,M*.3,'#8fe9ff',8);flashFx(W/2,CY,M,'#ffe27a',1.4);sparks(W/2,CY,90,'#ffd84d');sparks(W/2,CY,60,'#ff9af0');debris(W/2,CY,40,true);
 flashA=1;hs=.25;banner('SUPERNOVA!');A('supernova');A('tnt');buzz(160);if(S.opt.shake&&!RM){shake=30;zoom=.09}}
function doNova(){if(testMode())try{localStorage.setItem(PNK(),JSON.stringify(S))}catch(e){}ttFree=false;ufo=null;shower=[];hole=null;orbit=null;stormT=0;overT=0;gemBoostT=0;showerT=0;const g=novaGain();S.rate=0;actG=0;rateT=0;S.cores+=g;S.coresTotal+=g;S.vgain=Math.max(S.vgain||0,g);S.st.novas++;if(S.st.novas===1)TK.once('nova1');S.gems=0;shown=0;S.ups={};if(nm(5)){S.ups.drone=8;S.ups.pick=10}else if(nm(1))S.ups.drone=3;if(nm(100)){S.ups.pick=100;S.ups.dpow=100}S.stage=startStage();S.runBest=S.stage;const hg=giveHS(1,S.stage);rushT=rushDur(pe('rush'));abCd.storm=abCd.over=abCd.nb=0;combo=0;fren=0;frenLeft=0;swarmT=0;gemsF=[];droneCd=[];prevDr=0;clearing=false;
 spawnStage();flashA=.8;aDirty=true;save('hard');novaSummary(g,hg)}
function novaSummary(g,hg){const n=S.st.novas,mb=novaB?novaB.m:0,ma=novaML();novaB=null;$('nsn').textContent='SUPERNOVA #'+fmt(n);$("nsm").textContent=`${dmgB(mb)} → ${dmgB(ma)}`;
 $('nsr').textContent='Stage '+S.stage+(hg?' · '+fmt(hg)+' gems':'');$('nsu').textContent=`×${nm(1000)?10:5} damage for ${Math.round(rushT)}s`;
 const nw=NOVA_MS.filter(m=>m.n===n),nx=NOVA_MS.find(m=>m.n>n);
 $('nsms').innerHTML=nw.map(m=>`<div class="nsnew">${msIco(m,'ns-')}<div><small>MILESTONE UNLOCKED</small><b>${m.t}</b><span>${m.d}</span></div></div>`).join('')+(nx?`<p class="note"><span>Next milestone at Supernova #${nx.n}:</span> <span>${nx.t}</span></p>`:'<p class="note">Every milestone unlocked. Legend.</p>');
 nsAdG=g;nsMb=mb;$('nsad').hidden=!(vOn()&&g>=1);$('nsad').innerHTML=vIc()+vT('Watch a video: double it (+'+fmt(g)+')');
 $('ns').hidden=false;$('nsg').textContent='0';nsAnim={g,t:0};
 if(nw.length){A('trophy');nmsKey=-1}}

/* ---------- input ---------- */
function startGame(){if(!titleOn)return;titleOn=false;TK.start();try{const g=CGS();if(g){g.game.loadingStop();g.game.gameplayStart();const mu=()=>{try{if(g.game.settings&&g.game.settings.muteAudio)A('setMuted',true);else A('setMuted',!!S.opt.muted)}catch(e){}};mu();try{g.game.addSettingsChangeListener(mu)}catch(e){}}}catch(e){}$('title').classList.add('off');setTimeout(()=>{$('title').style.display='none'},700);audioOn();if(ADS.native()||LP.on())setTimeout(()=>ADS.att().then(()=>adAsk()).then(()=>{LP.start();if(ADS.native())ADS.init();acFirst()},()=>acFirst()),900);else setTimeout(acFirst,700);if(offEarn>0)$('wb').hidden=false;else checkDaily();if(autoRef){const c=autoRef;autoRef=0;setTimeout(()=>toast('Auto smasher is now Power taps. You got your '+fmt(c)+' Star Cores back.'),2500)}if(dlPend)setTimeout(dlRun,1800)}
/* ---------- deep links: rocknova://event/<slug> (App Store In-App Event cards) ---------- */
const DL_EV={'meteor-storm':'met',met:'met','gold-rush':'gold',gold:'gold','boss-blitz':'boss',boss:'boss','ufo-invasion':'ufo',ufo:'ufo','weekend-gem-rush':'rush','gem-rush':'rush',rush:'rush','comet-night':'comet',comet:'comet'};
let dlPend=null,dlLast='',dlLastT=0;
function dlParse(u){try{const m=/^rocknova:\/\/+([^?#]*)/i.exec(String(u||'').trim());if(!m)return null;const p=m[1].toLowerCase().split('/').filter(Boolean);if(p[0]==='event'&&p[1])return {ev:DL_EV[p[1]]||''};return {}}catch(e){return null}}
function dlOpen(u){const d=dlParse(u);if(!d)return;const t=Date.now();if(u===dlLast&&t-dlLastT<4000)return;dlLast=u;dlLastT=t;dlPend=d;if(!titleOn)dlRun()}
function dlRun(){const d=dlPend;dlPend=null;if(!d||!d.ev||titleOn)return;
 if(d.ev==='rush'||d.ev==='comet'){if(evt()===d.ev)toast(d.ev==='rush'?'Weekend Gem Rush ×2':'Comet Night (Wednesday)');return}
 const tb=document.querySelector('.tab[data-tab=quest]');if(tb&&!tb.hidden){qDirty=true;openPanel('quest')}}
(function(){const P=NP().App;if(!P)return;try{const r=P.addListener('appUrlOpen',e=>dlOpen(e&&e.url));if(r&&r.catch)r.catch(()=>{})}catch(e){}
 try{const r=P.getLaunchUrl();if(r&&r.then)r.then(x=>{if(x&&x.url)dlOpen(x.url)}).catch(()=>{})}catch(e){}})();
window.__dl=dlOpen;
const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
let dlN=0;const dayGem=i=>Math.max(baseGem(Math.max(S.stage,5))*25*i*gemM(),recentG(i));
function checkDaily(){if(S.smashed<1&&S.tut<3)return;const k=dayKey();if(S.login.last===k)return;const y=new Date();y.setDate(y.getDate()-1);dlN=S.login.last===dk(y)?S.login.streak+1:1;const d=(dlN-1)%7+1;
 $('dlstreak').textContent=dlN>1?`${dlN} day streak!`:'Day 1';
 $('days').innerHTML=[1,2,3,4,5,6,7].map(i=>`<div class="day${i<d?' got':''}${i===d?' now':''}">Day ${i}<svg><use href="#${i===7?'core':'gm'}"/></svg><b>${i===7?coreR(2,.03)+' cores':fmt(dayGem(i))}</b></div>`).join('');
 $('dl').hidden=false}
$('dlok').addEventListener('click',()=>{A('init');const d=(dlN-1)%7+1;if(d===7){const c=coreR(2,.03);S.cores+=c;S.coresTotal+=c;toast('+'+c+' Star Cores!')}else spawnGems(W/2,CY,dayGem(d),10);S.login={last:dayKey(),streak:dlN};$('dl').hidden=true;A('trophy');flashA=.25;save()});
function audioOn(){A('init');A('setVolumes',{music:S.opt.music/100,sfx:S.opt.sfx/100});A('setMuted',!!S.opt.muted);A('setZone',Math.max(0,curZone)%8);A('startMusic');inten=-1}
stage.addEventListener('pointerdown',e=>{if(e.target.closest('.mute')||e.target.closest('.ab'))return;e.preventDefault();if(titleOn){startGame();A('fanfare');return}if(intro){if(performance.now()-intro.at<900)return;intro=null}A('init');const b=stageR||stage.getBoundingClientRect();hit(e.clientX-b.left,e.clientY-b.top)});
stage.addEventListener('contextmenu',e=>e.preventDefault());
const SPK='<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4Z" fill="currentColor"/>';
const muteIco=()=>{$('mute').innerHTML=SPK+(S.opt.muted?'<path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':'<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>');$('mute').setAttribute('aria-label',S.opt.muted?'Unmute sound':'Mute sound')};
$('mute').addEventListener('click',()=>{S.opt.muted=!S.opt.muted;A('init');A('setMuted',S.opt.muted);muteIco();save()});
function collectOff(){audioOn();$('wb').hidden=true;if(offEarn>0){S.gems+=offEarn;S.total+=offEarn;shown=Math.max(0,S.gems-offEarn);spawnGems(W/2,CY,1e-9,10);ringFx(W/2,CY,160,'#5ff2d6',8);A('fanfare');offEarn=0;save()}checkDaily()}
$('wbok').addEventListener('click',collectOff);
$('wbad').addEventListener('click',async()=>{audioOn();if(offEarn<=0||adBusy)return;const base=offEarn;const used=await watchAd(()=>{offEarn=base*2;toast('Haul doubled!')},()=>{offEarn=base*1.5});if(used)collectOff()});

const droneCount=()=>titleOn?0:lv('drone')+(swarmT>0?6:0);
function dronePos(i,n,t){const ring=i<20?0:i<40?1:2,rn=Math.min(20,n-ring*20),k=i-ring*20,a=(ring%2?-t*.9:t*.7)+k/rn*6.28+ring*.3,R=Math.min(W,PB-hudB)*(.46-ring*.1),x=W/2+Math.cos(a)*R,y=CY+Math.sin(a)*R*.85;return{x,y,ang:Math.atan2(CY-y,W/2-x)}}

/* ---------- update ---------- */
let gemT={x:30,y:30},hudB=60,VIS=0,PB=400,CY=208;
function update(dt,t){
 if(novaT>0){const pv=novaT;novaT-=dt;if(novaT>1.5){const k=Math.min(1,dt*(1.5+(3.4-novaT)*2.2));for(const p of pieces){p.x+=(W/2-p.x)*k;p.y+=(CY-p.y)*k;p.r*=Math.exp(-dt*1.1);p.vx=p.vy=0;p.rot=(p.rot||0)+dt*8}
   if(Math.random()<.8){const a=Math.random()*6.283,r=Math.max(W,H)*.6;glowP(W/2+Math.cos(a)*r,CY+Math.sin(a)*r,-Math.cos(a)*r*1.6,-Math.sin(a)*r*1.6,10+Math.random()*14,Math.random()<.5?'#ffd84d':'#ff9af0',.6)}if(S.opt.shake&&!RM)shake=Math.max(shake,(3.4-novaT)*5)}
  if(pv>1.5&&novaT<=1.5)novaBlast();if(novaT<=0)doNova()}
 if(nsAnim){nsAnim.t+=dt;const k=Math.min(1,nsAnim.t/1.1);$('nsg').textContent=fmt(Math.round(nsAnim.g*(1-Math.pow(1-k,3))));if(k>=1)nsAnim=null}
 {const lv0=!titleOn&&!adBusy&&!ofrOpen&&!clearing&&$('ns').hidden&&$('nx').hidden&&$('nc').hidden,run0=!titleOn&&!adBusy&&!ofrOpen&&novaT<=0&&$('ns').hidden&&$('nx').hidden&&$('nc').hidden;if(gemBoostT>0&&run0)gemBoostT=Math.max(0,gemBoostT-dt);
  {const gp=$('gbp'),gs=gemBoostT>0&&!titleOn?'Gem boost ×2 · '+Math.ceil(gemBoostT)+'s':'';if(gp.dataset.s!==gs){gp.dataset.s=gs;gp.textContent=gs;gp.hidden=!gs}}if(rushT>0&&lv0){rushT-=dt;if(rushT<=0){rushT=0;toast('Nova Rush over. Keep smashing!')}}
  adHud();
  {const jp=$('jkp'),js=jackT>0&&!titleOn?'JACKPOT ×7 · '+Math.ceil(jackT)+'s':'';if(jp.dataset.s!==js){jp.dataset.s=js;jp.textContent=js;jp.hidden=!js}}
  const rp=$('rushp'),rs=rushT>0&&!titleOn?'NOVA RUSH ×'+(nm(1000)?10:5)+' · '+Math.ceil(rushT)+'s':'';if(rp.dataset.s!==rs){rp.dataset.s=rs;rp.textContent=rs;rp.hidden=!rs}
  }
 if(clearT>0){clearT-=dt;if(clearT<=0&&clearing&&novaT<=0)spawnStage()}
 const act=!titleOn&&!adBusy&&!ofrOpen&&$('wb').hidden&&$('dl').hidden&&$('tb').hidden&&$('nx').hidden&&$('ns').hidden&&$('nc').hidden&&$('acm').hidden,live=act&&!clearing,bossLive=live&&!navOpen;
 /* recent gem income (gems per minute of play); the clock stops while a pop-up or video is up */
 if(act&&novaT<=0&&dt>0){rateT+=dt;if(rateT>=5){const inst=actG/rateT*60;S.rate=isFinite(inst)?Math.min(1e300,S.rate>0?S.rate*.96+inst*.04:inst):S.rate||0;actG=0;rateT=0}}
 if(bossT>0&&bossLive){bossT-=dt;if(bossT<=0){for(const p of pieces){debris(p.x,p.y,8,true);smoke(p.x,p.y,4,p.r)}pieces=[];hazards=[];clearing=true;banner('ESCAPED!');S.stage=Math.max(1,S.stage-1);clearT=1.2;toast('The boss got away. Upgrade and try again.');offerStart('boss')}}
 if(bossT>0&&bossLive){const b=pieces.find(p=>p.cls===4)||pieces[0];if(b){hazT-=dt;if(hazT<=0){const loop=Math.floor((S.stage-1)/40);hazT=Math.max(1.5,4.2-loop*.3-zone(S.stage)*.1)+Math.random()*1.2;hazards.push({x:b.x,y:b.y,sx:b.x,sy:b.y,tx:W*(.15+Math.random()*.7),ty:hudB+(PB-hudB)*(.2+Math.random()*.6),t:0,dur:2.6,r:10});ringFx(b.x,b.y,b.r*1.3,'#ff2a3a',4)}}}
 for(let i=hazards.length-1;i>=0;i--){const h=hazards[i];if(!bossLive)break;h.t+=dt;const k=Math.min(1,h.t/h.dur),e=1-(1-k)*(1-k);h.x=h.sx+(h.tx-h.sx)*e;h.y=h.sy+(h.ty-h.sy)*e;h.r=10+34*k*k;if(Math.random()<.5)glowP(h.x,h.y,(Math.random()-.5)*30,(Math.random()-.5)*30,h.r*.8,'#ff6a1f',.35);
  if(k>=1){hazards.splice(i,1);crackScreen(h.x,h.y);if(S.opt.shake&&!RM){shake=18;zoom=.04}flashR=.55;hstop(.08);bossT=Math.max(.5,bossT-2);float(h.x,h.y,'-2s','#ff2a3a',34,1);A('hazard');buzz(80)}}
 for(let i=scr.length-1;i>=0;i--){scr[i].t+=dt;if(scr[i].t>2.2)scr.splice(i,1)}
 jackUpd(dt,live);
 if(live){comboT-=dt;if(comboT<=0)combo=0}
 if(live){if(frenLeft>0)frenLeft-=dt;if(swarmT>0)swarmT-=dt}
 shake*=Math.exp(-dt*10);zoom*=Math.exp(-dt*9);flashA*=Math.exp(-dt*5);flashR*=Math.exp(-dt*5);
 warp+=(((clearing&&clearT>0)||novaT>0?1:0)-warp)*Math.min(1,dt*5);
 if(warp>.01){const M=Math.max(W,H);for(const s of warpS){s.d+=s.v*dt*(60+warp*1500);if(s.d>M*.8)s.d=Math.random()*30}}
 for(let i=axes.length-1;i>=0;i--){axes[i].t+=dt;if(axes[i].t>.32)axes.splice(i,1)}
 for(const p of pieces){if(p.anchor){p.vx+=(W/2-p.x)*30*dt;p.vy+=(CY-p.y)*30*dt;p.vx*=Math.exp(-6*dt);p.vy*=Math.exp(-6*dt)}else{/* drift freely, but anything flung faster than cruise speed slows down fast and never passes the cap */const sp=Math.hypot(p.vx,p.vy),cru=Math.max(150,Math.min(W,H)*.38),cap=cru*1.8,f=Math.exp(-(sp>cru?2.4:.35)*dt),k=sp*f>cap?cap/sp:f;p.vx*=k;p.vy*=k}
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.flash*=Math.exp(-dt*12);p.punch*=Math.exp(-dt*14);p.spawn=Math.min(1,p.spawn+dt*3);
  const top=Math.max(60,hudB)+p.r*.55,bot=PB-44-p.r*.1;if(p.x<p.r){p.x=p.r;p.vx=Math.abs(p.vx)*.72}if(p.x>W-p.r){p.x=W-p.r;p.vx=-Math.abs(p.vx)*.72}if(p.y<top){p.y=top;p.vy=Math.abs(p.vy)*.72}if(p.y>bot-p.r){p.y=bot-p.r;p.vy=-Math.abs(p.vy)*.72}
  if(type.emb&&Math.random()<dt*(2+p.cls*2)*Q){const a=Math.random()*6.28,d=Math.random()*p.r*.8;glowP(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,(Math.random()-.5)*20,-30-Math.random()*40,6+Math.random()*6,type.emb,1+Math.random()*.6)}
  const gl=(type.glint||0)+(p.v==='gold'?3:0)+(p.v==='chest'?2.5:0)+(p.v==='rainbow'?4:0);if(gl&&Math.random()<dt*gl*(1+p.cls)){const a=Math.random()*6.28,d=Math.random()*p.r*.7;twinkle(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,8+p.r*.15)}
  if(p.v==='tnt'&&Math.random()<dt*8)glowP(p.x,p.y-p.r*.5,(Math.random()-.5)*30,-40,5,'#ffb43d',.4);
  if(p.gm.length&&Math.random()<dt*1.2){const g=p.gm[Math.floor(Math.random()*p.gm.length)],co=Math.cos(p.rot),si=Math.sin(p.rot);twinkle(p.x+(g.x*co-g.y*si)*p.r,p.y+(g.x*si+g.y*co)*p.r,10+p.r*.1)}}
 const n=droneCount();crowdK=Math.min(1,16/Math.max(1,n));while(droneCd.length<n)droneCd.push(Math.random()*.8);droneCd.length=n;
 if(n>prevDr){for(let i=prevDr;i<n;i++){const d=dronePos(i,n,t);flashFx(d.x,d.y,46,i>=lv('drone')?'#ffd84d':'#ff6fd8',.45);ringFx(d.x,d.y,44,'#ffffff',3)}}prevDr=n;
 for(let i=0;i<n;i++){droneCd[i]-=dt;if(droneCd[i]<=0&&pieces.length&&live){droneCd[i]=overT>0?.2:.8;const p=pieces[Math.floor(Math.random()*pieces.length)],d=dronePos(i,n,t),dl=Math.hypot(d.x-p.x,d.y-p.y)||1,hx=p.x+(d.x-p.x)/dl*p.r*.8,hy=p.y+(d.y-p.y)/dl*p.r*.8;
  lasers.push({x1:d.x,y1:d.y,x2:hx,y2:hy,t:.14,c:overT>0?'#ffb43d':i>=lv('drone')?'#ffd84d':'#ff6fd8',w:overT>0?2:1});if(Math.random()<crowdK)flashFx(hx,hy,22,'#ffd0f0',.12);if(t-lastLaserSnd>.07){lastLaserSnd=t;A('laser')}damage(p,droneD(lv('dpow'))*novaM()*sbv('drone',1)*bossM()*(frenLeft>0?2:1),hx,hy,false,'drone')}}

 /* abilities, encounters and upgrade effects */
 if(live){for(const k in abCd)if(abCd[k]>0)abCd[k]=Math.max(0,abCd[k]-dt);if(overT>0)overT-=dt}
 if(stormT>0&&live){stormT-=dt;stormAcc+=dt;while(stormAcc>.12&&pieces.length){stormAcc-=.12;const p=pieces[Math.floor(Math.random()*pieces.length)],px=p.x,py=p.y;bolt(px+(Math.random()-.5)*140,-20,px,py,'#e0a0ff',3,.24);flashFx(px,py,60,'#f0d0ff',.15);if(Math.random()<.35)A('zap');damage(p,tapD(lv('pick'))*novaM()*sbv('tap',1)*bossM()*2.5,px,py,false,'storm')}if(S.opt.shake&&!RM)shake=Math.max(shake,3);if(Math.random()<.06)flashA=Math.max(flashA,.22)}
 if(lv('orbit')>0&&live&&pieces.length&&!orbit){orbitCd-=dt;if(orbitCd<=0){orbit={p:pieces.reduce((a,b)=>b.r>a.r?b:a),t:0};A('laser')}}
 if(orbit&&live){orbit.t+=dt;if(!orbit.hit){if(!pieces.includes(orbit.p))orbit.p=pieces[0]||null;if(!orbit.p)orbit=null;else if(orbit.t>=.75){const q=orbit.p;orbit.hit=1;orbit.x=q.x;orbit.y=q.y;ringFx(q.x,q.y,q.r*2.6,'#ff4f6a',10);ringFx(q.x,q.y,q.r*1.6,'#ffffff',6);flashFx(q.x,q.y,q.r*3.5,'#ff7a8a',.4);sparks(q.x,q.y,30,'#ffb0bd');debris(q.x,q.y,14,true);if(S.opt.shake&&!RM){shake=16;zoom=.03}hstop(.07);A('boom',3);buzz(40);damage(q,tapD(lv('pick'))*novaM()*sbv('tap',1)*bossM()*15*(1+.25*lv('orbit')),q.x,q.y,true,'orbit')}}if(orbit&&orbit.t>1.3){orbit=null;orbitCd=orbitT(lv('orbit'))}}
 if(lv('hole')>0&&live&&!hole&&pieces.length&&!clearing){holeCd-=dt;if(holeCd<=0){hole={x:W*(.25+Math.random()*.5),y:hudB+(PB-hudB)*(.3+Math.random()*.4),t:0,dur:6,r:Math.min(W,PB-hudB)*.1,acc:0};banner('BLACK HOLE!');A('warp')}}
 if(hole&&live){hole.t+=dt;const k=Math.min(1,hole.t/.5)*Math.max(0,Math.min(1,(hole.dur-hole.t)/.5));for(const p of pieces){const dx=hole.x-p.x,dy=hole.y-p.y,dd=Math.hypot(dx,dy)||1,f=(p.anchor?70:460)*k/(1+dd/220);p.vx+=dx/dd*f*dt;p.vy+=dy/dd*f*dt}
  hole.acc+=dt;if(hole.acc>.25){hole.acc-=.25;for(const p of pieces.slice()){if(Math.hypot(hole.x-p.x,hole.y-p.y)<hole.r*3+p.r)damage(p,tapD(lv('pick'))*novaM()*sbv('tap',1)*bossM()*1.2*(1+.3*lv('hole')),p.x,p.y,false,'hole')}}
  if(Math.random()<.7*Q){const a=Math.random()*6.28,d0=hole.r*(2+Math.random()*1.5);glowP(hole.x+Math.cos(a)*d0,hole.y+Math.sin(a)*d0,-Math.cos(a)*d0*1.6-Math.sin(a)*80,-Math.sin(a)*d0*1.6+Math.cos(a)*80,6+Math.random()*5,Math.random()<.5?'#b48bff':'#ffb43d',.6)}
  if(hole.t>=hole.dur){ringFx(hole.x,hole.y,hole.r*4,'#b48bff',8);hole=null;holeCd=holeT(lv('hole'))}}
 if(live&&!ufo&&S.best>=6&&!isBoss(S.stage)){ufoNext-=dt*(evIs('ufo')?3:1);if(ufoNext<=0){const l=Math.random()<.5,sx=l?-70:W+70;ufo={x:sx,y:hudB+10,sx,sy:hudB+10,hx:W*(.25+Math.random()*.5),hy:hudB+40+(PB-hudB)*.1,st:'in',t:0,hp:6,max:6,fl:0};banner('UFO!');A('comet')}}
 if(ufo&&live){ufo.t+=dt;ufo.fl*=Math.exp(-dt*10);if(ufo.st==='in'){const k=Math.min(1,ufo.t/1.4),e=1-Math.pow(1-k,3);ufo.x=ufo.sx+(ufo.hx-ufo.sx)*e;ufo.y=ufo.sy+(ufo.hy-ufo.sy)*e;if(k>=1){ufo.st='hover';ufo.t=0}}else if(ufo.st==='hover'){ufo.x=ufo.hx+Math.sin(ufo.t*1.6)*45;ufo.y=ufo.hy+Math.sin(ufo.t*3.1)*8;if(ufo.t>8){ufo.st='out';ufo.t=0}}else{ufo.y-=280*dt;ufo.x+=Math.sin(ufo.t*6)*4;if(ufo.y<-90){ufo=null;ufoNext=150+Math.random()*90;toast('The UFO got away!')}}}
 if(live&&S.best>=4&&!isBoss(S.stage)&&showerT<=0){showerNext-=dt*(evIs('met')?1.5:1);if(showerNext<=0){showerT=8;showerNext=160+Math.random()*90;banner(snowy()?'SNOWBALL STORM!':'METEOR SHOWER!')}}
 if(showerT>0&&live){showerT-=dt;showerAcc+=dt;while(showerAcc>.28){showerAcc-=.28;const l=Math.random()<.5;shower.push({x:l?-20:W+20,y:hudB+Math.random()*(PB-hudB)*.45,vx:(l?1:-1)*(160+Math.random()*120),vy:110+Math.random()*120,r:9+Math.random()*6,t:0})}}
 for(let i=shower.length-1;i>=0;i--){const m=shower[i];if(live){m.x+=m.vx*dt;m.y+=m.vy*dt;m.t+=dt;if(Math.random()<.5*Q)glowP(m.x,m.y,-m.vx*.1,-m.vy*.1,m.r*.9,type.acc,.35)}if(m.x<-60||m.x>W+60||m.y>PB+40)shower.splice(i,1)}
 if(type.storm&&live){bgBoltT-=dt;if(bgBoltT<=0){bgBoltT=1.5+Math.random()*3.5;const x=Math.random()*W;bolt(x,-10,x+(Math.random()-.5)*140,hudB+Math.random()*(PB-hudB)*.7,'#bfe9ff',2.2,.32,true);flashA=Math.max(flashA,.1)}}
 for(let i=bolts.length-1;i>=0;i--){bolts[i].t+=dt;if(bolts[i].t>bolts[i].life)bolts.splice(i,1)}
 for(let i=lasers.length-1;i>=0;i--){lasers[i].t-=dt;if(lasers[i].t<=0)lasers.splice(i,1)}
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t+=dt;if(q.t>q.life){parts.splice(i,1);continue}if(q.k==='deb'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=140*dt;q.vx*=Math.exp(-1.5*dt);q.rot+=q.vr*dt}else if(q.k==='spk'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=Math.exp(-5*dt);q.vy*=Math.exp(-5*dt)}else if(q.k==='smk'||q.k==='gl'){q.x+=q.vx*dt;q.y+=q.vy*dt}}
 if(parts.length>550)parts.splice(0,parts.length-550);
 for(let i=floats.length-1;i>=0;i--){floats[i].t+=dt;if(floats[i].t>.85)floats.splice(i,1)}
 if(floats.length>40)floats.splice(0,floats.length-40);
 for(let i=gemsF.length-1;i>=0;i--){const g=gemsF[i];g.t+=dt;if(g.t<.35){g.x+=g.vx*dt;g.y+=g.vy*dt;g.vx*=Math.exp(-5*dt);g.vy*=Math.exp(-5*dt);g.sx=g.x;g.sy=g.y}
  else{const k=Math.min(1,(g.t-.35)/.4),e=k*k;g.x=g.sx+(gemT.x-g.sx)*e;g.y=g.sy+(gemT.y-g.sy)*e-Math.sin(k*3.14)*40;if(Q>.8&&gemsF.length<40&&Math.random()<.4)glowP(g.x,g.y,0,0,10,GEMS[g.c][0],.3);
   if(k>=1){S.gems=Math.min(1e300,S.gems+g.val);S.total=Math.min(1e300,S.total+g.val);A('ping');gemsF.splice(i,1);const c=$('gemc'),gc=GEMS[g.c][0];if(c._gc!==gc){c.style.setProperty('--gc',gc);c._gc=gc}if(!c.t){c.classList.add('pop');c.t=setTimeout(()=>{c.classList.remove('pop');c.t=0},90)}}}}
 if(live){cometNext-=dt;if(!comet&&cometNext<=0){const l=Math.random()<.5;comet={x:l?-30:W+30,y:hudB+(PB-hudB)*(.1+Math.random()*.45),vx:(l?1:-1)*W/4.5,vy:(Math.random()-.5)*30}}}
 if(comet&&live){comet.x+=comet.vx*dt;comet.y+=comet.vy*dt;for(let j=0;j<2;j++)glowP(comet.x,comet.y+(Math.random()-.5)*10,-comet.vx*.15+(Math.random()-.5)*30,(Math.random()-.5)*30,14+Math.random()*12,Math.random()<.5?'#ffd84d':'#ff4f9a',.5);if(comet.x<-60||comet.x>W+60){comet=null;cometNext=(40+Math.random()*40)/luck()/(evt()==='comet'?3:1)/sbv('comet',1)}}
 const sp=frenLeft>0?4:1+warp*20;for(const d of dust){d.x-=d.z*12*sp*dt;if(d.x<0){d.x=W;d.y=Math.random()*H}}
 for(const f of far){f.x-=f.v*dt;f.rot+=f.vr*dt;if(f.x<-f.r*2){f.x=W+f.r*2;f.y=H*(.15+Math.random()*.75)}}
 shootNext-=dt;if(!shoot&&shootNext<=0){shoot={x:Math.random()*W,y:Math.random()*H*.4,vx:-(300+Math.random()*300),vy:120+Math.random()*120,t:0}}
 if(shoot){shoot.t+=dt;shoot.x+=shoot.vx*dt;shoot.y+=shoot.vy*dt;if(shoot.t>.9){shoot=null;shootNext=5+Math.random()*8}}
}

/* ---------- draw ---------- */
function drawBolts(bg){cx.lineCap='round';cx.lineJoin='round';for(const b of bolts){if(b.bg!==bg)continue;const a=1-b.t/b.life;for(const[L,wm]of[[b.P,1],[b.B,.6]]){if(L.length<2)continue;cx.beginPath();L.forEach(([x,y],j)=>j?cx.lineTo(x,y):cx.moveTo(x,y));cx.globalAlpha=a*.4;cx.strokeStyle=b.c;cx.lineWidth=b.w*4.5*wm;cx.stroke();cx.globalAlpha=a;cx.strokeStyle='#ffffff';cx.lineWidth=b.w*wm;cx.stroke()}}cx.globalAlpha=1}
function drawHole(t){const h=hole,k=Math.min(1,h.t/.5)*Math.max(0,Math.min(1,(h.dur-h.t)/.5)),R=h.r*(.5+.5*k);cx.globalCompositeOperation='lighter';cx.globalAlpha=.8*k;cx.drawImage(glow('#7a3dff'),h.x-R*4,h.y-R*4,R*8,R*8);cx.drawImage(glow('#ff8a2a'),h.x-R*2.2,h.y-R*2.2,R*4.4,R*4.4);cx.lineCap='round';
 for(let i=0;i<6;i++){cx.globalAlpha=.75*k;cx.strokeStyle=i%2?'#ffb43d':'#b48bff';cx.lineWidth=3-i*.3;cx.beginPath();cx.arc(h.x,h.y,R*(1.15+i*.2),t*(2.4-i*.2)+i,t*(2.4-i*.2)+i+2.3);cx.stroke()}
 cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.fillStyle='#000000';cx.beginPath();cx.arc(h.x,h.y,R*.85,0,7);cx.fill();cx.strokeStyle='#ffb43d';cx.lineWidth=2;cx.stroke()}
function drawOrbitAim(t){const o=orbit;if(!o||o.hit||!o.p)return;const p=o.p,k=Math.min(1,o.t/.75),R=p.r*(1.7-.6*k);cx.strokeStyle=`rgba(255,42,58,${.6+.4*Math.sin(t*30)})`;cx.lineWidth=3;cx.beginPath();cx.arc(p.x,p.y,R,0,7);cx.stroke();for(let i=0;i<4;i++){const a=i*1.5708+t*3;cx.beginPath();cx.moveTo(p.x+Math.cos(a)*(R-10),p.y+Math.sin(a)*(R-10));cx.lineTo(p.x+Math.cos(a)*(R+12),p.y+Math.sin(a)*(R+12));cx.stroke()}
 cx.globalCompositeOperation='lighter';cx.globalAlpha=.25*k;cx.fillStyle='#ff4f6a';cx.fillRect(p.x-3,0,6,p.y);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
function drawOrbitBeam(){const o=orbit;if(!o||!o.hit)return;const a=Math.max(0,1-(o.t-.75)/.55),w=46*a+8;const g=cx.createLinearGradient(o.x-w,0,o.x+w,0);g.addColorStop(0,'rgba(255,79,106,0)');g.addColorStop(.35,'rgba(255,79,106,.8)');g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(.65,'rgba(255,79,106,.8)');g.addColorStop(1,'rgba(255,79,106,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.fillRect(o.x-w,-20,w*2,o.y+20);cx.drawImage(glow('#ff7a8a'),o.x-w*3,o.y-w*3,w*6,w*6);cx.globalAlpha=1}
function drawUfo(t){const u=ufo;cx.save();cx.translate(u.x,u.y);
 if(u.st==='hover'){cx.globalCompositeOperation='lighter';const g=cx.createLinearGradient(0,6,0,170);g.addColorStop(0,`rgba(125,255,58,${.35+.1*Math.sin(t*20)})`);g.addColorStop(1,'rgba(125,255,58,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(-14,8);cx.lineTo(14,8);cx.lineTo(54,170);cx.lineTo(-54,170);cx.closePath();cx.fill();cx.globalCompositeOperation='source-over'}
 cx.globalCompositeOperation='lighter';cx.globalAlpha=.6;cx.drawImage(glow('#7dff3a'),-46,-30,92,60);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 const dg=cx.createLinearGradient(0,-24,0,0);dg.addColorStop(0,'#e8fbff');dg.addColorStop(1,'#5fb8ff');cx.fillStyle=dg;cx.strokeStyle='#05060c';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,-4,15,16,0,Math.PI,0);cx.fill();cx.stroke();
 cx.fillStyle='#7dff3a';cx.beginPath();cx.ellipse(0,-9,6,7,0,0,7);cx.fill();cx.fillStyle='#05060c';cx.beginPath();cx.ellipse(-2.4,-10,1.8,2.6,-.3,0,7);cx.ellipse(2.4,-10,1.8,2.6,.3,0,7);cx.fill();
 const bg=cx.createLinearGradient(0,-8,0,10);bg.addColorStop(0,'#fff7f2');bg.addColorStop(.5,'#c89aab');bg.addColorStop(1,'#5a3b4c');cx.fillStyle=bg;cx.beginPath();cx.ellipse(0,2,38,11,0,0,7);cx.fill();cx.stroke();
 for(let i=0;i<7;i++){const a=i/6*Math.PI,lx=Math.cos(a)*30,on=(Math.floor(t*8)+i)%3===0;cx.fillStyle=on?'#ffd84d':'#ff4f9a';cx.beginPath();cx.arc(lx,4+Math.sin(a)*1.5,2.6,0,7);cx.fill()}
 if(u.fl>.05){cx.globalAlpha=u.fl*.8;cx.fillStyle='#ffffff';cx.beginPath();cx.ellipse(0,0,40,20,0,0,7);cx.fill();cx.globalAlpha=1}
 for(let i=0;i<u.max;i++){cx.fillStyle=i<u.hp?'#7dff3a':'rgba(255,255,255,.2)';cx.fillRect(-21+i*7.3,-34,5.5,4)}
 cx.restore()}
function drawShower(){const sn=snowy();for(const m of shower){if(sn){const sp=Math.hypot(m.vx,m.vy)||1,ux=m.vx/sp,uy=m.vy/sp;cx.fillStyle='#ffffff';for(let i=1;i<=5;i++){const d=i*m.r*.9,w=Math.sin(m.t*9+i*1.7)*m.r*.35;cx.globalAlpha=.55-i*.09;cx.beginPath();cx.arc(m.x-ux*d-uy*w,m.y-uy*d+ux*w,m.r*(.34-i*.04),0,7);cx.fill()}cx.globalAlpha=1}cx.fillStyle=type.chip[1];cx.strokeStyle='#05060c';cx.lineWidth=2;cx.beginPath();cx.arc(m.x,m.y,m.r,0,7);cx.fill();cx.stroke();cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.arc(m.x-m.r*.3,m.y-m.r*.3,m.r*.3,0,7);cx.fill()}}
function drawNovaCore(){if(novaT<=1.5)return;const k=(3.4-novaT)/1.9,r=30+k*k*170,pu=1+Math.sin(performance.now()/60)*.08;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.9;cx.drawImage(glow('#ffd84d'),W/2-r*pu,CY-r*pu,r*2*pu,r*2*pu);cx.globalAlpha=.7;cx.drawImage(glow('#ff6fe0'),W/2-r*1.6,CY-r*1.6,r*3.2,r*3.2);cx.globalAlpha=1;cx.drawImage(glow('#ffffff'),W/2-r*.45,CY-r*.45,r*.9,r*.9);cx.restore()}
function draw(t){
 cx.save();const zz=1+zoom;cx.translate(W/2,H/2);cx.scale(zz,zz);cx.translate(-W/2,-H/2);if(shake>.3)cx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 if(bgc){if(neb2&&Q>.8){const off=Math.round(((t*6)%W)*2)/2;if(!bgm||bgm.width!==bgc.width||bgm.height!==bgc.height){bgm=mkc(bgc.width,bgc.height);bgmK=-1}if(bgmK!==off||bgmS!==bgc||bgmN!==neb2){bgmK=off;bgmS=bgc;bgmN=neb2;const g=bgm.getContext('2d');g.setTransform(bgc.width/W,0,0,bgc.height/H,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(bgc,0,0,W,H);g.globalCompositeOperation=LOOK==='classic'?'lighter':'source-over';g.drawImage(neb2,-off,0,W,H);g.drawImage(neb2,W-off,0,W,H);g.globalCompositeOperation='source-over'}cx.drawImage(bgm,0,0,W,H)}else cx.drawImage(bgc,0,0,W,H)}
 for(const f of far){cx.save();cx.translate(f.x,f.y);cx.beginPath();f.p.forEach((m,i)=>{const a=i/f.p.length*6.28+f.rot,x=Math.cos(a)*f.r*m,y=Math.sin(a)*f.r*m;i?cx.lineTo(x,y):cx.moveTo(x,y)});cx.closePath();if(!f.g||f.gr!==f.r){f.gr=f.r;f.g=cx.createRadialGradient(-f.r*.45,-f.r*.5,f.r*.1,0,0,f.r*1.15);f.g.addColorStop(0,f.c1||'#2a2436');f.g.addColorStop(1,f.c2||'#07060c')}cx.globalAlpha=.92;cx.fillStyle=f.g;cx.fill();cx.globalAlpha=1;cx.strokeStyle='#05060c';cx.lineWidth=1.6;cx.lineJoin='round';cx.stroke();cx.globalAlpha=.45;cx.strokeStyle=f.rim||'#ffffff';cx.lineWidth=1.1;cx.beginPath();cx.arc(0,0,f.r*.78,3.5,4.9);cx.stroke();cx.globalAlpha=1;cx.restore()}
 cx.globalCompositeOperation='lighter';
 cx.fillStyle='#ffffff';for(const d of dust){cx.globalAlpha=d.z*.35;if(frenLeft>0){cx.fillRect(d.x,d.y,d.z*14,d.z*1.2)}else cx.fillRect(d.x,d.y,d.z*1.6,d.z*1.6)}
 for(const s of twk){const a=.5+.5*Math.sin(t*1.7+s.p);cx.globalAlpha=a*.7;cx.drawImage(STAR,s.x-s.s*a,s.y-s.s*a,s.s*2*a,s.s*2*a)}
 if(warp>.02){cx.strokeStyle='#ffffff';cx.lineWidth=1.6;cx.lineCap='round';for(const s of warpS){const c=Math.cos(s.a),si=Math.sin(s.a),l=warp*s.v*140*(s.d/300+.3);cx.globalAlpha=warp*.75*Math.min(1,s.d/60);cx.beginPath();cx.moveTo(W/2+c*s.d,CY+si*s.d);cx.lineTo(W/2+c*(s.d+l),CY+si*(s.d+l));cx.stroke()}}
 drawBolts(true);
 if(shoot){const k=shoot.t/.9;cx.globalAlpha=1-k;const lg=cx.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.vx*.15,shoot.y-shoot.vy*.15);lg.addColorStop(0,'rgba(255,255,255,1)');lg.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=lg;cx.lineWidth=2;cx.beginPath();cx.moveTo(shoot.x,shoot.y);cx.lineTo(shoot.x-shoot.vx*.15,shoot.y-shoot.vy*.15);cx.stroke()}
 if(frenLeft>0&&fedge&&Q>.8){cx.globalAlpha=.7+.3*Math.sin(t*10);cx.drawImage(fedge,0,0,W,H)}
 const n=droneCount();for(let i=0;i<n;i++){const d=dronePos(i,n,t),fl=.8+Math.random()*.4;cx.globalAlpha=.9;const c=i>=lv('drone')?'#ffb43d':'#ff5fc8';cx.drawImage(glow(c),d.x-Math.cos(d.ang)*10-12*fl,d.y-Math.sin(d.ang)*10-12*fl,24*fl,24*fl)}
 for(const p of pieces)if(p.cls===4){const s=p.r*(2.3+.15*Math.sin(t*4));cx.globalAlpha=.45;cx.drawImage(glow(type.acc),p.x-s,p.y-s,s*2,s*2)}
 for(const p of pieces)if(p.anchor&&p.cls===3){const s=p.r*2.1;cx.globalAlpha=.22*p.spawn;cx.drawImage(glow(p.v==='gold'?'#ffd84d':type.acc),p.x-s,p.y-s,s*2,s*2)}
 cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 {const B=new Map();for(const q of parts)if(q.k==='smk'){const k=q.t/q.life,a=Math.ceil((1-k)*8),key=q.c+'|'+a;let L=B.get(key);if(!L)B.set(key,L=[]);L.push(q)}
 for(const[key,L]of B){const i=key.indexOf('|');cx.globalAlpha=.3*(+key.slice(i+1))/8;cx.fillStyle=key.slice(0,i);cx.beginPath();for(const q of L){const k=q.t/q.life,r=q.s*(1+k*1.6);cx.moveTo(q.x+r,q.y);cx.arc(q.x,q.y,r,0,7)}cx.fill()}}cx.globalAlpha=1;
 for(let i=0;i<n;i++){const d=dronePos(i,n,t),gold=i>=lv('drone');cx.save();cx.translate(d.x,d.y);cx.rotate(d.ang);cx.drawImage(droneSpr(gold),-12,-14,28,28);cx.restore()}
 if(hole)drawHole(t);
 for(const p of pieces)drawRock(p,t);
 for(const h of hazards)drawHaz(h,t);
 drawShower();drawOrbitAim(t);if(ufo)drawUfo(t);
 {const B=new Map();for(const q of parts)if(q.k==='deb'){const k=q.t/q.life,a=Math.ceil(Math.min(1,(1-k)*2)*8),key=q.c+'|'+a;let L=B.get(key);if(!L)B.set(key,L=[]);L.push(q)}
 cx.strokeStyle='#05060c';cx.lineWidth=1;for(const[key,L]of B){const i=key.indexOf('|');cx.globalAlpha=(+key.slice(i+1))/8;cx.fillStyle=key.slice(0,i);cx.beginPath();for(const q of L){const k=q.t/q.life,s=q.s*(1-k*.5),c=Math.cos(q.rot),si=Math.sin(q.rot);cx.moveTo(q.x+c*s,q.y+si*s);cx.lineTo(q.x-si*s*.8-c*s*.5,q.y+c*s*.8-si*s*.5);cx.lineTo(q.x+si*s*.7-c*s*.6,q.y-c*s*.7-si*s*.6);cx.closePath()}cx.fill();cx.stroke()}}
 cx.globalAlpha=1;
 for(const a of axes)drawAxe(a);
 cx.globalAlpha=1;
 cx.globalCompositeOperation='lighter';
 for(const g of gemsF){cx.globalAlpha=.6;cx.drawImage(glow(GEMS[g.c][0]),g.x-16,g.y-16,32,32)}
 drawBolts(false);drawOrbitBeam();drawNovaCore();
 for(const l of lasers){const k=l.t/.14;cx.globalAlpha=k*.35;cx.strokeStyle=l.c;cx.lineWidth=8*(l.w||1);cx.lineCap='round';cx.beginPath();cx.moveTo(l.x1,l.y1);cx.lineTo(l.x2,l.y2);cx.stroke();cx.globalAlpha=k;cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.stroke()}
 {const B=new Map();for(const q of parts)if(q.k==='spk'){const k=q.t/q.life,key=q.c+'|'+Math.ceil((1-k)*8)+'|'+Math.round(q.w*2);let L=B.get(key);if(!L)B.set(key,L=[]);L.push(q)}
  cx.lineCap='round';for(const[key,L]of B){const[c,a,w]=key.split('|');cx.globalAlpha=a/8;cx.strokeStyle=c;cx.lineWidth=w/2;cx.beginPath();for(const q of L){cx.moveTo(q.x,q.y);cx.lineTo(q.x-q.vx*.035,q.y-q.vy*.035)}cx.stroke()}}
 for(const q of parts){const k=q.t/q.life;
  if(q.k==='spk'){}
  else if(q.k==='ring'){const e=1-Math.pow(1-k,3);cx.globalAlpha=1-k;cx.strokeStyle=q.c;cx.lineWidth=q.w*(1-k)+1;cx.beginPath();cx.arc(q.x,q.y,q.R*(.25+.75*e),0,7);cx.stroke()}
  else if(q.k==='gl'){const s=q.s*(1-k*.6);cx.globalAlpha=q.a*(1-k);cx.drawImage(glow(q.c),q.x-s,q.y-s,s*2,s*2)}
  else if(q.k==='twk'){const s=q.s*(1-Math.abs(k-.5)*2);cx.globalAlpha=1;cx.drawImage(STAR,q.x-s,q.y-s,s*2,s*2)}}
 if(frenLeft>0){cx.strokeStyle='#ff4f9a';cx.lineWidth=2;for(let i=0;i<8*Q;i++){const a=Math.random()*6.28,r0=Math.min(W,H)*(.45+Math.random()*.2);cx.globalAlpha=.25;cx.beginPath();cx.moveTo(W/2+Math.cos(a)*r0,CY+Math.sin(a)*r0);cx.lineTo(W/2+Math.cos(a)*(r0+80),CY+Math.sin(a)*(r0+80));cx.stroke()}}
 for(const f of floats)if(f.cr){const k=Math.max(0,f.t)/.85,s=f.s*2.2*(1-k);cx.globalAlpha=(1-k)*.8;cx.drawImage(STAR,f.x-s,f.y-k*55-f.s*.35-s,s*2,s*2)}
 if(comet){const c=comet;cx.globalAlpha=.9;cx.drawImage(glow('#ffd84d'),c.x-50,c.y-50,100,100);cx.globalAlpha=1;const s=28+Math.sin(t*12)*4;cx.save();cx.translate(c.x,c.y);cx.rotate(t*2);cx.drawImage(STAR,-s,-s,s*2,s*2);cx.restore()}
 cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 for(const g of gemsF)drawGem(g,t);
 drawJack(t);drawReel(t);
 if(comet){const c=comet;const cg=cx.createRadialGradient(c.x-5,c.y-5,2,c.x,c.y,15);cg.addColorStop(0,'#ffffff');cg.addColorStop(.4,'#ffe27a');cg.addColorStop(1,'#ff9a1f');cx.fillStyle=cg;cx.strokeStyle='#05060c';cx.lineWidth=3;cx.beginPath();cx.arc(c.x,c.y,15,0,7);cx.fill();cx.stroke()}
 cx.textAlign='center';cx.lineJoin='round';for(const f of floats){const k=Math.max(0,f.t)/.85,sc=1+.6*Math.max(0,1-k*7),fs=f.s*sc,y=f.y-k*55;cx.globalAlpha=1-k*k;if(sc===1&&!window.__fsOff){const sp=fSpr(f);if(sp){const dx=Math.round((f.x-sp.bx)*dpr)/dpr,dy=Math.round((y-sp.by)*dpr)/dpr;cx.drawImage(sp.cv,0,0,sp.pw,sp.ph,dx,dy,sp.w,sp.h);cx.drawImage(sp.cv,0,sp.ph,sp.pw,sp.ph,dx,dy,sp.w,sp.h);continue}}cx.font=fs+FFONT;cx.lineWidth=fs>30?7:5;cx.strokeStyle='#05060c';cx.strokeText(f.txt,f.x,y);const gr=cx.createLinearGradient(0,y-fs*.8,0,y);gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,f.c);gr.addColorStop(1,f.c);cx.fillStyle=gr;cx.fillText(f.txt,f.x,y)}cx.globalAlpha=1;
 cx.restore();
 if(vig)cx.drawImage(vig,0,0,W,H);
 if(scr.length){cx.lineCap='round';cx.lineJoin='round';for(const s of scr){const a=Math.min(1,(2.2-s.t)/.8);for(const l of s.L){cx.beginPath();l.forEach(([x,y],j)=>j?cx.lineTo(x,y):cx.moveTo(x,y));cx.globalAlpha=a*.7;cx.strokeStyle='#000000';cx.lineWidth=3.5;cx.stroke();cx.globalAlpha=a*.9;cx.strokeStyle='#ffffff';cx.lineWidth=1.2;cx.stroke()}cx.globalAlpha=a*.5;cx.fillStyle='#ffffff';cx.beginPath();cx.arc(s.x,s.y,7,0,7);cx.fill()}cx.globalAlpha=1}
 if(flashA>.02||flashR>.02){cx.globalCompositeOperation='lighter';if(flashA>.02){cx.globalAlpha=S.opt.flash?flashA:Math.min(flashA,.12);cx.fillStyle='#ffffff';cx.fillRect(0,0,W,H)}if(flashR>.02){cx.globalAlpha=S.opt.flash?flashR*.6:Math.min(flashR*.6,.12);cx.fillStyle='#ff2a3a';cx.fillRect(0,0,W,H)}cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}}

/* ---------- menus ---------- */
let tab='up';
/* first rating ask: after the 5th boss and 7+ minutes played, the next time the player opens a menu (not mid-tap) */
function rvMaybe(){if(!S.unl.rvp||S.unl.rvb||TF)return;S.unl.rvb=1;delete S.unl.rvp;save();setTimeout(()=>nat('InAppReview','requestReview'),900)}
function setTab(t){tab=t;if(t)rvMaybe();if(t==='set')setTimeout(renderHelp,0);if(typeof navOn!=='undefined'&&navOn)markTabs();else document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t?'true':'false'));['up','shop','nova','exp','quest','ach','set'].forEach(k=>{$('p-'+k).hidden=k!==t});if(t==='exp')expDirty=true;if(t==='shop'){S.unl.shopSeen=1;storeDirty=true}qDirty=true;aDirty=true;if(t==='set')renderSet();refresh()}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{A('init');const t=b.dataset.tab;if(navOn){if(navOpen&&tab===t)closePanel();else openPanel(t)}else{setTab(t);if(t==='nova'&&!S.tips.novaInfo){S.tips.novaInfo=1;$('nx').hidden=false}}}));
const cardHTML=(u,pfx,core)=>`<button class="up${core?' core':''}" style="--ic:${u.c}" data-${pfx}="${u.id}" id="${pfx==='u'?'u':'k'}-${u.id}"><span class="ico" style="--ic:${u.c}"><svg viewBox="0 0 32 32">${ICONS[u.id]}</svg><i class="inf" data-noi18n aria-hidden="true">i</i></span><b>${u.name}</b><span class="lv" id="${pfx}l-${u.id}">Lv 0</span><small id="${pfx}e-${u.id}"></small><span class="cost"><svg><use href="#${core?'core':'gm'}"/></svg><span id="${pfx}c-${u.id}"></span></span><span class="af"><i id="${pfx}a-${u.id}"></i></span></button>`;
$('grid').innerHTML=UPS.map(u=>cardHTML(u,'u',false)).join('');
$('pgrid').innerHTML=PERKS.map(u=>cardHTML(u,'k',true)).join('');
const pop=b=>reanim(b,'bought');
function plan(u){const L=lv(u.id),cap=umax(u)-L,g=u.grow,c0=u.base*Math.pow(g,L);if(cap<=0)return{n:0,c:0,L};const cost=n=>n===1?c0:+(c0*(Math.pow(g,n)-1)/(g-1)).toPrecision(12);let n=S.opt.buy==='max'?Math.floor(Math.log(S.gems*(g-1)/c0+1)/Math.log(g)):+S.opt.buy||1;n=Math.max(1,Math.min(n,cap));
 if(S.opt.buy==='max'){while(n<cap&&cost(n+1)<=S.gems*(1+1e-12))n++;while(n>1&&cost(n)>S.gems*(1+1e-12))n--}return{n,c:cost(n),L}}
$('grid').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;if(e.target.closest('.ico')&&S.tut>=3){upInfo(UPS.find(x=>x.id===b.dataset.u),false);return}if(b.getAttribute('aria-disabled')==='true')return;A('init');const u=UPS.find(x=>x.id===b.dataset.u),P=plan(u);if(u.un&&S.best<u.un)return;if(!P.n)return;if(S.gems*(1+1e-12)>=P.c){S.gems=Math.max(0,S.gems-P.c);S.ups[u.id]=P.L+P.n;pop(b);A('buy');
 if((u.id==='pick'||u.id==='dpow')&&msN(P.L+P.n)>msN(P.L)){banner('×2 DAMAGE!');A('fanfare');flashA=.3}
 if(u.id==='drone'&&P.L===0)tip('drone','Drones keep mining while you are away');
 if(S.tut===2){S.tut=3;TK.once('tut3');hint('');b.classList.remove('pulse');closePanel();atUI()}refresh();save()}});
$('nsok').addEventListener('click',()=>{A('init');$('ns').hidden=true;tip('rush','Nova Rush: ×5 damage for a while. Go wild!');if(S.st.novas>=1)offerStart('nova');if((S.st.novas===2||S.st.novas===6)&&!(S.unl&&S.unl['rv'+S.st.novas])){S.unl['rv'+S.st.novas]=1;save();setTimeout(()=>nat('InAppReview','requestReview'),2500)}});
$('buyn').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;S.opt.buy=b.dataset.n==='max'?'max':+b.dataset.n;refresh()});
function planK(u){const L=pk(u.id),cap=pmax(u)-L;if(cap<=0)return{n:0,c:0,L};const want=S.opt.buyk==='max'?cap:Math.min(cap,+S.opt.buyk||1);let n=0,c=0;while(n<want){const x=u.cost(L+n);if(S.opt.buyk==='max'&&n>0&&c+x>S.cores)break;c+=x;n++}return{n,c,L}}
$('buyk').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;S.opt.buyk=b.dataset.n==='max'?'max':+b.dataset.n;refresh();save()});
$('pgrid').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;if(e.target.closest('.ico')){upInfo(PERKS.find(x=>x.id===b.dataset.k),true);return}if(b.getAttribute('aria-disabled')==='true')return;A('init');const u=PERKS.find(x=>x.id===b.dataset.k),P=planK(u),L=P.L;if(!P.n)return;const c=P.c;if(S.cores>=c){S.cores-=c;S.perks[u.id]=L+P.n;pop(b);A('buy');if(u.id==='start'&&S.stage<startStage()&&!clearing&&novaT<=0){giveHS(S.stage,startStage());S.stage=startStage();S.runBest=Math.max(S.runBest,S.stage);spawnStage();toast('Warped ahead to stage '+S.stage)}refresh();save()}});
let novaArm=false;
function novaConfirm(){const g=novaGain();if(g<=0||novaT>0)return;const n=S.st.novas+1,st=startStage(),hg=pk('start')?hsGems(1,st):0;
 $('ncn').textContent='SUPERNOVA #'+fmt(n);$('ncg').textContent=fmt(Math.round(g));$('ncm').textContent=`${dmgB(novaML())} → ${dmgB(novaML(g,1))}`;
 $('ncr').textContent='Stage '+st+(hg>=1?' · '+fmt(hg)+' gems':'');$('ncu').textContent=`×${n>=1000?10:5} damage for ${rushDur(pe('rush'))}s`;
 $('ncms').innerHTML=NOVA_MS.filter(m=>m.n===n).map(m=>`<div class="nsnew">${msIco(m,'nc-')}<div><small>NEW MILESTONE</small><b>${m.t}</b><span>${m.d}</span></div></div>`).join('');
 $('nc').hidden=false}
$('novabtn').addEventListener('click',()=>{A('init');novaConfirm()});
$('ncok').addEventListener('click',()=>{A('init');$('nc').hidden=true;if(novaGain()<=0||novaT>0)return;closePanel();startNova()});
$('ncno').addEventListener('click',()=>{A('init');$('nc').hidden=true});
$('qlist').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b||!S.qd)return;A('init');const q=S.qd.list[+b.dataset.q];if(!q||q.claimed||q.p<q.n)return;q.claimed=true;const g=qG(q);spawnGems(W/2,CY,g,10);A('trophy');
 if(S.qd.list.every(x=>x.claimed)&&!S.qd.bonus){S.qd.bonus=true;{const c=coreR(1,.02);S.cores+=c;S.coresTotal+=c;toast('All quests done! +'+c+(c===1?' Star Core':' Star Cores'))}S.st.qall++;flashA=.4}qDirty=true;refresh();save()});
const qG=q=>Math.max(baseGem(S.stage)*40*(q.tier+1)*gemM(),recentG(q.tier+1));
  function renderQuests(){renderEvent();renderRace();if(!S.qd)return;$('qlist').innerHTML=S.qd.list.map((q,i)=>{const T=QT[q.i],g=qG(q),done=q.p>=q.n;return `<div class="q${q.claimed?' done':''}"><span class="ico" style="--ic:${UPS.concat(PERKS).find(u=>u.id===T.ic)?.c||'#5ff2d6'}"><svg viewBox="0 0 32 32">${ICONS[T.ic]}</svg></span><b>${T.t(q.n)}</b><div class="rw"><span><svg><use href="#gm"/></svg>${fmt(g)}</span><button class="claim" data-q="${i}"${q.claimed||!done?' disabled':''}>${q.claimed?'Done':done?'Claim':fmt(q.p)+'/'+fmt(q.n)}</button></div><div class="bar"><i style="width:${q.p/q.n*100}%"></i></div></div>`}).join('');
 $('qbonus').textContent=S.qd.bonus?'Bonus Star Core collected today. New quests at midnight.':'Finish all 3 quests today for a bonus Star Core.'}
const ACHM={a1:['rock',1],a2:['rock',2],a3:['rock',3],a4:['rock',4],a5:['flag',1],a6:['flag',2],a7:['flag',3],a8:['flag',4],a29:['flag',3],a9:['skull',2],a10:['skull',3],a11:['fren',1],a12:['fren',2],a13:['fren',4],a14:['crit',2],a15:['comet',1],a16:['comet',3],a17:['goldrock',2],a18:['bomb',2],a19:['shield',3],a20:['drone',3],a21:['greed',3],a22:['nb',3],a23:['nb',4],a24:['quest',2],a25:['ufo',2],a26:['meteor',3],a27:['chest',2],a28:['storm',3],a30:['flag',3],a31:['flag',4],a32:['flag',4],a33:['flag',4],a34:['flag',4],a35:['nb',3],a36:['nb',4],a37:['nb',4],a38:['quest',3],a39:['goldrock',4],a40:['flag',3],a41:['rocket',1],a42:['rocket',3],a43:['relic',2],a44:['relic',3],a45:['relic',4],a46:['jackpot',1],a47:['jackpot',4]};
const TIERC=[0,['#ffc48a','#b0612a','#6a3410'],['#ffffff','#ccaeb9','#5a6478'],['#fff3a0','#e0a20f','#8a5a0a'],['#ffd0fa','#ff6fe0','#6a1aa8']];
function medalSvg(id,got){const [em,t]=ACHM[id]||['crit',1],c=TIERC[t],g=got?'':'filter:grayscale(1) brightness(.45)';return `<svg viewBox="0 0 40 44" style="${g}"><defs><linearGradient id="md-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><path d="M11 30 7 43l6-3 4 4 3-12Z" fill="${t===4?'#8a1aff':'#ff4f6a'}" stroke="#2c0e1e" stroke-width="1.4" stroke-linejoin="round"/><path d="M29 30l4 13-6-3-4 4-3-12Z" fill="${t===4?'#ff6fe0':'#3a6fd8'}" stroke="#2c0e1e" stroke-width="1.4" stroke-linejoin="round"/><circle cx="20" cy="19" r="17" fill="url(#md-${id})" stroke="#2c0e1e" stroke-width="2"/><circle cx="20" cy="19" r="13" fill="#3b1127" stroke="#2c0e1e" stroke-width="1.2"/><path d="M8 13a13 13 0 0 1 9-8.4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>${t>=3?`<path d="M20 1.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4Z" fill="#fff6c0" stroke="#2c0e1e" stroke-width=".8"/>`:''}<svg x="8.5" y="7.5" width="23" height="23" viewBox="0 0 32 32">${ICONS[em]}</svg></svg>`}
function renderAch(){const n=achN();$('achsum').textContent=`${n} of ${ACH.length} unlocked · each trophy adds 2% gems (now +${n*2}%)`;$('alist').innerHTML=ACH.map(([id,nm,ds])=>{const g=!!S.ach[id],t=(ACHM[id]||[0,1])[1];return `<div class="tr${g?' got t'+t:''}">${medalSvg(id,g)}<b>${nm}</b><small>${ds}</small></div>`}).join('')}
function renderSet(){ttSync();ecoNote();{const a=$('adpsec');if(a)a.hidden=!(adsNat()&&(adEU()||S.opt.adc))}{const n=$('bknote');if(n){const t=NP().RNCloud?'Your progress is saved to iCloud, so it comes back if you reinstall the game or switch iPhones. You can also copy a save code.':'Your progress is saved on this device. Copy a save code to keep it safe or move it to another device.';if(n.dataset.t!==t){n.dataset.t=t;n.textContent=t}}}$('ofl').checked=!!S.opt.flash;$('onot').checked=!!S.opt.notif;$('nrow').hidden=!NP().LocalNotifications;$('vm').value=S.opt.music;$('vs').value=S.opt.sfx;$('osh').checked=!!S.opt.shake;$('aimrow').hidden=!S.iap['rocknova.aim'];$('oaim').checked=S.opt.aim!==false;$('ohp').checked=!!S.opt.hap;document.querySelectorAll('#oq button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q===S.opt.q?'true':'false'));hzShow()}
const vol=()=>A('setVolumes',{music:S.opt.music/100,sfx:S.opt.sfx/100});
$('vm').addEventListener('input',e=>{S.opt.music=+e.target.value;A('init');vol()});
$('vs').addEventListener('input',e=>{S.opt.sfx=+e.target.value;A('init');vol()});
$('vs').addEventListener('change',()=>{A('ping');save()});$('vm').addEventListener('change',save);
$('osh').addEventListener('change',e=>{S.opt.shake=e.target.checked;save()});
$('oaim').addEventListener('change',e=>{S.opt.aim=e.target.checked;save()});
{const tv=id=>{const el=$(id),v=el.dataset.typed!=null&&el.dataset.typed!==''?el.dataset.typed:el.value;return Math.floor(+v)},fin=()=>{for(const i of ['tt-stin','tt-nvin'])delete $(i).dataset.typed;aDirty=true;qDirty=true;storeDirty=true;nmsKey=-1;refresh();ttSync();save()};
 const goStage=n=>{if(novaT>0)return;n=Math.max(1,Math.min(99999,n|0));ttFree=n<startStage();S.stage=n;S.runBest=n;S.best=Math.max(S.best,n);pieces=[];hazards=[];gemsF=[];bossT=0;clearing=false;clearT=0;comet=null;ufo=null;shower=[];spawnStage();toast('Stage '+n+(isBoss(n)?' (boss)':'')+' (test)')};
 const T={'st-10':()=>goStage(S.stage-10),'st-1':()=>goStage(S.stage-1),'st+1':()=>goStage(S.stage+1),'st+10':()=>goStage(S.stage+10),stgo:()=>{const n=tv('tt-stin');if(n>0)goStage(n);else toast('Type a stage number first')},
  skip:()=>{if(clearing||novaT>0)return;pieces=[];hazards=[];stageClear()},
  'nv-10':()=>{S.st.novas=Math.max(0,S.st.novas-10);toast('Supernovas: '+S.st.novas+' (test)')},'nv+10':()=>{S.st.novas+=10;toast('Supernovas: '+S.st.novas+' (test)')},
  'nv-1':()=>{S.st.novas=Math.max(0,S.st.novas-1);toast('Supernovas: '+S.st.novas+' (test)')},'nv+1':()=>{S.st.novas++;toast('Supernovas: '+S.st.novas+' (test)')},
  nvset:()=>{const n=Math.min(1e6,tv('tt-nvin'));if(n>=0&&isFinite(n)){S.st.novas=n;toast('Supernovas: '+n+' (test)')}else toast('Type a number first')},
  nvgo:()=>{if(novaT>0)return;closePanel();startNova(true)},
  passend:()=>{S.pass.until=0;storeDirty=true;save();toast('Nova Pass ended')},
  offboss:()=>{delete S.offers.boss;S.iap['rocknova.offer.boss']=false;offerStart('boss')},
  offnova:()=>{delete S.offers.nova;S.iap['rocknova.offer.nova']=false;offerStart('nova')},
  evnext:()=>{evForce=(evForce+1)%5;evCT=0;evCheck();storeDirty=true;renderQuests();const e=curEv();toast(e?'Event on: '+e.name:'Events back to the real schedule')},
  evpts:()=>{const e=curEv();if(!e){toast('No event is on. Tap Next event first.');return}evPts(e.id,50)},
  wkreset:()=>{S.wk=null;wkCheck();renderQuests();toast('Weekly race reset')},
  vfill:()=>{S.vault=vaultCap();S.vfull=1;storeDirty=true;save();toast('Vault filled')},
  nofill:()=>{ttNoFill=!ttNoFill;toast(ttNoFill?'Videos now fail to load (tests the fallback bonus)':'Videos load normally again')},
  adreset:()=>{S.ad={gemUntil:0,chest:'',warp:0};storeDirty=true;save();toast('Video rewards reset')},
  nvundo:()=>{let snap=null;try{snap=JSON.parse(localStorage.getItem(PNK())||'null')}catch(e){}if(!snap){toast('No Supernova to undo yet');return}snap.saved=Date.now();load(snap);localStorage.removeItem(PNK());ttFree=false;pieces=[];hazards=[];gemsF=[];bossT=0;clearing=false;clearT=0;novaT=0;rushT=0;nsAnim=null;$('ns').hidden=true;ufo=null;shower=[];hole=null;orbit=null;comet=null;offEarn=0;$('wb').hidden=true;spawnStage();toast('Supernova undone: back to stage '+S.stage+' (test)')},
  cores:()=>{S.cores+=1e6;S.coresTotal+=1e6;toast('+1M Star Cores (test)')},gems:()=>{S.gems+=1e9;S.total+=1e9;toast('+1B gems (test)')},
  exdone:()=>{if(!S.ex||!S.ex.slots.length){toast('No ships out. Launch one first.');return}for(const x of S.ex.slots)x.end=Date.now()-1;expDirty=true;save();toast('All ships are back (test)')},
  relic:()=>{const x=relRoll(null);showLoot({title:'Relic (test)',rels:[x]});save()},relall:()=>{for(const q of RELS)S.rel.lv[q.id]=RAR[q.r].mx;relCalc();expDirty=true;save();toast('Every relic maxed (test)')},relclr:()=>{S.rel={lv:{},pity:0};relCalc();expDirty=true;save();toast('Relics cleared (test)')},
  jack:()=>{jackNext=0;jack=null;if(!jackOn()||isBoss(S.stage)){jackSpawn()}toast('Jackpot rock incoming (test)')},jmega:()=>{if(!jack)jackSpawn();jackHit();reel.out='mega';reel.sym=[0,0,0]},
  cores0:()=>{S.cores=0;S.coresTotal=0;S.cdmg={};toast('Star Cores cleared (test)')},gems0:()=>{S.gems=0;toast('Gems cleared (test)')}};
 for(const [i,go] of [['tt-stin','stgo'],['tt-nvin','nvset']]){const el=$(i);el.addEventListener('input',()=>{el.dataset.typed=el.value});el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();document.querySelector(`[data-tt="${go}"]`).click()}})}
 $('testtools').addEventListener('click',e=>{const b=e.target.closest('[data-tt]');if(!b||!testMode()||TESTER)return;A('init');const f=T[b.dataset.tt]||(b.dataset.tt.startsWith('nvto')?()=>{S.st.novas=+b.dataset.tt.slice(4);toast('Supernovas: '+S.st.novas+' (test)')}:b.dataset.tt.startsWith('stto')?()=>goStage(+b.dataset.tt.slice(4)):null);if(f){ttNow=true;try{f()}finally{ttNow=false}A('buy');fin()}});}
function ttSync(){if($('testtools').hidden)return;$('tt-stg').textContent=S.stage;$('tt-stb').textContent='best '+S.best+' · run best '+S.runBest;$('tt-nv').textContent=S.st.novas;if(document.activeElement!==$('tt-stin')&&$('tt-stin').dataset.typed==null)$('tt-stin').value=S.stage;if(document.activeElement!==$('tt-nvin')&&$('tt-nvin').dataset.typed==null)$('tt-nvin').value=S.st.novas}
$('ohp').addEventListener('change',e=>{S.opt.hap=e.target.checked;if(S.opt.hap)buzz(30);save()});
$('ofl').addEventListener('change',e=>{S.opt.flash=e.target.checked;save()});
function notifOn(){const r=nat('LocalNotifications','requestPermissions');if(r&&r.then)r.then(x=>{S.opt.notif=!!x&&x.display==='granted';if(S.opt.notif)toast('Notifications on. Change it anytime in Settings');renderSet();save()});else{S.opt.notif=testMode();if(S.opt.notif)toast('Notifications on (test). Real ones work in the iPhone app');save()}}
function notifAsk(){if(CG||S.opt.notif||(S.unl&&S.unl.nask)||!(NP().LocalNotifications||testMode()))return;if(busyTap()){setTimeout(notifAsk,900);return}if(novaT>0||!$('ns').hidden||!$('nc').hidden||ofrOpen||adBusy||!$('wb').hidden){setTimeout(notifAsk,3000);return}S.unl.nask=1;save();ofrOpen=true;$('nask').hidden=false}
$('naskyes').addEventListener('click',()=>{A('init');$('nask').hidden=true;ofrOpen=false;notifOn()});
$('naskno').addEventListener('click',()=>{$('nask').hidden=true;ofrOpen=false;toast('No problem. You can turn them on in Settings')});
$('onot').addEventListener('change',e=>{if(e.target.checked){const r=nat('LocalNotifications','requestPermissions');if(r&&r.then)r.then(x=>{S.opt.notif=!!x&&x.display==='granted';renderSet();save()});else{S.opt.notif=false;renderSet()}}else{S.opt.notif=false;nat('LocalNotifications','cancel',{notifications:[{id:1},{id:2},{id:3}]});save()}});
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
$('bkcopy').addEventListener('click',()=>{save();const code=enc(S),ta=$('savecode');const show=()=>{pasted=false;ta.hidden=false;ta.value=code;ta.focus();ta.select();toast('Select and copy the code below')};try{navigator.clipboard.writeText(code).then(()=>toast('Save code copied. Keep it somewhere safe.'),show)}catch(e){show()}});
let pasted=false,rsArm=false,rsT=0;$('savecode').addEventListener('input',()=>{pasted=true;rsArm=false});
$('bkload').addEventListener('click',()=>{const ta=$('savecode');if(ta.hidden||!pasted||!ta.value.trim()){ta.hidden=false;ta.value='';pasted=false;ta.focus();toast('Paste your save code, then tap Restore again');return}
 if(!rsArm){rsArm=true;$('bkload').textContent='Tap again to overwrite';clearTimeout(rsT);rsT=setTimeout(()=>{rsArm=false;$('bkload').textContent='Restore from code'},4000);return}
 try{const d=JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));if(!d||typeof d.gems!=='number')throw 0;d.saved=Date.now();noSave=true;{const j=JSON.stringify(d);localStorage.setItem(SVK,j);nat('Preferences','set',{key:SVK,value:j});nat('RNCloud','set',{key:CLOUD_KEY,value:j})}toast('Save restored!');setTimeout(()=>location.reload(),600)}catch(e){toast('That code did not work. Check it and try again.')}});
$('oq').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;S.opt.q=b.dataset.q;renderSet();save()});
$('ofps').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;S.opt.fps=b.dataset.f;renderSet();save()});
/* sharing: a picture of the player's moment + the App Store link through the iOS share sheet (never rewarded, never on CrazyGames) */
const STORE_URL_IOS='https://apps.apple.com/app/id6841028678',STORE_URL_PLAY='https://play.google.com/store/apps/details?id=com.huntcollective.rocknova';
const storeUrl=()=>AND?STORE_URL_PLAY:STORE_URL_IOS;
const shareOn=()=>!CG;
let shareBusy=false;
async function shareCard(h1,h2){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),cv=$('cv');
 x.fillStyle='#1a0b2e';x.fillRect(0,0,W,H);try{const k=Math.max(W/cv.width,H/cv.height),w=cv.width*k,h=cv.height*k;x.drawImage(cv,(W-w)/2,(H-h)/2,w,h)}catch(e){}
 let g=x.createLinearGradient(0,0,0,H*.42);g.addColorStop(0,'rgba(8,4,20,.88)');g.addColorStop(1,'rgba(8,4,20,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.42);
 g=x.createLinearGradient(0,H*.66,0,H);g.addColorStop(0,'rgba(8,4,20,0)');g.addColorStop(1,'rgba(8,4,20,.94)');x.fillStyle=g;x.fillRect(0,H*.66,W,H*.34);
 try{await document.fonts.load("100px 'Lilita One'")}catch(e){}
 const F=n=>`${n}px 'Lilita One','Arial Rounded MT Bold','Avenir Next',sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const out=(t,y,n,fill,lw)=>{x.font=F(n);let s=n;while(x.measureText(t).width>W-90&&s>30){s-=4;x.font=F(s)}x.lineWidth=lw||Math.round(s/7);x.strokeStyle='#05060c';x.strokeText(t,W/2,y);x.fillStyle=fill;x.fillText(t,W/2,y)};
 x.font=F(92);const rw=x.measureText('ROCK').width,nw=x.measureText('NOVA').width,lx=W/2-(rw+nw+16)/2;x.textAlign='left';x.lineWidth=12;x.strokeStyle='#05060c';x.strokeText('ROCK',lx,150);x.strokeText('NOVA',lx+rw+16,150);
 x.fillStyle='#e9e2f2';x.fillText('ROCK',lx,150);g=x.createLinearGradient(lx+rw,90,lx+rw+16+nw,150);g.addColorStop(0,'#ffd34d');g.addColorStop(.5,'#ff8a3d');g.addColorStop(1,'#ff4fa8');x.fillStyle=g;x.fillText('NOVA',lx+rw+16,150);x.textAlign='center';
 g=x.createLinearGradient(0,200,0,330);g.addColorStop(0,'#fff6c2');g.addColorStop(1,'#ffc23d');out(h1,320,120,g);out(h2,410,54,'#ffffff');
 try{const ic=new Image();ic.src='icons/icon-192.png';await ic.decode();x.save();x.beginPath();x.roundRect?x.roundRect(W/2-76,H-330,152,152,34):x.rect(W/2-76,H-330,152,152);x.clip();x.drawImage(ic,W/2-76,H-330,152,152);x.restore()}catch(e){}
 out('RockNova: Asteroid Smash',H-120,58,'#ffffff');out(TR(AND?'Free on Google Play':'Free on the App Store'),H-56,42,'#ffd34d',6);
 return c.toDataURL('image/jpeg',.86)}
async function shareMoment(k){if(!shareOn()||shareBusy)return;shareBusy=true;A('init');
 const best=fmt(S.best),n=S.st.novas;let h1,h2,text;
 if(k==='nova'){h1='SUPERNOVA #'+fmt(n);h2=TR('I just went Supernova!');text=TR('I just went Supernova #'+n+' in RockNova: Asteroid Smash. Come smash some space rocks!')}
 else{h1=TR('Stage '+best);h2=TR('Can you smash further?');text=TR('I reached stage '+best+' in RockNova: Asteroid Smash. Can you beat it?')}
 try{const url=await shareCard(h1,h2),b64=url.split(',')[1],P=NP().RNShare;
  if(P&&typeof P.share==='function'){await P.share({text,url:storeUrl(),image:b64});S.st.shares=(S.st.shares||0)+1;save();return}
  if(navigator.share){let d={text,url:storeUrl()};try{const bl=await (await fetch(url)).blob(),f=new File([bl],'rocknova.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]}))d.files=[f]}catch(e){}
   try{await navigator.share(d);S.st.shares=(S.st.shares||0)+1;save()}catch(e){}return}
  try{await navigator.clipboard.writeText(text+' '+storeUrl());toast('Link copied. Paste it to a friend!')}catch(e){toast(storeUrl())}}
 catch(e){}finally{shareBusy=false}}
const hm=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h}h ${m}m`:`${m}m`};
function renderStats(){const st=S.st,rows=[['Rocks smashed',fmt(S.smashed)],['Taps',fmt(st.taps)],['Crits',fmt(st.crits)],['Best combo',fmt(st.maxCombo)],['Bosses beaten',fmt(st.bosses)],['Comets caught',fmt(st.comets)],['Golden rocks',fmt(st.gold)],['TNT set off',fmt(st.tnt)],['Meteors blocked',fmt(st.haz)],['Supernovas',fmt(st.novas)],['UFOs shot down',fmt(st.ufo)],['Treasure rocks',fmt(st.chest)],['Storms called',fmt(st.storm)],['Best stage',fmt(S.best)],['Play time',hm(st.time)]];
 $('stats').innerHTML=rows.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}
let armed=false,armT=0;
$('shstats').addEventListener('click',()=>shareMoment('stage'));$('nsshare').addEventListener('click',()=>shareMoment('nova'));
$('reset').addEventListener('click',()=>{if(!(TF||testMode()))return;if(!armed){armed=true;$('reset').textContent='Tap again to erase everything';clearTimeout(armT);armT=setTimeout(()=>{armed=false;$('reset').textContent='Reset all progress'},3000);return}
 const opt=S.opt;S=fresh();S.opt=opt;ensureQuests();armed=false;$('reset').textContent='Reset all progress';combo=0;fren=0;frenLeft=0;gemsF=[];shown=0;droneCd=[];prevDr=0;novaT=0;clearT=0;save('wipe');spawnStage();aDirty=true;qDirty=true;hint('Tap the asteroid to crack it');refresh()});

/* trophies */
const trQ=[];let trBusy=false;
function showTroph(){if(trBusy||!trQ.length)return;trBusy=true;const many=trQ.length>2,it=many?null:trQ.shift();$('trname').textContent=many?trQ.length+' trophies at once!':it[0];$('trmed').innerHTML=medalSvg(many?'a22':it[1],true);if(many)trQ.length=0;const e=$('troph');e.classList.add('on');A('trophy');setTimeout(()=>e.classList.remove('on'),2600);setTimeout(()=>{trBusy=false;showTroph()},3100)}
function checkAch(){for(const[id,nm,,test]of ACH)if(!S.ach[id]){let ok=false;try{ok=test()}catch(e){}if(ok){S.ach[id]=1;trQ.push([nm,id]);aDirty=true;gcAch(id)}}showTroph()}

let lastSlow=0,zdS=-1;const TABEL={};
/* page writes only when the value changed (and nobody else rewrote the element): sT text, sW width in %, sH hidden, sD disabled, sC class, sA attribute */
const cdis=(el,d)=>{const v=d?'true':'false';if(el.getAttribute('aria-disabled')!==v){el.setAttribute('aria-disabled',v);el.classList.toggle('dis',d)}if(el.disabled)el.disabled=false};
const sT=(el,v)=>{if(el._t!==v||el.firstChild!==el._n){el.textContent=v;el._t=v;el._n=el.firstChild}},sW=(el,p)=>{const v=(Math.round(p*10)/10)+'%';if(el._w!==v){el._w=v;el.style.width=v}},sH=(el,h)=>{if(el.hidden!==h)el.hidden=h},sD=(el,d)=>{if(el.disabled!==d)el.disabled=d},sC=(el,c)=>{if(el.className!==c)el.className=c},sA=(el,k,v)=>{if(el.getAttribute(k)!==v)el.setAttribute(k,v)};
function refresh(){
 const now=performance.now(),pv=!navOn||navOpen;/* pv: the menu's contents are on screen */
 {const f=Math.min(100,dealt/stageTotal*100);sW($('prog'),isBoss(S.stage)&&!clearing?100-f:f)}
 {const bt=$('btime');if(bossT>0&&!clearing){sT(bt,Math.ceil(bossT)+'s left');sC(bt,'btime')}else{const pos=(S.stage-1)%5;sT(bt,pos<4?`Boss in ${4-pos} stage${4-pos>1?'s':''}`:'');sC(bt,'btime soft')}}
 {const nx=S.tut>=3?nextUnlock():null,k=nx?nx[0]+nx[1]:'',el=$('nxu');if(el.dataset.k!==k){el.dataset.k=k;el.innerHTML=nx?`Next: <span class="nxn">${nx[0]}</span> at stage ${nx[1]}`:'';el.hidden=!nx}}
 if(zdS!==S.stage){zdS=S.stage;const pos=(S.stage-1)%5;$('zd').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<pos?'d':i===pos?'c':''}${i===4?' b':''}"></i>`).join('')}
 {const ev=evt(),e=$('evt');sH(e,!ev||titleOn);if(ev)sT(e,ev==='rush'?'Weekend Gem Rush ×2':'Comet Night (Wednesday)')}
 {const tv={shop:S.best>=3||Object.keys(S.iap).length>0,nova:S.best>=40||S.coresTotal>0||S.cores>0,quest:S.best>=4||S.st.novas>0,ach:S.best>=3||achN()>0||Object.keys(S.iap).length>0,exp:expOn()};for(const k in tv){const el=TABEL[k]||(TABEL[k]=document.querySelector('.tab[data-tab='+k+']'));if(!el)continue;sH(el,!tv[k]);if(!tv[k]&&tab===k)setTab('up');if(tv[k]&&!S.unl[k]&&S.coach.done&&performance.now()>unlNext){unlNext=performance.now()+3500;S.unl[k]=1;if(k==='ach')S.unl.inv=1;if(!titleOn)toast(({shop:'New: the Store is open! Check out pickaxe skins.',nova:'New: Supernova unlocked! Reach stage 100 to use it.',quest:'New: Daily quests unlocked!',ach:'New: Inventory! Your pickaxes, relics and trophies are here.',exp:'New: Expeditions! Send a ship out to find relics.'})[k])}}}
 if(S.unl.ach&&!S.unl.inv&&!titleOn){S.unl.inv=1;toast('Trophies, pickaxes and relics are now in Inventory.')}
 $('meter').classList.toggle('on',frenLeft>0);
 sW($('fbar'),frenLeft>0?frenLeft/frenDur(lv('fren'))*100:fren/fNeed()*100);
 const cb=$('combo');sT(cb,frenLeft>0?'FRENZY ×1.5':combo>1?`Combo ${combo} ×${comboMult().toFixed(2)}`:'Build frenzy');sC(cb,'combo'+(frenLeft>0||combo>=50?' t3':combo>=25?' t2':combo>=10?' t1':''));
 sH($('corehud'),!(S.coresTotal||S.cores));sT($('corec'),fmt(S.cores));sH($('novac'),!S.st.novas);sT($('novan'),fmt(S.st.novas));
 const gain=novaGain();
 sT($('bd-nova'),gain>0?'!':'');
 sT($('bd-exp'),String(exReady()||''));
 sT($('bd-quest'),S.qd?String(S.qd.list.filter(q=>!q.claimed&&q.p>=q.n).length||''):'');
 if(tab==='up'&&pv){document.querySelectorAll('#buyn button').forEach(x=>sA(x,'aria-pressed',String(x.dataset.n)===String(S.opt.buy)?'true':'false'));UPS.forEach(u=>{const b0=$('u-'+u.id);if(u.un&&S.best<u.un){sH(b0,false);b0.classList.add('locked');b0.classList.remove('ok');cdis(b0,true);sT($('ul-'+u.id),'');sT($('ue-'+u.id),'Stage '+u.un);sT($('uc-'+u.id),'');sW($('ua-'+u.id),0);return}sH(b0,false);b0.classList.remove('locked');const L=lv(u.id),done=L>=umax(u),P=plan(u),c=P.c,b=$('u-'+u.id),ms=u.id==='pick'||u.id==='dpow';
  sT($('ul-'+u.id),done?'Max':'Lv '+L+(P.n>1?' → '+(L+P.n):''));sT($('ue-'+u.id),done?u.eff(L):`${u.eff(L)} → ${u.eff(L+P.n)}`);sT($('uc-'+u.id),done?'—':fmt(c));
  sW($('ua-'+u.id),done?100:Math.min(100,S.gems/c*100));cdis(b,done||S.gems<c);b.classList.toggle('ok',!done&&S.gems>=c)})}
 if(tab==='nova'&&pv){{const n=S.st.novas,e=$('nv-count');sH(e,!n);sT(e,`${fmt(n)} Supernova${n===1?"":"s"} done`)}sT($('nv-cores'),`${fmt(S.cores)} Star Core${S.cores===1?'':'s'}`);sT($('nv-bonus'),S.st.novas<1?`Damage ${dmgB(novaML())} forever. Your cores give ${dmgB(Math.log10((1+.1*S.coresTotal)*(1+.1*pk('power'))))}. Each Supernova you do adds +10% more.`:`Damage ${dmgB(novaML())} forever. Your cores give ${dmgB(Math.log10((1+.1*S.coresTotal)*(1+.1*pk('power'))))}, and each of your ${fmt(S.st.novas)} Supernova${S.st.novas===1?'':'s'} adds +10% on top.`);
  if(!novaArm){const b=$('novabtn');sD(b,gain<=0);sT(b,gain>0?`Go Supernova: +${fmt(gain)} core${gain===1?'':'s'}`:S.runBest<novaAt()?'Reach stage '+novaAt()+' to go Supernova':'Reach stage '+nextCore()+' for your next core')}
  const nx=nextCore();
  {const P=[pk('start')?`You'll restart at stage ${startStage()} with about ${fmt(hsGems(1,startStage()))} gems to rebuy upgrades (Head start perk).`:`You'll restart at stage ${startStage()}.`,'Resets gems and gem upgrades. Keeps cores, perks, trophies and quests.',`This run's best: stage ${S.runBest}.`,gain>0?`More cores at stage ${nx}.`:`First cores at stage ${novaAt()}.`];if(gain>0)P.push(`After going Supernova: ${dmgB(novaML(gain,1))} damage (now ${dmgB(novaML())}).`);const k=P.join('|');const el=$('nv-note');if(el.dataset.k!==k){el.dataset.k=k;el.innerHTML=P.map(x=>'<span>'+x+'</span>').join(' ')}}
  if(nmsKey!==S.st.novas){nmsKey=S.st.novas;const n=S.st.novas;const G=[];NOVA_MS.forEach(m=>{const g=G[G.length-1];if(g&&g[0].n===m.n)g.push(m);else G.push([m])});$('nms').innerHTML=G.map(g=>{const N=g[0].n,d=n>=N;return `<div class="nm${d?' done':''}${g.some(m=>m.sk==='eternity')?' leg':''}${g.length>1?' multi':''}"><div class="nmr">${g.map(m=>`<div class="nmi">${msIco(m,'nm-')}<div><b>#${N} · ${m.t}</b><small>${m.d}</small></div></div>`).join('')}</div><i>${d?'✓':(N-n)+' more'}</i></div>`}).join('')}
  document.querySelectorAll('#buyk button').forEach(x=>sA(x,'aria-pressed',String(x.dataset.n)===String(S.opt.buyk)?'true':'false'));
  PERKS.forEach(u=>{const P=planK(u),L=P.L,done=!P.n,c=P.c,b=$('k-'+u.id);sT($('kl-'+u.id),done?'Max':'Lv '+L+(P.n>1?' → '+(L+P.n):''));sT($('ke-'+u.id),done?u.eff(L):`${u.eff(L)} → ${u.eff(L+P.n)}`);sT($('kc-'+u.id),done?'—':fmt(c));sW($('ka-'+u.id),done?100:Math.min(100,S.cores/c*100));cdis(b,done||S.cores<c);b.classList.toggle('ok',!done&&S.cores>=c);if(b._ti!==u.id){b._ti=u.id;b.title=PDESC[u.id]}})}
 if(tab==='set'&&pv)ttSync();
 if(tab==='quest'&&qDirty){qDirty=false;renderQuests()}
 if(tab==='shop'&&storeDirty){storeDirty=false;renderStore()}
 sT($('bd-shop'),shopN?String(shopN):S.unl.shopSeen?'':'!');
 if(tab==='ach'&&aDirty){aDirty=false;renderInv()}
 if(tab==='exp'){if(expDirty){expDirty=false;renderExplore()}else exTick()}else if(now-lastSlow>800)exTick();
 if(now-lastSlow>800){lastSlow=now;ensureQuests();if(!titleOn)checkAch();unlockToasts();if(tab==='set'&&pv){renderStats();renderHelp()}if(tab==='quest'&&pv){const m=new Date();m.setHours(24,0,0,0);sT($('qreset'),'New quests in '+hm((m-Date.now())/1000))}}
 refreshAb();
 const it=titleOn?0:(bossT>0&&!clearing)?3:frenLeft>0?2:1;if(it!==inten){inten=it;A('setIntensity',it)}}

/* ---------- bottom tab bar + full-screen panels ---------- */
const shopEl=$('shop'),tabsEl=shopEl.querySelector('.tabs'),appEl=document.querySelector('.app');
const sideMQ=matchMedia('(min-width:900px),(orientation:landscape) and (max-height:520px)');
const TABN={up:'Upgrades',shop:'Store',nova:'Supernova',exp:'Explore',quest:'Quests and events',ach:'Inventory',set:'Settings'};
let navOn=false,navOpen=false;
function navLayout(){navOn=!sideMQ.matches;shopEl.classList.toggle('nav',navOn);appEl.classList.toggle('sheetmode',navOn);appEl.style.setProperty('--tabh',tabsEl.offsetHeight+'px');if(!navOn){navOpen=false;shopEl.classList.remove('open');setTab(tab)}else if(!navOpen)markTabs()}
function markTabs(){document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',navOpen&&b.dataset.tab===tab?'true':'false'))}
function openPanel(t){setTab(t);if(!navOn)return;navOpen=true;lastUI=0;shopEl.classList.add('open');$('ptitle').textContent=TABN[t]||'';markTabs();const tb=document.querySelector('.tab[data-tab='+t+']');if(tb)tb.classList.remove('pulse');if(t==='nova'&&!S.tips.novaInfo){S.tips.novaInfo=1;$('nx').hidden=false}}
function closePanel(){if(!navOn)return;navOpen=false;shopEl.classList.remove('open');markTabs()}
$('pclose').addEventListener('click',()=>{A('init');closePanel()});
$('gear').addEventListener('click',()=>{A('init');if(navOn){if(navOpen&&tab==='set')closePanel();else openPanel('set')}else setTab('set')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('nc').hidden)$('ncno').click();else if(!$('ns').hidden)$('nsok').click();else if(!$('nx').hidden)$('nx').hidden=true;else closePanel()}});
$('nxok').addEventListener('click',()=>{$('nx').hidden=true});
$('nvhow').addEventListener('click',()=>{$('nx').hidden=false});
if(sideMQ.addEventListener)sideMQ.addEventListener('change',navLayout);
const sro=new ResizeObserver(()=>navLayout());sro.observe(appEl);

/* ---------- abilities ---------- */
const AB={storm:{name:'Storm',un:15,cd:75,go(){stormT=6+(RV.storm||0);stormAcc=0;S.st.storm++;banner('STORM!');A('siren');flashA=.3}},over:{name:'Overcharge',un:30,cd:100,go(){if(!lv('drone')){toast('Buy laser drones first');return false}overT=10+(RV.over||0);banner('OVERCHARGE!');A('fanfare')}},
 nb:{name:'Nova Bomb',un:0,ok:()=>nm(7),cd:120,go(){if(!pieces.length)return false;const M=Math.max(W,H);flashA=.9;hstop(.12);if(S.opt.shake&&!RM){shake=24;zoom=.06}ringFx(W/2,CY,M*.8,'#ffd84d',14);ringFx(W/2,CY,M*.5,'#ff6fe0',10);flashFx(W/2,CY,M,'#ff9af0',.9);sparks(W/2,CY,60,'#ffd84d');A('tnt');buzz(90);banner('NOVA BOMB!');
  const td=tapD(lv('pick'))*novaM()*sbv('tap',1)*40;for(const p of pieces.slice()){const d=Math.max(td,p.max*(p.cls===4&&isBoss(S.stage)?.25:1.01));damage(p,d,p.x,p.y,true,'bomb')}}}};
const abOn=a=>a.ok?a.ok():S.best>=a.un,abCdOf=k=>AB[k].cd*Math.max(.2,(1-.05*pe('qc'))*(1-(RV.cd||0)));
for(const k in AB){$('ab-'+k).addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();A('init');if(titleOn||abCd[k]>0||!abOn(AB[k]))return;if(AB[k].go()===false)return;abCd[k]=abCdOf(k);buzz(40)})}
function refreshAb(){for(const k in AB){const a=AB[k],b=$('ab-'+k),on=abOn(a);sH(b,!on||titleOn);if(!on)continue;if(!S.unl['ab_'+k]){S.unl['ab_'+k]=1;if(!titleOn){toast('New ability: '+a.name+'! Tap it to use it.');tip('ab_'+k,'Tap '+a.name+' on the right!')}}
 const act=(k==='storm'&&stormT>0)||(k==='over'&&overT>0);{const pv=Math.round(Math.min(1,abCd[k]/abCdOf(k))*200)/200;if(b._p!==pv){b._p=pv;b.style.setProperty('--p',String(pv))}}b.classList.toggle('ready',abCd[k]<=0);sT($('ab-'+k+'-t'),act?'Active!':abCd[k]>0?Math.ceil(abCd[k])+'s':a.name)}}
function unlockToasts(){if(!S.coach.done)return;for(const u of UPS)if(u.un&&S.best>=u.un&&!S.unl['u_'+u.id]&&performance.now()>unlNext){unlNext=performance.now()+3500;S.unl['u_'+u.id]=1;if(!titleOn)toast('New upgrade unlocked: '+u.name+'!')}}

/* ---------- store & in-app purchases ---------- */
const PLAT=(window.Capacitor&&typeof window.Capacitor.getPlatform==='function'&&window.Capacitor.getPlatform())||'web',AND=PLAT==='android';
if(AND)document.documentElement.classList.add('and');
const CG=!!window.RN_CG,CGS=()=>CG&&window.CrazyGames&&window.CrazyGames.SDK;
const TESTER=!!window.RN_TESTER||CG,WEB=TESTER&&!CG;
if(CG)document.documentElement.classList.add('cg');
if(WEB)document.documentElement.classList.add('web');
const testMode=()=>!(window.Capacitor&&typeof window.Capacitor.isNativePlatform==='function'&&window.Capacitor.isNativePlatform());
// Auto tap (web + mouse only): while on, rocks under the cursor get tapped 8 times a second. Never fires on menus, buttons or empty space.
const AT_MS=125,atOK=()=>testMode()&&window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches;let atX=0,atY=0,atCX=0,atCY=0,atIn=false,atLast=0;
const atTarget=(x,y)=>(ufo&&Math.hypot(ufo.x-x,ufo.y-y)<48)||(comet&&Math.hypot(comet.x-x,comet.y-y)<46)||(jack&&Math.hypot(jack.x-x,jack.y-y)<jack.r+26)||shower.some(m=>Math.hypot(m.x-x,m.y-y)<m.r+20)||hazards.some(h=>Math.hypot(h.x-x,h.y-y)<h.r+18)||pieces.some(p=>Math.hypot(p.x-x,p.y-y)<p.r*1.2+10);
const atUI=()=>{const b=$('atb');if(!b)return;b.hidden=!atOK()||S.tut<3;b.classList.toggle('on',!!S.opt.at);b.setAttribute('aria-pressed',S.opt.at?'true':'false')};
cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=stageR||stage.getBoundingClientRect();atX=e.clientX-b.left;atY=e.clientY-b.top;atCX=e.clientX;atCY=e.clientY;atIn=true});
cv.addEventListener('pointerleave',()=>{atIn=false});
$('atb').addEventListener('click',()=>{A('init');S.opt.at=!S.opt.at;atUI();toast(S.opt.at?'Auto tap on: point at the rocks':'Auto tap off');save()});
function atTick(now){if(!S.opt.at||!atIn||titleOn||intro||S.tut<3||document.hidden||now-atLast<AT_MS)return;atLast=now;if(document.elementFromPoint(atCX,atCY)!==cv||!atTarget(atX,atY))return;hit(atX,atY)}
const RC_KEY=AND?'goog_GxDoTrvscOEYqfnELRsBGOwkORW':'appl_JHoqAkwNahXteumnNICAuorRgME';
const SKINS=[
 {id:'classic',name:'Classic',how:'free',txt:'Evolves as you upgrade',bt:'No bonus'},
 {id:'aurora',name:'Aurora',hl:'#c8fff4',hd:'#16947f',glow:'#5ff2d6',how:'ach',need:8,txt:'Earn 8 trophies',b:{gem:1.15},bt:'+15% gems'},
 {id:'ruby',name:'Ruby',hl:'#ffc0d0',hd:'#b0103a',glow:'#ff4f6a',how:'nova',txt:'Go supernova once',b:{crit:.05},bt:'+5% crit chance'},
 {id:'pulsar',name:'Pulsar',hl:'#e8fbff',hd:'#2a6aff',glow:'#7ad8ff',how:'novas',need:4,txt:'Go Supernova 4 times',b:{tap:1.5,gem:1.25},bt:'+50% tap, +25% gems'},
 {id:'quasar',name:'Quasar',hl:'#fff0ff',hd:'#8a1aff',glow:'#ff9af0',how:'novas',need:15,txt:'Go Supernova 15 times',b:{tap:2,drone:2,gem:1.5},bt:'2× damage, +50% gems'},
 {id:'void',name:'Void',hl:'#ffe8d8',hd:'#5a2ad6',glow:'#b48bff',how:'ach',need:16,txt:'Earn 16 trophies',b:{drone:1.25},bt:'+25% drone damage'},
 {id:'gold',name:'Gold',hl:'#fff1a0',hd:'#c98a12',glow:'#ffd84d',how:'pid',pid:'rocknova.starter',pk:1,txt:'Starter Pack',b:{gem:1.3,tap:1.1},bt:'+30% gems, +10% tap'},
 {id:'ember',name:'Ember',hl:'#ffe0b0',hd:'#ff5a1f',glow:'#ff8a2a',how:'pid',pid:'rocknova.pack2',pk:2,txt:'Explorer Pack',b:{tap:1.4,boss:1.2},bt:'+40% tap, +20% vs bosses'},
 {id:'obsidian',name:'Obsidian',hl:'#e6d6dc',hd:'#271920',glow:'#9a7aff',how:'pid',pid:'rocknova.pack3',pk:3,txt:'Commander Pack',b:{tap:1.5,crit:.1,critp:3},bt:'+50% tap, +10% crit, +3 crit power'},
 {id:'celestial',name:'Celestial',hl:'#ffffff',hd:'#5fb8ff',glow:'#bfe9ff',how:'pid',pid:'rocknova.pack4',pk:4,txt:'Legend Pack',b:{tap:1.6,drone:1.75,comet:2},bt:'+60% tap, +75% drones, 2× comets'},
 {id:'nova',name:'Supernova',hl:'#fff6c0',hd:'#ff3d9a',glow:'#ffd84d',how:'pid',pid:'rocknova.pack5',pk:5,txt:'Cosmic Pack',b:{tap:2,drone:2,gem:1.25},bt:'2× all damage, +25% gems'},
 {id:'titan',name:'Titan',hl:'#ffe9a8',hd:'#6a3a00',glow:'#ffb43d',how:'pid',pid:'rocknova.pack6',pk:6,txt:'Titan Pack',b:{tap:2.5,drone:2.5,gem:1.5,boss:1.5},bt:'2.5× damage, +50% gems, +50% vs bosses'},
 {id:'infinity',name:'Infinity',hl:'#ffffff',hd:'#00e0c0',glow:'#ff6fe0',how:'pid',pid:'rocknova.pack7',pk:7,txt:'Infinity Pack',b:{tap:3,drone:3,gem:2},bt:'3× damage, 2× gems'},
 {id:'singularity',name:'Singularity',hl:'#fff0e6',hd:'#390722',glow:'#c08bff',how:'novas',need:500,txt:'Go Supernova 500 times',b:{tap:2,gem:2},bt:'2× tap, 2× gems'},
 {id:'eternity',name:'Eternity',rb:1,hl:'#ffffff',hd:'#ffcc33',glow:'#fff4b8',how:'novas',need:5000,txt:'Go Supernova 5,000 times',b:{tap:3,drone:3,gem:3,crit:.1,fren:3},bt:'3× damage, 3× gems, +10% crit, +3s frenzy'},
 {id:'eclipse',name:'Eclipse',hl:'#fff2c8',hd:'#2a0f4a',glow:'#ffb84d',how:'pass',txt:'Nova Pass',b:{tap:1.5,gem:1.5},bt:'+50% tap, +50% gems'},
 {id:'gilded',name:'Gilded',hl:'#fff8c0',hd:'#b07800',glow:'#ffe066',how:'event',ev:'gold',txt:'Finish a Gold Rush event',b:{gem:1.4},bt:'+40% gems'},
 {id:'warlord',name:'Warlord',hl:'#ffd0c8',hd:'#8a0a1a',glow:'#ff3d4f',how:'event',ev:'boss',txt:'Finish a Boss Blitz event',b:{boss:1.6,tap:1.2},bt:'+60% vs bosses, +20% tap'},
 {id:'abductor',name:'Abductor',hl:'#e0ffd0',hd:'#1a7a2a',glow:'#7dff3a',how:'event',ev:'ufo',txt:'Finish a UFO Invasion event',b:{drone:1.5},bt:'+50% drone damage'},
 {id:'meteorite',name:'Meteorite',hl:'#ffe0c0',hd:'#7a2a0a',glow:'#ff8a2a',how:'event',ev:'met',txt:'Finish a Meteor Storm event',b:{tap:1.5,crit:.05},bt:'+50% tap, +5% crit'},
 {id:'neon',name:'Neon',hl:'#ffffff',hd:'#ff2ad4',glow:'#ff4fe0',how:'pid',pid:'rocknova.skin.neon',bundle:true,b:{tap:1.25},bt:'+25% tap damage'},
 {id:'lava',name:'Lava',hl:'#ffe08a',hd:'#ff4a1a',glow:'#ff7a1f',how:'pid',pid:'rocknova.skin.lava',bundle:true,b:{boss:1.4},bt:'+40% vs bosses'},
 {id:'candy',name:'Candy',hl:'#ffffff',hd:'#ff6fae',glow:'#ffd0e4',how:'pid',pid:'rocknova.skin.candy',bundle:true,b:{gem:1.25},bt:'+25% gems'},
 {id:'galaxy',name:'Galaxy',hl:'#ffe8d8',hd:'#3a3aff',glow:'#7a8aff',how:'pid',pid:'rocknova.skin.galaxy',bundle:true,b:{fren:2,ffill:.2},bt:'+2s frenzy, fills 20% faster'}
];
const NOB={};
function SB(){const k=SKINS.find(x=>x.id===S.skin);return k&&k.b&&skinOwned(k)?k.b:NOB}
const RMUL={tap:1,drone:1,gem:1,boss:1,comet:1};
const sbv=(key,d)=>{let v=SB()[key];if(v==null)v=d;const r=RV[key]||0;if(RMUL[key])return v*(1+r)*(key==='tap'||key==='drone'?1+(RV.all||0):1)*(key==='tap'?1+.15*pe('ptap'):1);return v+r};
const bossM=()=>isBoss(S.stage)?sbv('boss',1):1;
const fNeed=()=>Math.round(FREN_NEED*(1-sbv('ffill',0)));
const PRODUCTS=[
 {id:'rocknova.starter',type:'once',pack:1,name:'Starter Pack',price:'$1.99',cores:25,gk:150,skin:'gold'},
 {id:'rocknova.pack2',type:'once',pack:2,name:'Explorer Pack',price:'$4.99',cores:75,gk:400,skin:'ember'},
 {id:'rocknova.pack3',type:'once',pack:3,name:'Commander Pack',price:'$9.99',cores:180,gk:1000,skin:'obsidian'},
 {id:'rocknova.pack4',type:'once',pack:4,name:'Legend Pack',price:'$19.99',cores:400,gk:2500,skin:'celestial'},
 {id:'rocknova.pack5',type:'once',pack:5,name:'Cosmic Pack',price:'$49.99',cores:1100,gk:7000,skin:'nova'},
 {id:'rocknova.pack6',type:'once',pack:6,name:'Titan Pack',price:'$79.99',cores:1900,gk:12000,skin:'titan'},
 {id:'rocknova.pack7',type:'once',pack:7,name:'Infinity Pack',price:'$99.99',cores:2600,gk:18000,skin:'infinity'},
 {id:'rocknova.doubler',type:'once',name:'Gem Doubler',price:'$4.99',ic:'greed',desc:'Double every gem you earn, forever'},
 {id:'rocknova.cargo',type:'once',name:'Cargo Plus',price:'$2.99',ic:'cargo',desc:'Drones mine 2× offline and 12 hours longer'},
 {id:'rocknova.aim',type:'once',name:'Auto-aim',price:'$2.99',ic:'aim',desc:'Tap anywhere: every tap locks onto the nearest rock or meteor'},
 {id:'rocknova.skins.all',type:'once',name:'Skin Bundle',price:'$2.99',ic:'pick',desc:'Neon, Lava, Candy and Galaxy pickaxes. Save 25%'},
 {id:'rocknova.pass',type:'sub',name:'Nova Pass',price:'$4.99',ic:'pass',desc:'Every video reward instantly with no videos, 5 Star Cores a day, 2× offline mining and the Eclipse pickaxe. $4.99 a month, renews until you cancel.'},
{id:'rocknova.offer.boss',type:'once',offer:'boss',name:'Boss Breaker',price:'$0.99',cores:20,gk:100,boostH:1,ic:'skull',desc:'20 Star Cores, a big gem haul and 1 hour of ×2 gems'},
{id:'rocknova.offer.nova',type:'once',offer:'nova',name:'Supernova Surge',price:'$2.99',cores:150,gk:400,boostH:4,ic:'surge',desc:'150 Star Cores, a huge gem haul and 4 hours of ×2 gems'},
{id:'rocknova.cores10',type:'cons',name:'10 Cores',price:'$0.99',ic:'core',n:10},
 {id:'rocknova.cores60',type:'cons',name:'60 Cores',price:'$4.99',ic:'core',n:60,tag:'Popular'},
 {id:'rocknova.cores150',type:'cons',name:'150 Cores',price:'$9.99',ic:'core',n:150,tag:'Best value'},
 {id:'rocknova.skin.neon',type:'once',name:'Neon pickaxe',price:'$0.99'},
 {id:'rocknova.skin.lava',type:'once',name:'Lava pickaxe',price:'$0.99'},
 {id:'rocknova.skin.candy',type:'once',name:'Candy pickaxe',price:'$0.99'},
 {id:'rocknova.skin.galaxy',type:'once',name:'Galaxy pickaxe',price:'$0.99'}
];
let storeDirty=true;
const skinOwned=k=>k.how==='free'||(k.how==='pass'&&passOn())||(k.how==='event'&&!!(S.evs&&S.evs[k.ev]))||(k.how==='ach'&&achN()>=k.need)||(k.how==='nova'&&S.st.novas>=1)||(k.how==='novas'&&S.st.novas>=k.need)||(k.how==='pid'&&(!!S.iap[k.pid]||(!!k.bundle&&!!S.iap['rocknova.skins.all'])));
const hsx=(h,sa,l)=>{sa/=100;l/=100;const f=n=>{const k=(n+h/30)%12,c=l-sa*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(c*255).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
const ETQ=Array.from({length:36},(_,i)=>{const h=i*10;return{hl:hsx(h,100,90),hd:hsx((h+35)%360,95,52),glow:hsx((h+70)%360,100,68)}});
let etH=0;const etC=()=>ETQ[((Math.round(etH/10)%36)+36)%36];
const rbv=key=>ETQ.filter((_,i)=>i%3===0).map(c=>c[key]).concat(ETQ[0][key]).join(';');
const msIco=(m,pre)=>{const k=m.sk&&SKINS.find(x=>x.id===m.sk);return `<span class="ico${k?' skico':''}" style="--ic:${m.c}">${k?skinSvg(k,pre):`<svg viewBox="0 0 32 32">${ICONS[m.ic]}</svg>`}</span>`};
function curSkin(){const k=SKINS.find(x=>x.id===S.skin);return k&&k.hl&&skinOwned(k)?k:null}
const IAP={objs:{},prices:{},ready:false,busy:false,
 P(){return NP().Purchases},
 avail(){return !!this.P()&&RC_KEY.indexOf('REPLACE')<0},
 async init(){if(!testMode()&&!this.avail())document.documentElement.classList.add('noiap');$('iapnote').hidden=this.avail()||!testMode();if(CG)$('iapnote').hidden=true;else if(TESTER){$('iapnote').hidden=false;$('iapnote').innerHTML='More pickaxes, the Nova Pass and online backup are in the free iPhone app. <a class="plink" href="https://apps.apple.com/app/id6841028678" target="_blank" rel="noopener">Get it on the App Store</a>'};$('treset').hidden=this.avail()||!testMode()||TESTER;$('testtools').hidden=!testMode()||TESTER;if(!this.avail())return;try{await this.P().configure({apiKey:RC_KEY});const r=await this.P().getProducts({productIdentifiers:PRODUCTS.map(p=>p.id),type:'NON_SUBSCRIPTION'});for(const p of (r&&r.products)||[]){this.objs[p.identifier]=p;this.prices[p.identifier]=p.priceString}try{const r2=await this.P().getProducts({productIdentifiers:[PASS_ID],type:'SUBSCRIPTION'});for(const p of (r2&&r2.products)||[]){/* Google names it rocknova.pass:monthly (product:base plan) */const id=String(p.identifier).startsWith(PASS_ID)?PASS_ID:p.identifier;this.objs[id]=p;this.prices[id]=p.priceString}}catch(e){}this.ready=true;const c=await this.P().getCustomerInfo();this.apply(c&&c.customerInfo,true);storeDirty=true}catch(e){console.warn('store init',e)}},
 apply(ci,quiet){if(!ci)return;const xd=ci.allExpirationDates||{},xk=Object.keys(xd).filter(k=>k===PASS_ID||k.startsWith(PASS_ID+':')).sort((a,b)=>Date.parse(xd[b]||0)-Date.parse(xd[a]||0))[0],ex=xk?xd[xk]:null,wasP=passOn();if(ex){const t=Date.parse(ex);if(isFinite(t)){S.pass.until=t;storeDirty=true;save()}}if(!wasP&&passOn()&&!quiet)passWelcome();const ids=new Set([...(ci.allPurchasedProductIdentifiers||[]),...((ci.nonSubscriptionTransactions||[]).map(t=>t.productIdentifier))]);let n=0;for(const p of PRODUCTS)if(p.type==='once'&&ids.has(p.id)&&!S.iap[p.id]){grantP(p,quiet);n++}return n},
 async buy(p){if(CG)return;if(!this.avail()){if(TESTER){toast('Purchases are in the free iPhone app.');return}if(testMode())testBuy(p);else toast('The store is not set up yet');return}if(this.busy)return;const o=this.objs[p.id];if(!o){toast('The store is not available right now. Try again soon.');return}
  this.busy=true;busyOn(AND?'Opening Google Play...':'Opening the App Store...');try{const r=await this.P().purchaseStoreProduct({product:o});busyOff();TK.hit('iap');if(p.type==='sub'){this.apply(r&&r.customerInfo,true);if(passOn())passWelcome()}else grantP(p)}catch(e){const c=e&&(e.userCancelled||String(e.code)==='1');if(!c)toastNow('Purchase did not go through. You were not charged.')}busyOff();this.busy=false},
 refresh(){if(!this.ready)return;this.P().getCustomerInfo().then(c=>this.apply(c&&c.customerInfo,true)).catch(()=>{})},
 async restore(){if(!this.avail()){toast(testMode()?'Test mode: your test purchases are saved on this device':'The store is not set up yet');return}try{const r=await this.P().restorePurchases();const wp=passOn(),n=this.apply(r&&r.customerInfo,true);toast(n||(!wp&&passOn())?'Purchases restored!':'Nothing new to restore')}catch(e){toast('Could not restore right now. Try again soon.')}}
};
/* ---------- rewarded videos (opt-in only, never forced) ---------- */
const ADMOB_OFF=true;
const ADMOB_REWARDED=AND?'ca-app-pub-3651966969093544/4716389915':'ca-app-pub-3651966969093544/5214271298';
const AD_GSTEP=600e3,AD_GCAP=4*3600e3,PLAY='<svg class="pl" viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5Z" fill="currentColor"/></svg>';
let shopN=0,adBusy=false,adSimR=null,adSimI=0,bossAdUsed=false,ttNoFill=false,nsAdG=0,nsMb=1,adHudK='',adBossK='',shopDotK='';
const ADLOG=[];function adl(m){const d=new Date();ADLOG.push(String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0')+' '+m);while(ADLOG.length>24)ADLOG.shift();const e=$('adlog');if(e&&TF){e.hidden=false;e.textContent='Ad debug (TestFlight only, tap for the LevelPlay test suite)\n'+(LP.id?'Ad ID: '+LP.id+'\n':'')+ADLOG.join('\n');if(!e.onclick)e.onclick=()=>LP.suite()}}
const emsg=e=>{try{const v=e&&(e.message||e.errorMessage||e.code);return String(v||e).slice(0,140)}catch(x){return '?'}};
/* Unity LevelPlay (iOS and, from build 127, Android) serves every reward video; with no video the player gets the usual half reward.
   AdMob is off from build 128 (ADMOB_OFF): the AdMob account was rejected (Dec 7), so it could never fill and only made players wait.
   The AdMob plugin stays in the apps for one job only: the iPhone tracking prompt (ADS.att). If Google ever approves the account,
   add AdMob inside LevelPlay as a bidding network instead of turning this back on.
   iOS app 2a4e89ea5 / ad unit Rewarded_iOS; Android app 2a747d815 / ad unit Rewarded_Android (networks: ironSource Ads + Unity Ads, Android game 800525008) */
const LP_KEY=AND?'2a747d815':'2a4e89ea5',LP_UNIT=AND?'y7wzoaepp5b3ybbl':'0cjbd86uks7fjf7d';
const LP={sp:null,
 P(){return NP().RNLevelPlay},
 on(){return !!this.P()&&!!LP_KEY&&!!LP_UNIT},
 start(){if(!this.on())return Promise.resolve(false);this.getId();if(!this.sp)this.sp=this.P().start(Object.assign({appKey:LP_KEY,adUnitId:LP_UNIT,testSuite:!!TF},S.opt.adc?{consent:S.opt.adc===1}:{})).then(r=>{if(r&&r.ok){adl('LevelPlay init ok');return true}adl('LevelPlay init error: '+emsg(r&&r.error));this.sp=null;return false},e=>{adl('LevelPlay init error: '+emsg(e));this.sp=null;return false});return this.sp},
 async play(){const tmo=(q,ms)=>Promise.race([q,new Promise(r=>setTimeout(()=>r(null),ms))]);if(!await tmo(this.start(),10000))return 'none';
  const l=await tmo(this.P().load(),8000);adl('LevelPlay: '+(l&&l.ready?'loaded':'no video'+(l&&l.error?' ('+emsg(l.error)+')':l?'':' (timeout)')));if(!(l&&l.ready))return 'none';
  const r=await tmo(this.P().show(),150000);const v=(r&&r.result)||'none';adl('LevelPlay video: '+v+(r&&r.error?' ('+emsg(r.error)+')':''));return v},
 id:'',getId(){if(!TF||!this.on()||this.id||!this.P().adId)return;try{this.P().adId().then(r=>{if(r&&r.id){this.id=r.id;adl('Ad ID ready')}}).catch(()=>{})}catch(e){}},suite(){if(!TF||!this.on())return;this.start().then(ok=>{if(ok)this.P().testSuite().then(r=>{if(!(r&&r.ok))adl('LevelPlay test suite not available')},()=>{})})}
};
const ADS={prep:null,inited:false,attAsked:false,failAt:0,
 P(){return NP().AdMob},
 native(){return !ADMOB_OFF&&!!this.P()&&ADMOB_REWARDED.indexOf('REPLACE')<0},
 on(){return this.native()||LP.on()||testMode()},
 cgShow(){adBusy=true;A('setMuted',true);return new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;adBusy=false;let cm=false;try{const q=CGS();cm=!!(q&&q.game.settings&&q.game.settings.muteAudio)}catch(e){}A('setMuted',!!S.opt.muted||cm);last=performance.now();res(v)};try{const sdk=CGS();if(!sdk){fin('none');return}sdk.ad.requestAd('rewarded',{adStarted:()=>{},adFinished:()=>fin('ok'),adError:()=>fin('none')})}catch(e){fin('none')}setTimeout(()=>fin('none'),90000)})},
 async init(){if(!this.native()||this.inited)return;this.inited=true;const P=this.P();try{await P.initialize({maxAdContentRating:'General'});try{const c=await P.requestConsentInfo();if(c&&c.isConsentFormAvailable&&c.status==='REQUIRED')await P.showConsentForm()}catch(e){}this.load();adl('AdMob init ok')}catch(e){adl('AdMob init error: '+emsg(e))}},
 load(){if(!this.native()||this.prep)return;this.prep=this.P().prepareRewardVideoAd({adId:ADMOB_REWARDED,isTesting:!!TF,npa:S.opt.adc===2}).then(()=>true,()=>false).then(ok=>{if(!ok){this.prep=null;this.failAt=Date.now()}return ok})},
 async att(){if(this.attAsked)return;this.attAsked=true;try{const t=await this.P().trackingAuthorizationStatus();if(t&&t.status==='notDetermined')await this.P().requestTrackingAuthorization()}catch(e){}},
 async show(sec){if(adBusy)return 'busy';if(CG){busyOff();return this.cgShow()}if(!this.native()&&!LP.on())return testMode()?this.sim(sec):'none';if(!LP.on()&&this.inited&&!this.prep&&this.failAt&&Date.now()-this.failAt<90e3){adl('Video tapped');adl('AdMob: no video (failed '+Math.round((Date.now()-this.failAt)/1e3)+'s ago)');this.load();return 'none'}
  adBusy=true;A('setMuted',true);const P=this.P(),hs=[];
  try{await this.att();if(LP.on()){adl('Video tapped');const lr=await LP.play();if(lr!=='none')return lr;if(!this.native())return 'none';adl('Trying AdMob')}await this.init();const tmo=(q,ms)=>Promise.race([q,new Promise(r=>setTimeout(()=>r(false),ms))]);if(!LP.on())adl('Video tapped');let ok=this.prep?await tmo(this.prep,6000):false;this.prep=null;if(!ok)ok=await tmo(P.prepareRewardVideoAd({adId:ADMOB_REWARDED,isTesting:!!TF,npa:S.opt.adc===2}).then(()=>true,e=>{this.failAt=Date.now();adl('AdMob load error: '+emsg(e));return false}),8000);adl('AdMob: '+(ok?'loaded':'no video'));if(!ok)return 'none';
   let got=false;
   return await new Promise(res=>{let done=false;const fin=v=>{if(!done){done=true;res(v)}};
    const L=(ev,f)=>{try{const h=P.addListener(ev,f);if(h&&h.then)h.then(x=>hs.push(x));else if(h)hs.push(h)}catch(e){}};
    L('onRewardedVideoAdReward',()=>{got=true});
    L('onRewardedVideoAdDismissed',()=>setTimeout(()=>fin(got?'ok':'skip'),300));
    L('onRewardedVideoAdFailedToShow',()=>fin('none'));
    P.showRewardVideoAd().then(()=>{got=true},()=>setTimeout(()=>fin(got?'ok':'none'),300));
    setTimeout(()=>fin(got?'ok':'none'),150000)})}
  catch(e){return 'none'}
  finally{setTimeout(()=>{for(const h of hs)try{h.remove()}catch(e){}},500);adBusy=false;A('setMuted',!!S.opt.muted);last=performance.now();setTimeout(()=>this.load(),800)}},
 sim(sec){busyOff();if(ttNoFill)return Promise.resolve('none');adBusy=true;A('setMuted',true);return new Promise(res=>{adSimR=res;let n=sec||5;$('adsimt').textContent=n;$('adsimx').textContent='Close (no reward)';$('adsim').hidden=false;clearInterval(adSimI);adSimI=setInterval(()=>{n--;$('adsimt').textContent=Math.max(0,n);if(n<=0){clearInterval(adSimI);$('adsimx').textContent='Collect reward';adSimR&&(adSimR.ok=1)}},1000)})},
 simEnd(){const r=adSimR;if(!r)return;adSimR=null;clearInterval(adSimI);$('adsim').hidden=true;adBusy=false;A('setMuted',!!S.opt.muted);last=performance.now();r(r.ok?'ok':'skip')}
};
$('adsimx').addEventListener('click',()=>ADS.simEnd());
/* Ad consent for Europe (EEA, UK, Switzerland; picked by the device time zone): asked once, before any ad service starts.
   S.opt.adc: 0 = not asked, 1 = allow, 2 = no. Changeable in Settings > Ad privacy. */
const EU_TZ=/^(Europe\/|Atlantic\/(Azores|Madeira|Canary|Reykjavik|Faroe)|Arctic\/Longyearbyen|Africa\/Ceuta|Asia\/(Nicosia|Famagusta)|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne))/;
const adEU=()=>{try{return EU_TZ.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'')}catch(e){return false}};
const adsNat=()=>ADS.native()||LP.on();
let adAskP=null;
function adAsk(force){if(!adsNat())return Promise.resolve();if(!force&&(!adEU()||S.opt.adc))return Promise.resolve();if(adAskP)return adAskP;
 adAskP=acAsk({t:'Ads and your data',p:'RockNova has optional reward videos. Can our ad partners use your data to show ads that fit you? Videos and rewards work the same either way.',ok:'Allow',no:'No thanks',info:1}).then(r=>{adAskP=null;S.opt.adc=r==='no'?2:1;save(true);
  try{const P=LP.on()&&LP.P();if(P&&P.setConsent)P.setConsent({consent:S.opt.adc===1}).catch(()=>{})}catch(e){}if(force)toast('Ad choice saved')},()=>{adAskP=null});return adAskP}
/* When no video is available the player gets a smaller bonus instead, at most FB_MAX times a day and only while online.
   Not capped on CrazyGames: during Basic Launch their ads are switched off (adError 'adsDisabled') and their rules say a video button must never do nothing. */
/* No cap where no ad network can fill: CrazyGames Basic Launch (ads off) and an Android app without the LevelPlay plugin (builds before 127), or the video buttons would go dead after 5 taps. */
const FB_MAX=5,fbOk=()=>{const k=dayKey();if(S.ad.fbd!==k){S.ad.fbd=k;S.ad.fbn=0}return CG||(AND&&!LP.on())||(navigator.onLine!==false&&(S.ad.fbn||0)<FB_MAX)};
async function watchAd(full,half,sec){if(passOn()){full();A('trophy');buzz(20);return true}if(adBusy)return false;await adAsk();if(adBusy)return false;busyOn('Loading video...');TK.hit('ad_tap');let r;try{r=await ADS.show(sec)}finally{busyOff()}TK.hit(r==='ok'?'ad_ok':r==='none'?'ad_none':'ad_skip');if(r==='ok'){full();A('trophy');buzz(20);return true}
 if(r==='none'){if(half&&fbOk()){S.ad.fbn=(S.ad.fbn||0)+1;half();toastNow('No video right now, so here is a smaller bonus');save();return true}toastNow('No video right now. Try again soon.');return !half}
 if(r==='skip')toastNow('Watch to the end to get the reward');return false}
const clk=sec=>{sec=Math.max(0,Math.ceil(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),x=sec%60;return h?`${h}:${String(m).padStart(2,'0')}:${String(x).padStart(2,'0')}`:`${m}:${String(x).padStart(2,'0')}`};
function adGem(){if(adBusy)return;const left=S.ad.gemUntil-Date.now();if(left>AD_GCAP-AD_GSTEP+1000){toast('Gem boost is maxed at 4 hours');return}
 const add=ms=>{S.ad.gemUntil=Math.min(Date.now()+AD_GCAP,Math.max(Date.now(),S.ad.gemUntil)+ms);storeDirty=true;adHudK='';save()};
 watchAd(()=>{add(AD_GSTEP);toast('×2 gems! +10 minutes')},()=>add(AD_GSTEP/2))}
/* free rewards are sized from the player's own recent gem income (S.rate, gems per minute of play), never less than the old stage-based amount */
const recentG=m=>Math.max(0,(S&&S.rate)||0)*m;
const coreR=(b,f)=>S.st.novas>=1?Math.max(b,Math.round(vaultCap()*f)):b;
/* paid Star Cores grow with the player's Core Vault after the first Supernova (listed amount x vault/25), so they stay worth buying */
const pcN=n=>Math.round(n*(S.st.novas>=1?Math.max(1,vaultCap()/25):1)),cf=n=>n<1e4?Math.round(n).toLocaleString('en-US'):fmt(n),pname=p=>p.n?cf(pcN(p.n))+' Cores':p.name;
/* paid gem hauls: never less than the old stage-based amount, and at least gk/5 minutes of the player's recent income (Starter 30 min ... Infinity 60 h) */
const pkG=p=>Math.max(baseGem(Math.max(S.stage,10))*p.gk*(p.offer?offM():gemM()),recentG(p.gk/5));
const chestR=()=>({g:Math.max(baseGem(Math.max(S.stage,10))*40*offM(),recentG(3)),c:S.st.novas>=1?coreR(2,.03):0});
function adChest(){if(adBusy||S.ad.chest===dayKey())return;const R=chestR();
 const give=(g,c)=>{S.ad.chest=dayKey();S.gems+=g;S.total+=g;spawnGems(W/2,CY,1e-9,12);ringFx(W/2,CY,160,'#ffd84d',8);if(c){S.cores+=c;S.coresTotal+=c}A('fanfare');banner('DAILY CHEST!');toast('+'+fmt(g)+' gems'+(c?` and +${c} Star Cores`:''));storeDirty=true;aDirty=true;save()};
 watchAd(()=>give(R.g,R.c),()=>give(R.g/2,0))}
const WARP_CD=24*3600e3,WARP_S=1800;let warpTo=0;
const warpG=()=>Math.max(offlineCalc(WARP_S),baseGem(Math.max(S.stage,10))*15*offM(),recentG(5));
function adWarp(){if(adBusy)return;const now=Date.now();if(now-(S.ad.warp||0)<WARP_CD)return;
 const give=f=>{const t=Date.now();S.ad.warp=t;const g=warpG()*f;S.gems+=g;S.total+=g;let n=0;
  for(const s of ((S.ex&&S.ex.slots)||[]))if(s&&s.end>t){s.end=Math.max(t,s.end-WARP_S*1000*f);n++}
  spawnGems(W/2,CY,1e-9,12);ringFx(W/2,CY,160,'#5ff2d6',8);A('fanfare');banner('TIME WARP!');toast('+'+fmt(g)+' gems from 30 minutes of mining');if(n)setTimeout(()=>toast('Your ships are 30 minutes closer'),1200);
  storeDirty=true;expDirty=true;save()};
 watchAd(()=>give(1),()=>give(.5))}
function renderFree(){const on=vOn()||passOn();$('freesec').hidden=$('freebies').hidden=!on;if(!on)return;const R=chestR(),rd=S.ad.chest!==dayKey(),left=S.ad.gemUntil-Date.now();
 $('freebies').innerHTML=`<div class="pr free">${icoH('chest','#ffd84d')}<b>Daily chest</b><small>${fmt(R.g)} gems${R.c?` + ${R.c} Star Cores`:''}</small>${rd?`<button class="buy adb" data-ad="chest">${vIc()}Free</button>`:'<button class="buy owned" disabled>Back tomorrow</button>'}</div>`+
 `<div class="pr free">${icoH('greed','#5ff2d6')}<b>×2 gems</b><small>${left>0?clk(left/1000)+' left. ':''}+10 min per video, up to 4 hours</small>${left>AD_GCAP-AD_GSTEP+1000?'<button class="buy owned" disabled>Maxed</button>':`<button class="buy adb" data-ad="gem">${vIc()}Free</button>`}</div>`+
 (()=>{const wl=WARP_CD-(Date.now()-(S.ad.warp||0));clearTimeout(warpTo);if(wl>0)warpTo=setTimeout(()=>{storeDirty=true},Math.min(wl,60e3)+50);return `<div class="pr free">${icoH('hourglass','#5ff2d6')}<b>Time warp</b><small>Skip ahead 30 minutes: ${fmt(warpG())} gems from mining, and ships come back sooner</small>${wl>0?`<button class="buy owned" disabled>Back in ${Math.floor(Math.ceil(wl/60e3)/60)}h ${Math.ceil(wl/60e3)%60}m</button>`:`<button class="buy adb" data-ad="warp">${vIc()}Free</button>`}</div>`})()+passDrop()}
const vaultCap=()=>Math.round(50+.4*(S.vgain||0)),vMin=()=>Math.max(5,Math.ceil(vaultCap()*.2));
function vaultAdd(x){const cap=vaultCap(),was=S.vault;S.vault=Math.min(cap,(S.vault||0)+x);if(S.vault>=cap&&was<cap&&!S.vfull){S.vfull=1;if(vOn())setTimeout(()=>toast('Your Core Vault is full! Break it open in the Store'),900)}storeDirty=true}
function vaultOpen(){if(adBusy)return;if(S.vault<vMin()){toast('The vault needs '+fmt(vMin())+' cores first');return}
 watchAd(()=>{const g=Math.floor(S.vault);S.cores+=g;S.vault=0;S.vfull=0;storeDirty=true;aDirty=true;save('hard');banner('VAULT OPEN!');flashA=.35;A('trophy');buzz(30);ringFx(W/2,CY,160,'#ffd84d',8);for(let i=0;i<24;i++)glowP(W/2,CY,(Math.random()-.5)*600,(Math.random()-.5)*600,8+Math.random()*10,'#ffd84d',.8);toast(`+${fmt(g)} Star Cores from the Vault!`)},null,30)}
function renderVault(){const vc=vaultCap(),vv=Math.floor(S.vault),full=S.vault>=vc,ok=S.vault>=vMin();$('vault').hidden=!vOn();if(!vOn())return;
 $('vault').innerHTML=`<div class="vault${full?' full':''}">${icoH('vault','#ffd84d')}<div class="vt"><b>Core Vault</b><small>${full?'Full! It stops filling until you break it open.':'Fills with Star Cores every time you reach a new stage. Bigger after every Supernova.'}</small></div><div class="vbar"><i style="width:${Math.min(100,S.vault/vc*100).toFixed(1)}%"></i><span>${fmt(vv)} / ${fmt(vc)} Star Cores</span></div>${ok?`<button class="buy adb" data-ad="vault">${vIc()}${passOn()?'Break it open':'Watch a video to break it open'}</button>`:`<button class="buy owned" disabled>Opens at ${fmt(vMin())} cores</button>`}</div>`}
function adHud(){evHud();cdTick();const on=vOn()&&!titleOn;passHud();
 {const b=$('adgb');let k='';if(on&&S.best>=4&&S.tut>=3){const left=S.ad.gemUntil-Date.now();k=left>0?'on|×2 gems · '+clk(left/1000)+(left<AD_GCAP-AD_GSTEP+1000?' +':''):'off'}if(k!==adHudK){adHudK=k;b.hidden=!k;b.classList.toggle('on',k.startsWith('on'));b.innerHTML=k==='off'?vIc()+'×2 gems':k.slice(3)}}
 {const b=$('adboss'),k=on&&bossT>0&&bossT<15&&!bossAdUsed&&!clearing&&novaT<=0&&S.tut>=3?'1':'';if(k!==adBossK){adBossK=k;b.hidden=!k}}
 {const n=(on&&S.ad.chest!==dayKey()&&S.best>=4?1:0)+(vOn()&&S.vault>=vaultCap()?1:0)+(passOn()&&S.pass.day!==dayKey()?1:0)+offersLive().length;shopN=n}}
$('adgb').addEventListener('click',()=>{A('init');adGem()});
$('adboss').addEventListener('click',async()=>{A('init');if(bossT<=0||bossAdUsed||adBusy)return;bossAdUsed=true;adBossK='x';const used=await watchAd(()=>{bossT+=30;float(W/2,CY-120,'+30s','#ffd84d',40,1)},()=>{bossT+=15;float(W/2,CY-120,'+15s','#ffd84d',40,1)});if(!used){bossAdUsed=false;adBossK='x'}});
$('nsad').addEventListener('click',async()=>{A('init');const g=nsAdG;if(!g||adBusy)return;nsAdG=0;$('nsad').hidden=true;
 const give=x=>{x=Math.floor(x);if(x<1)return;S.cores+=x;S.coresTotal+=x;nsAnim={g:g+x,t:0};$('nsm').textContent=`${dmgB(nsMb)} → ${dmgB(novaML())}`;ringFx(W/2,CY,200,'#ffd84d',10);aDirty=true;storeDirty=true;save()};
 const used=await watchAd(()=>give(g),()=>give(Math.max(1,g*.25)));if(!used){nsAdG=g;$('nsad').hidden=false}});
/* ---------- Nova Pass ---------- */
const PASS_ID='rocknova.pass',EULA_URL='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',PRIVACY_URL='https://huntcollectivellc.com/rocknova/privacy';
const privUrl=()=>PRIVACY_URL.indexOf('REPLACE')<0?PRIVACY_URL:'store/privacy.html';
const STARI='<svg class="pl" viewBox="0 0 12 12"><path d="M6 .6l1.5 3.6 3.9.3-3 2.5.9 3.8L6 8.8 2.7 10.8l.9-3.8-3-2.5 3.9-.3Z" fill="currentColor"/></svg>';
let ofrOpen=false,passK='',cdT=0;
const passOn=()=>!!(S&&S.pass&&S.pass.until>Date.now());
const vOn=()=>ADS.on()||passOn();
const vIc=()=>passOn()?STARI:PLAY;
const vT=t=>passOn()?t.replace('Watch a video: ','Nova Pass: '):t;
function passWelcome(){S.skin='eclipse';banner('NOVA PASS!');flashA=.35;A('trophy');buzz(30);ringFx(W/2,CY,180,'#ffb84d',9);toast('Nova Pass is on! Eclipse pickaxe equipped');storeDirty=true;adHudK='';save()}
function passDrop(){if(!passOn())return '';const rd=S.pass.day!==dayKey();return `<div class="pr free">${icoH('pass','#ffb84d')}<b>Pass daily drop</b><small>${cf(pcN(5))} Star Cores</small>${rd?`<button class="buy adb" data-ad="pass">${STARI}Claim</button>`:'<button class="buy owned" disabled>Back tomorrow</button>'}</div>`}
function passClaim(){if(!passOn()||S.pass.day===dayKey())return;S.pass.day=dayKey();{const c=pcN(5);S.cores+=c;S.coresTotal+=c;toast('+'+cf(c)+' Star Cores from your Nova Pass')}A('fanfare');ringFx(W/2,CY,160,'#ffb84d',8);storeDirty=true;aDirty=true;save()}
function renderPass(){const el=$('passcard'),p=PRODUCTS.find(x=>x.id===PASS_ID);if(!(IAP.avail()||testMode())){el.innerHTML='';return}const on=passOn(),pr=priceOf(p);
 el.innerHTML=`<div class="pass${on?' on':''}" data-pid="${PASS_ID}"><div class="ph">${icoH('pass','#ffb84d')}<div><b>Nova Pass</b><small>${on?'Active until '+new Date(S.pass.until).toLocaleDateString():pr+' a month'}</small></div></div><ul><li>Every video reward instantly, no videos</li><li>${cf(pcN(5))} Star Cores every day</li><li>2× offline mining</li><li>Eclipse pickaxe: +50% tap, +50% gems</li></ul>${on?'<a class="buy owned plink" href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener">Manage subscription</a>':`<button class="buy" data-buy="${PASS_ID}">Start Nova Pass · ${pr}/month</button>`}<p class="fine">${pr} a month. Renews automatically until you cancel. Cancel anytime in Settings › your name › Subscriptions, at least 24 hours before it renews. <a href="${EULA_URL}" target="_blank" rel="noopener">Terms of Use</a> · <a href="${privUrl()}" target="_blank" rel="noopener">Privacy Policy</a></p></div>`}
function passHud(){const k=passOn()?'p':'v';if(k===passK)return;passK=k;adHudK='';$('wbad').innerHTML=vIc()+vT('Watch a video: collect ×2');$('adboss').innerHTML=vIc()+'+30s';storeDirty=true;if(S.skin!=='classic'){const sk=SKINS.find(x=>x.id===S.skin);if(sk&&!skinOwned(sk))S.skin='classic'}}
/* ---------- limited-time offers (each shows once, for 48 hours) ---------- */
const OFR_MS=48*3600e3;
const offersLive=()=>PRODUCTS.filter(p=>p.offer&&S.offers[p.offer]&&!S.iap[p.id]&&S.offers[p.offer]+OFR_MS>Date.now());
function offerStart(k){if(TESTER||S.offers[k]||S.tut<3||!(IAP.avail()||testMode()))return;const p=PRODUCTS.find(x=>x.offer===k);if(!p||S.iap[p.id])return;S.offers[k]=Date.now();save();storeDirty=true;setTimeout(()=>showOffer(p),1700)}
function offerDesc(p){const g=pkG(p);return cf(pcN(p.cores))+' Star Cores, '+fmt(g)+' gems and '+(p.boostH===1?'1 hour':p.boostH+' hours')+' of ×2 gems'}
function showOffer(p){if(busyTap()||novaT>0||!$('ns').hidden||!$('nc').hidden){setTimeout(()=>showOffer(p),1200);return}ofrOpen=true;$('ofrico').innerHTML=icoH(p.ic,'#ffd84d');$('ofrname').textContent=p.name;$('ofrdesc').textContent=offerDesc(p);$('ofrbuy').dataset.buy=p.id;$('ofrbuy').textContent=priceOf(p);$('ofrt').dataset.end=S.offers[p.offer]+OFR_MS;cdTick(true);$('ofr').hidden=false;A('fanfare')}
$('ofrno').addEventListener('click',()=>{$('ofr').hidden=true;ofrOpen=false;toast('It stays in the Store until the timer runs out')});
$('ofrbuy').addEventListener('click',()=>{A('init');IAP.buy(PRODUCTS.find(p=>p.id===$('ofrbuy').dataset.buy))});
function renderOffers(){$('offers').innerHTML=offersLive().map(p=>`<div class="offer" data-pid="${p.id}"><i class="ofx" aria-hidden="true"><i></i><i></i><i></i></i>${icoH(p.ic,'#ffd84d')}<div class="ot"><em>Limited offer · <span class="cd" data-end="${S.offers[p.offer]+OFR_MS}"></span> left</em><b>${p.name}</b><small>${offerDesc(p)}</small></div><button class="buy" data-buy="${p.id}">${priceOf(p)}</button></div>`).join('');cdTick(true)}
const dur=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/3600e3),m=Math.floor(ms%3600e3/60e3),x=Math.floor(ms%60e3/1e3);return d?`${d}d ${h}h`:h?`${h}h ${String(m).padStart(2,'0')}m`:`${m}:${String(x).padStart(2,'0')}`};
function cdTick(force){const n=Date.now();if(!force&&n-cdT<1000)return;cdT=n;for(const el of document.querySelectorAll('.cd[data-end]'))el.textContent=dur(+el.dataset.end-n);if(ofrOpen&&+$('ofrt').dataset.end<=n){$('ofr').hidden=true;ofrOpen=false}{const oc=$('offers').children;if(oc&&offersLive().length!==oc.length)storeDirty=true}}
/* ---------- weekly Rock Race ---------- */
function wkStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
const wkKey=()=>dk(wkStart());
const wkOn=()=>S.best>=40||S.st.novas>0;
function wkCheck(){const k=wkKey();if(!S.wk||S.wk.k!==k)S.wk={k,base:Math.max(40,S.best),best:S.stage,got:0}}
const wkT=()=>{const b=S.wk.base,t1=Math.max(20,Math.round(b*.5)),t2=Math.max(t1+5,Math.round(b*.8));return [t1,t2,Math.max(t2+5,b+5)]};
const wkR=i=>{const v=vaultCap();return [Math.max(3,Math.round(v*.06)),Math.max(8,Math.round(v*.15)),Math.max(20,Math.round(v*.4))][i]};
let gcWT=0;function gcW(now){if(!S.wk||!S.wk.best)return;const t=Date.now();if(!now&&t-gcWT<20000)return;gcWT=t;if(lbOk())nat('CapacitorGameConnect','submitScore',{leaderboardID:'rocknova.weekly',totalScoreAmount:S.wk.best})}
function wkAward(){const T=wkT();while(S.wk.got<3&&S.wk.best>=T[S.wk.got]){const r=wkR(S.wk.got);S.cores+=r;S.wk.got++;const n=S.wk.got;if(n===3)S.st.race++;setTimeout(()=>{banner(n===3?'RACE CHAMPION!':'RACE TIER '+n+'!');toast(`Weekly Rock Race: +${r} Star Cores`)},1000);aDirty=true}gcW();save()}
function renderRace(){if(!wkOn()){$('race').innerHTML='';return}wkCheck();const T=wkT(),end=wkStart().getTime()+7*864e5,gc=!!NP().CapacitorGameConnect;
 $('race').innerHTML=`<div class="race"><div class="rh">${icoH('flag','#5ff2d6')}<div><b>Weekly Rock Race</b><small>Best stage this week: <span class="hi">${S.wk.best||'none yet'}</span> · resets in <span class="cd" data-end="${end}"></span></small></div></div><div class="rtiers">${T.map((t,i)=>`<div class="rt${S.wk.got>i?' got':''}"><em>Stage ${t}</em><span>+${wkR(i)} cores</span></div>`).join('')}</div>${gc&&lbOk()?'<button class="restore" id="lbw">See this week\'s leaderboard</button>':''}</div>`;cdTick(true)}
/* ---------- How to play (Settings) ---------- */
const HTP=[
 ["rock","#ffb15a","Smash rocks","Tap rocks to break them. The pieces drop gems. Break enough to clear the stage.",null,null],
 ["pick","#ffd84d","Upgrades","Spend gems to hit harder. Drones mine for you, even when the game is closed.",null,null],
 ["skull","#ff4f6a","Bosses","A boss shows up every 5 stages. Break it before time runs out, or you go back one stage.",null,null],
 ["storm","#c58bff","Abilities","Special moves you tap to use. They recharge over time. Storm at stage 15, Overcharge at stage 30, Nova Bomb at Supernova #7.",()=>S.best>=15||S.st.novas>0,15],
 ["quest","#5ff2d6","Events","Thursday to Saturday: a 3-day event with prizes. Weekends: double gems. Wednesdays: more comets.",()=>S.best>=4||S.st.novas>0,4],
 ["jackpot","#ffd84d","Jackpot rock","A glowing rock with a 7 on it. Tap it to spin for a prize.",()=>S.best>=12||S.st.novas>0,12],
 ["rocket","#7fd0ff","Expeditions","Send ships on trips. They bring back gems and relics, even when the game is closed.",()=>expOn(),15],
 ["relic","#ff9af0","Relics","Items that boost you forever. Duplicates make them stronger. Collect a full set of 4 for a bonus.",()=>expOn(),15],
 ["core","#ffb43d","Supernova","From stage 100 you can start over for Star Cores. Star Cores give more damage forever and buy Star perks. You keep relics, pickaxes and trophies.",null,null]];
let htpK='';function renderHelp(){const el=$('htp');if(!el)return;const nv=S.st.novas>0,k=HTP.map(h=>h[4]&&!h[4]()?0:1).join('')+UPS.map(u=>u.un&&S.best<u.un?0:1).join('')+(nv?1:0);if(k===htpK&&el.childElementCount)return;htpK=k;
 const op=new Set([...el.querySelectorAll('details[open]')].map(d=>d.dataset.k));
 const row=(key,ic,c,name,desc,lk)=>`<details class="htp${lk?' lk':''}" data-k="${key}"${op.has(key)?' open':''}><summary>${icoH(ic,c)}<span class="hn"><b>${name}</b>${lk?`<em>${lk}</em>`:''}</span></summary><small>${desc}</small></details>`;
 const grp=(key,t,rows)=>`<details class="hg" data-k="${key}"${op.has(key)?' open':''}><summary>${t}</summary><div class="hgw">${rows}</div></details>`;
 el.innerHTML=grp('g-basic','Basics',HTP.map(h=>row('h-'+h[0]+h[2].length,h[0],h[1],h[2],h[3],h[4]&&!h[4]()?'Unlocks at stage '+h[5]:'')).join(''))
  +grp('g-up','Upgrades',UPS.map(u=>row('u-'+u.id,u.id,u.c,u.name,UDESC[u.id],u.un&&S.best<u.un?'Unlocks at stage '+u.un:'')).join(''))
  +grp('g-perk','Star perks',PERKS.map(u=>row('k-'+u.id,u.id,u.c,u.name,PDESC[u.id],nv?'':'Unlocks after your first Supernova')).join(''))}
/* ---------- 3-day events (Thursday to Saturday), rotating weekly ---------- */
const EVS=[
 {id:'gold',name:'Gold Rush',ic:'goldrock',c:'#ffd84d',txt:'Gold rocks are 3× as common. Every gold chunk you smash scores a point.',skin:'gilded'},
 {id:'boss',name:'Boss Blitz',ic:'skull',c:'#ff4f6a',txt:'Bosses drop 2× gems. Every boss you beat scores 3 points.',skin:'warlord'},
 {id:'ufo',name:'UFO Invasion',ic:'ufo',c:'#7dff3a',txt:'UFOs show up 3× as often. Each one you shoot down scores 5 points.',skin:'abductor'},
 {id:'met',name:'Meteor Storm',ic:'meteor',c:'#ff8a2a',txt:'Meteor showers come 50% more often. Every meteor you tap scores a point.',skin:'meteorite'}];
const EV_T=[25,75,150,260,400];
let evForce=0,evC=null,evCT=0;
const evIdx=d=>((Math.round(d.getTime()/864e5/7)%4)+4)%4;
function calcEv(){if(noEvt)return null;if(evForce)return {e:EVS[evForce-1],end:Date.now()+2*864e5};const d=new Date(),w=d.getDay();if(w<4)return null;const m=wkStart();return {e:EVS[evIdx(m)],end:m.getTime()+6*864e5}}
function curEvF(){const n=Date.now();if(n-evCT>2000){evCT=n;evC=calcEv()}return evC}
const curEv=()=>{const c=curEvF();return c?c.e:null};
const evIs=id=>{const c=curEvF();return !!c&&c.e.id===id};
function nextEv(){const m=wkStart();let at=m.getTime()+3*864e5;let mm=m;if(Date.now()>=at){mm=new Date(m.getTime()+7*864e5+3600e3);mm.setHours(0,0,0,0);at=mm.getTime()+3*864e5}return {e:EVS[evIdx(mm)],at}}
function evCheck(){const c=curEvF();if(!c)return;const k=(evForce?'F'+evForce:wkKey())+c.e.id;if(!S.ev||S.ev.k!==k)S.ev={k,pts:0,got:0}}
const evRw=i=>({g:Math.max(baseGem(Math.max(S.stage,10))*[30,60,100,160][i]*offM(),recentG([2,4,7,12][i])),c:[2,4,6,10][i]});
function evPts(id,n){if(titleOn||!evIs(id)||S.best<5)return;evCheck();S.ev.pts+=n;qDirty=true;while(S.ev.got<5&&S.ev.pts>=EV_T[S.ev.got]){const i=S.ev.got++,e=curEv();if(i<4){const r=evRw(i);S.gems+=r.g;S.total+=r.g;S.cores+=r.c;setTimeout(()=>{banner('EVENT TIER '+(i+1)+'!');toast(`${e.name}: +${fmt(r.g)} gems, +${r.c} Star Cores`)},700)}else{S.evs[e.id]=1;S.cores+=15;const sk=SKINS.find(k=>k.id===e.skin);S.skin=sk.id;setTimeout(()=>{banner('EVENT COMPLETE!');A('trophy');toast(`${sk.name} pickaxe unlocked and equipped: ${sk.bt}`)},700);storeDirty=true}aDirty=true;save()}}
function renderEvent(){const c=curEvF(),el=$('evcard');if(!c){const n=nextEv(),sk=SKINS.find(k=>k.id===n.e.skin);el.innerHTML=`<div class="evc soon">${icoH(n.e.ic,n.e.c)}<div><em>Next event · starts in <span class="cd" data-end="${n.at}"></span></em><b>${n.e.name}</b><small>3 days, Thursday to Saturday. Win the ${sk.name} pickaxe (${sk.bt}).</small></div></div>`;cdTick(true);return}
 evCheck();const e=c.e,P=S.ev.pts,sk=SKINS.find(k=>k.id===e.skin),top=EV_T[4],done=S.ev.got>=5;
 el.innerHTML=`<div class="evc" style="--ec:${e.c}"><div class="evh">${icoH(e.ic,e.c)}<div><em>Event · ends in <span class="cd" data-end="${c.end}"></span></em><b>${e.name}</b><small>${e.txt}</small></div></div><div class="evbar"><i style="width:${Math.min(100,P/top*100).toFixed(1)}%"></i>${EV_T.map((t,i)=>`<s class="${S.ev.got>i?'got':''}" style="left:${(t/top*100).toFixed(1)}%"></s>`).join('')}<span>${fmt(Math.min(P,top))} / ${top} points</span></div><div class="evrw">${EV_T.map((t,i)=>`<div class="${S.ev.got>i?'got':''}"><em>${t}</em><span>${i<4?'+'+evRw(i).c+' cores':sk.name+' pickaxe'}</span></div>`).join('')}</div>${done?`<p class="note">Event complete! ${sk.name} pickaxe unlocked.</p>`:''}</div>`;cdTick(true)}
function evHud(){const c=curEvF(),el=$('evp'),show=!!c&&!titleOn&&S.best>=5;let k=show?c.e.id+(S.ev&&S.ev.k.endsWith(c.e.id)?S.ev.got:0):'';if(el.dataset.k!==k){el.dataset.k=k;el.hidden=!show;if(show){el.style.setProperty('--ec',c.e.c);el.textContent=c.e.name+' event'}}
 if(show&&S.evSeen!==S.ev?.k){evCheck();if(S.evSeen!==S.ev.k){S.evSeen=S.ev.k;setTimeout(()=>{banner(c.e.name.toUpperCase()+'!');toast(c.e.name+' event is live for 3 days. Open Quests to see the prizes.')},1200);save()}}}
$('evp').addEventListener('click',()=>{A('init');openPanel('quest')});

document.addEventListener('click',e=>{if(e.target&&e.target.id==='lbw'){A('init');nat('CapacitorGameConnect','showLeaderboard',{leaderboardID:'rocknova.weekly'})}});
function grantP(p,quiet){if(!p)return;setTimeout(()=>save('hard'),0);if(p.type==='sub'){S.pass.until=Math.max(Date.now(),S.pass.until)+30*864e5;storeDirty=true;save();if(!quiet)passWelcome();return}if(p.type==='once'){if(S.iap[p.id])return;S.iap[p.id]=true}const gn=pcN(p.n||p.cores||0);if(p.n){S.cores+=gn;if(!S.cdmg[p.id]){S.cdmg[p.id]=1;S.coresTotal+=gn}}
 if(p.offer){S.cores+=gn;S.coresTotal+=gn;const g=pkG(p);S.gems+=g;S.total+=g;S.ad.gemUntil=Math.max(Date.now(),S.ad.gemUntil)+p.boostH*3600e3;adHudK='';$('ofr').hidden=true;ofrOpen=false}
 if(p.pack){S.cores+=gn;S.coresTotal+=gn;const g=pkG(p);S.gems+=g;S.total+=g}if(p.grant)p.grant();const sk=SKINS.find(k=>k.pid===p.id);if(sk)S.skin=sk.id;
 storeDirty=true;aDirty=true;save();if(quiet)return;banner('THANK YOU!');flashA=.35;A('trophy');buzz(30);spawnGems(W/2,CY,1e-9,10);ringFx(W/2,CY,160,'#ffd84d',8);toast(p.n?`+${cf(gn)} Star Cores!`:p.offer?`${p.name}! +${cf(gn)} Star Cores and ${p.boostH}h of ×2 gems`:p.pack?`${p.name} unlocked! +${cf(gn)} Star Cores`:`${p.name} unlocked!`);if(p.pack&&p.pack<7)setTimeout(()=>toast('A new pack just appeared in the Store...'),400)}
const icoH=(ic,c)=>`<span class="ico" style="--ic:${c}">${ic==='core'?'<svg viewBox="0 0 40 40"><use href="#core"/></svg>':`<svg viewBox="0 0 32 32">${ICONS[ic]}</svg>`}</span>`;
const priceOf=p=>IAP.prices[p.id]||p.price;
const buyBtn=p=>S.iap[p.id]?'<button class="buy owned" disabled>Owned</button>':`<button class="buy" data-buy="${p.id}">${priceOf(p)}</button>`;
const skinSvg=(k,pre)=>{const tier=Math.min(4,Math.floor(lv('pick')/6)),hl=k.hl||AX[tier][0],hd=k.hd||AX[tier][1],gl=k.glow||'#f0c6d5',prem=k.how!=='free',top=k.how==='pid'||k.how==='novas',id=(pre||'sg-')+k.id,an=key=>k.rb?`><animate attributeName="stop-color" values="${rbv(key)}" dur="6s" repeatCount="indefinite"/></stop>`:'/>';
 return `<svg viewBox="0 0 64 64"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hl}"${an('hl')}<stop offset=".42" stop-color="${hd}"${an('hd')}<stop offset="1" stop-color="${hd}"${an('hd')}</linearGradient><radialGradient id="${id}a" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${gl}" stop-opacity=".55"${an('glow')}<stop offset="1" stop-color="${gl}" stop-opacity="0"/></radialGradient><linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0a86a"/><stop offset="1" stop-color="#8a4f22"/></linearGradient></defs>${prem?`<circle cx="32" cy="32" r="31" fill="url(#${id}a)"/>`:''}<g transform="translate(3.5 4) scale(.89)">
<path d="M17 56 41 24" stroke="#2c0e1e" stroke-width="10" stroke-linecap="round"/><path d="M17 56 41 24" stroke="url(#${id}w)" stroke-width="6" stroke-linecap="round"/><path d="M15.6 54.4 39.6 22.4" stroke="#ffe0b0" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><path d="M21.5 50.5l3 2.3M25.5 45.2l3 2.3" stroke="#2c0e1e" stroke-width="2.4" stroke-linecap="round"/><path d="M21.5 50.5l3 2.3M25.5 45.2l3 2.3" stroke="${gl}" stroke-width="1.2" stroke-linecap="round"/>
<path d="M2.5 33C11 12.5 29 4 47 7 54.5 8.3 59.5 12.5 63 20 56.5 18.6 49.5 19.6 43 23 35.5 20 27 21 20 24.5 13 28 7.5 31 2.5 33Z" fill="url(#${id})" stroke="#2c0e1e" stroke-width="3" stroke-linejoin="round"/><path d="M9 25.6C17 15 30 10 45 11.6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M50 11.8C54 12.8 57 14.6 59 16.4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>
<rect x="34" y="14.5" width="12" height="12" rx="3" transform="rotate(37 40 20.5)" fill="#4d273b" stroke="#2c0e1e" stroke-width="2.4"/>${prem?`<path d="M40 15.5 44.5 20.5 40 25.5 35.5 20.5Z" fill="${gl}" stroke="#2c0e1e" stroke-width="1.4"/><path d="M40 15.5 44.5 20.5H35.5Z" fill="#fff" opacity=".6"/>`:`<circle cx="40" cy="20.5" r="2.4" fill="#f0c6d5"/>`}
${top?`<path d="M54 36l1.6 3.4 3.4 1.6-3.4 1.6L54 46l-1.6-3.4L49 41l3.4-1.6Z" fill="#fff"/><path d="M10 40l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="${gl}"/><path d="M50 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="${gl}"/>`:''}</g></svg>`};
function renderStore(){if(CG)$('cgnote').hidden=false;const packs=PRODUCTS.filter(p=>p.pack),st=packs.find(p=>!S.iap[p.id]);renderOffers();renderFree();renderPass();renderVault();
 $('featured').innerHTML=!st?'':`<div class="feat pk${st.pack}" data-pid="${st.id}"><span class="ribbon">${st.pack===1?'One time':st.pack===7?'Final pack':'Pack '+st.pack}</span><svg class="big" viewBox="0 0 40 40"><use href="#core"/></svg><b>${st.name}</b><small>${cf(pcN(st.cores))} Star Cores, ${fmt(pkG(st))} gems and the ${SKINS.find(k=>k.id===st.skin).name} pickaxe (${SKINS.find(k=>k.id===st.skin).bt})${st.pack<7?'. Buying it unlocks the next pack.':'. The final pack.'}</small>${buyBtn(st)}</div>`;
 $('boosts').innerHTML=PRODUCTS.filter(p=>['rocknova.doubler','rocknova.cargo','rocknova.aim','rocknova.skins.all'].includes(p.id)).map(p=>`<div class="pr" data-pid="${p.id}"${p.wide?' style="grid-column:1/3"':''}>${icoH(p.ic,p.id==='rocknova.cargo'?'#c98a4a':p.id==='rocknova.doubler'?'#5ff2d6':p.id==='rocknova.aim'?'#7dff3a':'#ff9ac6')}<b>${p.name}</b><small>${p.desc}</small>${buyBtn(p)}</div>`).join('');
 $('corepacks').innerHTML=PRODUCTS.filter(p=>p.n).map(p=>`<div class="pr" data-pid="${p.id}">${p.tag?`<span class="tag">${p.tag}</span>`:''}${icoH('core','#ffd84d')}<b>${pname(p)}</b><small>${S.cdmg[p.id]?'Cores to spend on star perks':`+${fmt(pcN(p.n)*10)}% damage forever (first buy), cores to spend`}</small><button class="buy" data-buy="${p.id}">${priceOf(p)}</button></div>`).join('');
 const nextPk=(st&&st.pack)||6;$('skins').innerHTML=SKINS.filter(k=>(k.how==='pid'||k.how==='pass')&&(!k.pk||k.pk<=nextPk||skinOwned(k))).map(k=>{const own=skinOwned(k),on=S.skin===k.id||(!curSkin()&&k.id==='classic'),pp=k.pid&&PRODUCTS.find(p=>p.id===k.pid);return `<button class="sk${on?' on':''}${own?'':' lock'}" data-skin="${k.id}">${skinSvg(k)}<b>${k.name}</b><small class="skb">${k.bt}</small><small>${on?'Equipped':own?'Tap to equip':k.how==='pid'&&!k.pk?priceOf(pp):k.how==='pass'?'Nova Pass':k.txt}</small></button>`}).join('')}
$('p-shop').addEventListener('click',e=>{const ad=e.target.closest('[data-ad]');if(ad){A('init');if(ad.dataset.ad==='chest')adChest();else if(ad.dataset.ad==='pass')passClaim();else if(ad.dataset.ad==='vault')vaultOpen();else if(ad.dataset.ad==='warp')adWarp();else adGem();return}
 const b=e.target.closest('[data-buy]');if(b){A('init');const pp=PRODUCTS.find(p=>p.id===b.dataset.buy);IAP.buy(pp);return}
 const pc=e.target.closest('[data-pid]');if(pc&&!e.target.closest('a,button')){A('init');prodInfo(PRODUCTS.find(p=>p.id===pc.dataset.pid));return}
 const k=e.target.closest('[data-skin]');if(k){A('init');const sk=SKINS.find(x=>x.id===k.dataset.skin);if(skinOwned(sk)){S.skin=sk.id;A('buy');toast(sk.name+' equipped');axes.push({x:W/2,y:CY,t:0,side:1});storeDirty=true;aDirty=true;save()}else if(sk.how==='pid'&&!sk.pk)prodInfo(PRODUCTS.find(p=>p.id===sk.pid));else if(sk.how==='pass')prodInfo(PRODUCTS.find(p=>p.id===PASS_ID));else toast(sk.txt+' to unlock')}});
/* tap a Store card: popup showing what's inside */
function prodInfo(p){if(!p)return;const R=[],sk=id=>SKINS.find(k=>k.id===id),skRow=k=>R.push([`<span class="pdsk">${skinSvg(k)}</span>`,k.name+' pickaxe',k.bt]);
 const coreRow=(n0,first)=>{const n=pcN(n0);R.push([icoH('core','#ffd84d'),cf(n)+' Star Cores',first?'+'+fmt(n*10)+'% damage forever, plus cores to spend on Star perks':'Cores to spend on Star perks'])};
 const gemRow=g=>R.push([icoH('greed','#5ff2d6'),fmt(g)+' gems','Grows the faster you earn']);
 if(p.pack){coreRow(p.cores,true);gemRow(pkG(p));skRow(sk(p.skin));if(p.pack<7)R.push([icoH('start','#ff9ac6'),'Unlocks the next pack','A bigger pack appears in the Store'])}
 else if(p.offer){coreRow(p.cores,true);gemRow(pkG(p));R.push([icoH('surge','#ffb84d'),p.boostH===1?'1 hour of ×2 gems':p.boostH+' hours of ×2 gems','Every gem you earn counts double'])}
 else if(p.n)coreRow(p.n,!S.cdmg[p.id]);
 else if(p.id==='rocknova.skins.all')['neon','lava','candy','galaxy'].forEach(id=>skRow(sk(id)));
 else if(p.type==='sub'){R.push([icoH('chest','#ffd84d'),'Every video reward instantly, no videos','Daily chest, Time warp, ×2 gems, boss time and more']);R.push([icoH('core','#ffd84d'),cf(pcN(5))+' Star Cores every day','Collect them in the Store']);R.push([icoH('cargo','#c98a4a'),'2× offline mining','Drones bring back twice as much']);skRow(sk('eclipse'))}
 else{const k=SKINS.find(x=>x.pid===p.id);if(k)skRow(k);else R.push([icoH(p.ic,'#5ff2d6'),p.name,p.desc||''])}
 const pr=priceOf(p),own=p.type==='sub'?passOn():!!S.iap[p.id];
 $('pdcard').innerHTML=`<div class="tbtag">What you get</div><h2>${pname(p)}</h2><p class="pdp">${p.type==='sub'?pr+' a month':pr}</p><div class="pdl">${R.map(r=>`<div class="pdi">${r[0]}<div><b>${r[1]}</b>${r[2]?`<small>${r[2]}</small>`:''}</div></div>`).join('')}</div>`+
  (own?'<button class="buy owned" disabled>Owned</button>':`<button class="buy" data-buy="${p.id}">${p.type==='sub'?'Start Nova Pass · '+pr+'/month':'Buy · '+pr}</button>`)+
  (p.type==='sub'?'<p class="fine">'+(AND?'Renews automatically every month until you cancel. Cancel anytime in Google Play, under Subscriptions.':'Renews automatically every month until you cancel. Cancel anytime in your Apple Account settings.')+'</p>':'')+`<button class="restore" id="pdx" style="margin-top:8px">Close</button>`;
 $('pd').hidden=false}
$('pd').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(b){A('init');$('pd').hidden=true;IAP.buy(PRODUCTS.find(p=>p.id===b.dataset.buy));return}if(e.target.id==='pdx'||e.target.id==='pd')$('pd').hidden=true});
$('restore').addEventListener('click',()=>{A('init');IAP.restore()});
let tbP=null,trArm=false,trT=0;
function testBuy(p){if(!p)return;tbP=p;$('tbname').textContent=pname(p);$('tbdesc').textContent=p.type==='sub'?'Test mode: starts a 30-day test Nova Pass. '+p.desc:p.desc||(p.n?`+${cf(pcN(p.n))} Star Cores${S.cdmg[p.id]?' to spend on star perks':` and +${fmt(pcN(p.n)*10)}% damage forever`}`:'');$('tbprice').textContent=priceOf(p);$('tb').hidden=false}
$('tbok').addEventListener('click',()=>{const p=tbP;tbP=null;$('tb').hidden=true;if(p&&testMode())grantP(p)});
$('tbno').addEventListener('click',()=>{tbP=null;$('tb').hidden=true});
$('treset').addEventListener('click',()=>{const b=$('treset');if(!trArm){trArm=true;b.textContent='Tap again to remove test items';clearTimeout(trT);trT=setTimeout(()=>{trArm=false;b.textContent='Reset test purchases'},3000);return}
 trArm=false;b.textContent='Reset test purchases';S.iap={};S.cdmg={};if(!curSkin())S.skin='classic';storeDirty=true;save();toast('Test purchases removed. Star Cores you bought stay.')});

/* ---------- relics (permanent, survive Supernova) ---------- */
const RAR=[{n:'Common',c:'#f2c48a',mx:10,w:62,core:5},{n:'Rare',c:'#3fc4ff',mx:8,w:27,core:10},{n:'Epic',c:'#ff4fd0',mx:6,w:9,core:25},{n:'Legendary',c:'#ffa81f',mx:5,w:2,core:60}];
const RSETS=[{n:'Prospector',c:'#ffc23d',k:'gem',v:.25},{n:'Frost',c:'#5fd0ff',k:'btime',v:10},{n:'Forge',c:'#ff6a1f',k:'tap',v:.5},{n:'Void',c:'#c06bff',k:'drone',v:.5},{n:'Storm',c:'#ffe14d',k:'fren',v:3},{n:'Stellar',c:'#ff5fb8',k:'core',v:.1}];
const RELS=[
 {id:'pebble',s:0,r:0,n:'Lucky Pebble',k:'gem',v:.08},{id:'lamp',s:0,r:1,n:"Miner's Lamp",k:'goldc',v:.15},{id:'chart',s:0,r:2,n:'Star Chart',k:'expr',v:.15},{id:'crown',s:0,r:3,n:'Gravel Crown',k:'boss',v:.3},
 {id:'fang',s:1,r:0,n:'Frost Fang',k:'crit',v:.005},{id:'globe',s:1,r:1,n:'Snow Globe',k:'btime',v:2},{id:'heart',s:1,r:2,n:'Glacier Heart',k:'critp',v:1},{id:'hourglass',s:1,r:3,n:'Frozen Hourglass',k:'cd',v:.05},
 {id:'coal',s:2,r:0,n:'Ember Coal',k:'tap',v:.12},{id:'hammer',s:2,r:1,n:'Forge Hammer',k:'bombd',v:.3},{id:'cell',s:2,r:2,n:'Power Cell',k:'over',v:1},{id:'feather',s:2,r:3,n:'Phoenix Feather',k:'rush',v:.2},
 {id:'lens',s:3,r:0,n:'Void Lens',k:'drone',v:.12},{id:'compass',s:3,r:1,n:'Alien Compass',k:'ufo',v:.25},{id:'coin',s:3,r:2,n:'Wormhole Coin',k:'exps',v:.04},{id:'seed',s:3,r:3,n:'Singularity Seed',k:'all',v:.25},
 {id:'charm',s:4,r:0,n:'Static Charm',k:'fren',v:.4},{id:'bottle',s:4,r:1,n:'Storm in a Bottle',k:'storm',v:1},{id:'dice',s:4,r:2,n:'Lucky Dice',k:'jack',v:.12},{id:'eye',s:4,r:3,n:'Storm Eye',k:'crit',v:.02},
 {id:'vial',s:5,r:0,n:'Stardust Vial',k:'off',v:.1},{id:'whistle',s:5,r:1,n:'Comet Whistle',k:'comet',v:.1},{id:'watch',s:5,r:2,n:'Pulsar Watch',k:'vault',v:.1},{id:'shard',s:5,r:3,n:'Supernova Shard',k:'core',v:.05}];
const rp=v=>{const x=Math.round(v*1000)/10;return (x%1?x.toFixed(1):x)+'%'};
const RKF={gem:v=>'+'+rp(v)+' gems',goldc:v=>'+'+rp(v)+' golden rocks',expr:v=>'+'+rp(v)+' expedition loot',boss:v=>'+'+rp(v)+' damage to bosses',crit:v=>'+'+rp(v)+' crit chance',btime:v=>'+'+v+'s boss timer',critp:v=>'+'+v+' crit power',cd:v=>'-'+rp(v)+' ability cooldowns',
 tap:v=>'+'+rp(v)+' tap damage',bombd:v=>'+'+rp(v)+' bomb damage',over:v=>'+'+v+'s Overcharge',rush:v=>'+'+rp(v)+' Nova Rush time',drone:v=>'+'+rp(v)+' drone damage',ufo:v=>'+'+rp(v)+' UFO bounty',exps:v=>'Expeditions '+rp(v)+' faster',all:v=>'+'+rp(v)+' all damage',
 fren:v=>'+'+(Math.round(v*10)/10)+'s frenzy',storm:v=>'+'+v+'s Storm',jack:v=>'+'+rp(v)+' jackpot rocks',off:v=>'+'+rp(v)+' offline mining',comet:v=>'+'+rp(v)+' golden comets',vault:v=>'+'+rp(v)+' Core Vault fill',core:v=>'+'+rp(v)+' Star Cores from Supernova'};
const rlv=id=>(S.rel&&S.rel.lv&&S.rel.lv[id])||0;
const setDone=i=>RELS.every(r=>r.s!==i||rlv(r.id)>0);
const relN=()=>RELS.filter(r=>rlv(r.id)>0).length;
function relCalc(){const o={};for(const r of RELS){const L=rlv(r.id);if(L)o[r.k]=(o[r.k]||0)+r.v*L}RSETS.forEach((s,i)=>{if(setDone(i))o[s.k]=(o[s.k]||0)+s.v});RV=o}
function relRoll(setBias){S.rel.pity=(S.rel.pity||0)+1;let r;if(S.rel.pity>=10){r=Math.random()<.2?3:2}else{let x=Math.random()*100;r=0;for(;r<3;r++){x-=RAR[r].w;if(x<0)break}}if(r>=2)S.rel.pity=0;
 let pool=RELS.filter(q=>q.r===r);if(setBias!=null&&Math.random()<.5){const b=pool.filter(q=>q.s===setBias);if(b.length)pool=b}
 let q=pool[Math.floor(Math.random()*pool.length)];if(rlv(q.id)>=RAR[r].mx&&Math.random()<.6){const op=pool.filter(z=>rlv(z.id)<RAR[r].mx);if(op.length)q=op[Math.floor(Math.random()*op.length)]}
 const L=rlv(q.id),wasSet=setDone(q.s);if(L>=RAR[r].mx){const c=RAR[r].core;S.cores+=c;return{q,L,max:true,c}}S.rel.lv[q.id]=L+1;relCalc();aDirty=true;expDirty=true;return{q,L:L+1,isNew:L===0,set:!wasSet&&setDone(q.s)}}
function relTile(q,big){const L=rlv(q.id),R=RAR[q.r];return `<span class="rl r${q.r}${L?'':' un'}${big?' big':''}" style="--rc:${R.c}"><svg viewBox="0 0 32 32">${ICONS[q.id]}</svg>${L?`<i>${L}</i>`:''}</span>`}
function relInfo(id){const q=RELS.find(r=>r.id===id),L=rlv(q.id),R=RAR[q.r],st=RSETS[q.s],mx=L>=R.mx;
 $('ricard').innerHTML=`<div class="tbtag" style="background:${R.c}">${R.n.toUpperCase()}</div>${relTile(q,true)}<h2>${L?q.n:'Unknown relic'}</h2><p class="rset" style="color:${st.c}">${st.n} set</p>`+
 (L?`<div class="rlv">Level ${L} of ${R.mx}</div><p class="reff">${RKF[q.k](q.v*L)}</p><p class="rnext">${mx?'Max level. Extra copies turn into '+R.core+' Star Cores.':'Next level: '+RKF[q.k](q.v*(L+1))}</p>`:`<p class="reff">${RKF[q.k](q.v)} per level</p><p class="rnext">Found on expeditions${q.r<3?' and sometimes from bosses':''}. ${st.n} destinations find ${st.n} relics more often.</p>`)+
 `<p class="rnext">Set bonus (all 4 ${st.n} relics): ${RKF[st.k](st.v)}${setDone(q.s)?' ✓':''}</p><button class="big" id="riok">OK</button>`;$('ri').hidden=false;$('riok').onclick=()=>{$('ri').hidden=true}}
/* loot popup, shared by expeditions and boss drops */
let lootQ=[];
function showLoot(o){lootQ.push(o);if(lootQ.length===1)lootNext()}
function lootNext(){const o=lootQ[0];if(!o){ofrOpen=false;return}ofrOpen=true;let best=-1;
 const rel=(o.rels||[]).map(x=>{const R=RAR[x.q.r];best=Math.max(best,x.q.r);return `<div class="lrel${x.isNew?' new':''}" style="--rc:${R.c}">${relTile(x.q,true)}<div><em style="color:${R.c}">${x.max?'Max level':x.isNew?'New '+R.n.toLowerCase()+' relic!':R.n+' · Level up!'}</em><b>${x.q.n}</b><small>${x.max?'+'+x.c+' Star Cores instead':(x.isNew?'':'Level '+(x.L-1)+' → '+x.L+'. ')+RKF[x.q.k](x.q.v*x.L)}</small>${x.set?`<small class="lset">${RSETS[x.q.s].n} set complete! ${RKF[RSETS[x.q.s].k](RSETS[x.q.s].v)}</small>`:''}</div></div>`}).join('');
 $('xrcard').className='card xr'+(best>=0?' rar'+best:'');$('xrcard').style.setProperty('--rc',best>=0?RAR[best].c:'#ffc23d');
 $('xrt').textContent=o.title;$('xrs').textContent=o.sub||'';
 $('xrl').innerHTML=(o.g?`<div class="lrow"><svg><use href="#gm"/></svg><b>+${fmt(o.g)}</b><span>gems</span></div>`:'')+(o.c?`<div class="lrow"><svg><use href="#core"/></svg><b>+${fmt(o.c)}</b><span>Star Cores</span></div>`:'')+rel+(!rel&&o.exp?'<p class="note">No relic this time. Longer trips find relics more often.</p>':'');
 $('xr').hidden=false;A(best>=2?'supernova':'trophy');if(best>=3){flashA=.5;buzz(80)}else buzz(30)}
$('xrok').addEventListener('click',()=>{A('init');$('xr').hidden=true;lootQ.shift();if(lootQ.length)setTimeout(lootNext,250);else ofrOpen=false;spawnGems(W/2,CY,1e-9,10);ringFx(W/2,CY,160,'#ffc23d',8)});
/* boss relic drops: rare, at most 2 a day */
function bossRelic(){if(S.stage<25||!S.rel)return;const k=dayKey();if(S.rel.bd!==k){S.rel.bd=k;S.rel.bn=0}if(S.rel.bn>=2||Math.random()>.04)return;S.rel.bn++;const x=relRoll(zSet(zone(S.stage)));if(x.q.r===3&&!x.max){S.rel.lv[x.q.id]--;relCalc();x.L--;if(!x.L){delete S.rel.lv[x.q.id];relCalc();return}}
 float(W/2,CY-90,'RELIC!','#ff4fd0',40,1);setTimeout(()=>showLoot({title:'Relic found!',sub:'The boss dropped a relic',rels:[x]}),900);save()}

/* ---------- expeditions ---------- */
const EXD=[{m:15,K:12,rc:.15,c:0,l:'15 min'},{m:60,K:35,rc:.4,c:.02,l:'1 hour'},{m:240,K:100,rc:.75,c:.06,l:'4 hours'},{m:480,K:170,rc:1,c:.1,l:'8 hours'}];
const ZSET=[0,1,5,2,0,3,3,5,4,1,4,2];const zSet=z=>ZSET[z%12];
const exDur=ms=>{const m=Math.round(ms/60e3),h=Math.floor(m/60);return h?(m%60?h+'h '+m%60+'m':h+(h>1?' hours':' hour')):m+' min'};
const EXP_AT=15,expOn=()=>S.best>=EXP_AT||(S.ex&&S.ex.n>0);
const exSlots=()=>1+(nm(3)?1:0)+(nm(8)?1:0)+(nm(17)?1:0);
let expDirty=true;
const exZ=()=>Math.floor(Math.random()*(Math.min(11,Math.floor((Math.max(1,S.best)-1)/5))+1));
const exOffer=d=>({z:exZ(),d});
function exBoard(){if(!S.ex)S.ex={slots:[],board:[],n:0};const b=S.ex.board;if(!Array.isArray(b)||b.length!==3){S.ex.board=[S.ex.n?exOffer(Math.random()<.5?0:1):Object.assign(exOffer(0),{z:0,g:1}),exOffer(2),exOffer(3)]}}
const exLoot=s=>{const D=EXD[s.d],v=vaultCap();return{g:Math.max(baseGem(Math.max(S.stage,10))*D.K*offM(),recentG([1,3,8,15][s.d]))*(1+(RV.expr||0)),c:S.st.novas>=1&&D.c?Math.max(s.d===1?1:3,Math.round(v*D.c)):0}};
function exLaunch(i){exBoard();const o=S.ex.board[i];if(!o)return;if(S.ex.slots.length>=exSlots()){toast('All ships are out. '+(exSlots()<4?'More hangars come with Supernovas.':'Wait for one to come back.'));return}
 const ms=EXD[o.d].m*60e3*Math.max(.5,1-(RV.exps||0)),now=Date.now();S.ex.slots.push({z:o.z,d:o.d,g:o.g?1:0,t0:now,end:now+ms,half:0});S.ex.board[i]=exOffer(o.d);
 A('warp');buzz(30);banner('LAUNCHED!');toast('Ship sent to the '+TYPES[o.z].n+'. Back in '+exDur(ms));tip('exp1','Ships keep flying while the game is closed');expDirty=true;save()}
function exHalf(i){const s=S.ex.slots[i];if(!s||s.half||adBusy)return;const cut=f=>{const now=Date.now();s.end=now+Math.max(0,s.end-now)*f;s.half=1;expDirty=true;save()};watchAd(()=>{cut(.5);toast('Trip time cut in half!')},()=>cut(.75))}
function exCollect(i){const s=S.ex.slots[i];if(!s||s.end>Date.now())return;S.ex.slots.splice(i,1);S.ex.n++;const D=EXD[s.d],L=exLoot(s);S.gems+=L.g;S.total+=L.g;S.cores+=L.c;
 const rels=[];if(s.g||Math.random()<D.rc)rels.push(relRoll(zSet(s.z)));if(s.d===3&&Math.random()<.35)rels.push(relRoll(zSet(s.z)));
 expDirty=true;aDirty=true;storeDirty=true;save();showLoot({title:'Ship is back!',sub:TYPES[s.z].n+' · '+D.l,g:L.g,c:L.c,rels,exp:1})}
const exReady=()=>S.ex?S.ex.slots.filter(s=>s.end<=Date.now()).length:0;
function exTick(){if(!S.ex)return;const now=Date.now();for(const s of S.ex.slots)if(s.end<=now&&!s.told){s.told=1;expDirty=true;if(!titleOn)toast('Your ship is back from the '+TYPES[s.z].n+'! Open Explore to collect')}
 for(const el of document.querySelectorAll('.exbar[data-t0]')){const t0=+el.dataset.t0,e=+el.dataset.end;el.firstChild.style.width=Math.min(100,(now-t0)/Math.max(1,e-t0)*100).toFixed(1)+'%'}}
function renderExp(){exBoard();const E=S.ex,now=Date.now(),n=exSlots(),free=n-E.slots.length,nxt=NOVA_MS.find(m=>m.ic==='rocket'&&m.n>S.st.novas);
 $('exhead').innerHTML=`<div class="exh">${icoH('rocket','#ff7a1f')}<div><b>Expeditions</b><small>Ships ${E.slots.length} of ${n} out${nxt?` · ship ${n+1} at Supernova #${nxt.n}`:''}. Trips keep going while the game is closed.</small></div></div>`;
 $('exslots').innerHTML=E.slots.map((s,i)=>{const D=EXD[s.d],done=s.end<=now,st=RSETS[zSet(s.z)];return `<div class="exs${done?' done':''}" style="--zc:${TYPES[s.z].acc}">${icoH('rocket',TYPES[s.z].acc)}<div class="ext"><b>${TYPES[s.z].n}</b><small>${D.l} trip${done?' · back with loot!':''}</small>${done?'':`<div class="exbar" data-t0="${s.t0}" data-end="${s.end}"><i></i></div><small class="exl"><span class="cd" data-end="${s.end}"></span> left</small>`}</div>${done?`<button class="buy" data-exc="${i}">Collect</button>`:s.half?'':`<button class="buy adb" data-exh="${i}">${vIc()}½ time</button>`}</div>`}).join('')+(free>0?`<p class="note exfree">${free===1?'A ship is ready':free+' ships are ready'}. Pick a trip below.</p>`:'');
 $('exboard').innerHTML=E.board.map((o,i)=>{const D=EXD[o.d],L=exLoot(o),st=RSETS[zSet(o.z)],rc=o.g?1:D.rc;return `<div class="exo" style="--zc:${TYPES[o.z].acc}"><div class="exot"><b>${TYPES[o.z].n}</b><span class="exd">${D.l}</span></div><div class="exr"><span><svg><use href="#gm"/></svg>${fmt(L.g)}</span>${L.c?`<span><svg><use href="#core"/></svg>${fmt(L.c)}</span>`:''}<span class="rch">${icoH('relic',st.c)}${o.g?'Relic guaranteed':Math.round(rc*100)+'% relic'+(o.d===3?' (35%: 2 relics)':'')}</span></div><small style="color:${st.c}">Finds more ${st.n} relics</small><button class="buy" data-exl="${i}"${free>0?'':' disabled'}>${free>0?'Launch':'No free ship'}</button></div>`}).join('');
 cdTick(true);exTick()}
function renderRelics(){const n=relN();$('relhead').innerHTML=`<div class="exh">${icoH('relic','#ff4fd0')}<div><b>Relics ${n} of ${RELS.length}</b><small>Relics are forever: they survive Supernova. Copies level them up. Tap one for details.</small></div></div>`;
 const tot={};for(const k in RV)tot[k]=RV[k];
 $('relsum').innerHTML=Object.keys(tot).length?Object.keys(tot).map(k=>`<span>${RKF[k](Math.round(tot[k]*1000)/1000)}</span>`).join(''):'';$('relsum').hidden=!Object.keys(tot).length;
 $('relsets').innerHTML=RSETS.map((st,i)=>{const d=setDone(i);return `<div class="rs${d?' done':''}" style="--sc:${st.c}"><div class="rsh"><b>${st.n}</b><small>${d?'✓ ':''}Set bonus: ${RKF[st.k](st.v)}</small></div><div class="rsg">${RELS.filter(r=>r.s===i).map(q=>`<button class="rlb" data-rel="${q.id}">${relTile(q)}<small>${rlv(q.id)?q.n:'???'}</small></button>`).join('')}</div></div>`}).join('')}
function renderExplore(){renderExp()}
$('p-exp').addEventListener('click',e=>{const b=e.target.closest('[data-exl],[data-exc],[data-exh],[data-rel]');if(!b)return;A('init');
 if(b.dataset.exl!=null)exLaunch(+b.dataset.exl);else if(b.dataset.exc!=null)exCollect(+b.dataset.exc);else if(b.dataset.exh!=null)exHalf(+b.dataset.exh);else if(b.dataset.rel)relInfo(b.dataset.rel);expDirty=true;refresh()});

/* ---------- inventory: pickaxes, relics, trophies ---------- */
let invT='pick';
function pkStatus(k){if(k.how==='pid'&&!k.pk){const pp=PRODUCTS.find(p=>p.id===k.pid);return pp?priceOf(pp):k.txt}return k.how==='pass'?'Nova Pass':k.txt}
function pkProg(k){if(k.how==='ach')return `${Math.min(achN(),k.need)} / ${k.need}`;if(k.how==='novas'||k.how==='nova'){const need=k.need||1;return `${fmt(Math.min(S.st.novas,need))} / ${fmt(need)}`}if(k.how==='pid'||k.how==='pass')return 'In the Store';return ''}
function renderPicks(){const packs=PRODUCTS.filter(p=>p.pack),st=packs.find(p=>!S.iap[p.id]),nextPk=(st&&st.pack)||6;
 const L=SKINS.filter(k=>(!k.pk||k.pk<=nextPk||skinOwned(k))&&!((CG||WEB)&&(k.how==='pid'||k.how==='pass')&&!skinOwned(k))),own=L.filter(skinOwned),eq=k=>S.skin===k.id||(!curSkin()&&k.id==='classic');
 const sorted=[...L].sort((a,b)=>(eq(b)-eq(a))||(skinOwned(b)-skinOwned(a)));
 $('pksum').textContent=`${own.length} of ${L.length} pickaxes`;
 $('pkgrid').innerHTML=sorted.map(k=>{const o=skinOwned(k),on=eq(k),pg=o?'':pkProg(k);return `<button class="sk${on?' on':''}${o?'':' lock'}" data-pick="${k.id}">${skinSvg(k,'iv-')}<b>${k.name}</b><small class="skb">${k.bt}</small><small>${on?'Equipped':o?'Tap to equip':pkStatus(k)}</small>${pg?`<small class="skp">${pg}</small>`:''}</button>`}).join('')}
function renderInv(){document.querySelectorAll('#invseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.inv===invT?'true':'false'));
 $('inv-pick').hidden=invT!=='pick';$('inv-rel').hidden=invT!=='rel';$('inv-tro').hidden=invT!=='tro';
 if(invT==='pick')renderPicks();else if(invT==='rel'){$('rellock').hidden=expOn();renderRelics()}else renderAch()}
$('p-ach').addEventListener('click',e=>{const sg=e.target.closest('[data-inv]');if(sg){A('init');invT=sg.dataset.inv;renderInv();$('p-ach').scrollTop=0;return}
 const r=e.target.closest('[data-rel]');if(r){A('init');relInfo(r.dataset.rel);return}
 const k=e.target.closest('[data-pick]');if(!k)return;A('init');const sk=SKINS.find(x=>x.id===k.dataset.pick);
 if(skinOwned(sk)){S.skin=sk.id;A('buy');toast(sk.name+' equipped');axes.push({x:W/2,y:CY,t:0,side:1});storeDirty=true;renderPicks();save()}
 else if(sk.how==='pid'||sk.how==='pass'){if(navOn)openPanel('shop');else setTab('shop')}
 else toast(sk.txt+' to unlock')});

/* ---------- jackpot rock: a rare slot-machine geode, about every 45s ---------- */
const jackOn=()=>S.best>=12&&(lv('drone')>=3||S.st.novas>0);
function jackSpawn(){const l=Math.random()<.5;jack={x:l?-40:W+40,y:hudB+(PB-hudB)*(.18+Math.random()*.4),vx:(l?1:-1)*W/8.5,t:0,r:Math.max(22,Math.min(W,PB-hudB)*.065)};banner('JACKPOT ROCK!');A('comet')}
function jackHit(){const j=jack;jack=null;jackNext=38+Math.random()*20;S.st.jack=(S.st.jack||0)+1;A('tnt');buzz(40);hstop(.07);ringFx(j.x,j.y,90,'#ffc23d',8);flashFx(j.x,j.y,140,'#ff9a2a',.35);sparks(j.x,j.y,30,'#ffd84d');sparks(j.x,j.y,16,'#ff4fd0');
 const x=Math.random();const out=x<.01?'mega':x<.1?'core':x<.38?'gem':'rush';
 const S7=[0,0,0];if(out==='mega')S7.fill(0);else if(out==='gem')S7.fill(1);else if(out==='core')S7.fill(2);else{S7[0]=0;S7[1]=0;S7[2]=1+Math.floor(Math.random()*2)}
 const rx=Math.max(96,Math.min(W-96,j.x)),ry=Math.max(hudB+60,Math.min(PB-140,j.y));reel={x:rx,y:ry,t:0,sym:S7,out,done:false}}
function jackPay(r){const o=r.out,bg=baseGem(Math.max(S.stage,5))*gemM();
 if(o==='rush'||o==='mega'){jackT=10;flashA=.4;A('fanfare')}
 if(o==='mega'){S.st.j777=(S.st.j777||0)+1;banner('MEGA JACKPOT ×777!');spawnGems(r.x,r.y,Math.max(bg*777,recentG(10)),10,2);flashA=.8;if(S.opt.shake&&!RM){shake=22;zoom=.05}A('supernova');buzz(120);for(let i=0;i<4;i++)setTimeout(()=>ringFx(W/2,CY,200+i*60,i%2?'#ff4fd0':'#ffc23d',9),i*120)}
 else if(o==='rush'){banner('LUCKY 7s! ×7 FOR 10s')}
 else if(o==='gem'){banner('GEM BURST ×77!');spawnGems(r.x,r.y,Math.max(bg*77,recentG(1.5)),10,null);A('fanfare')}
 else{const c=S.st.novas>=1?Math.max(2,Math.round(vaultCap()*.03)):0;if(c){S.cores+=c;banner('+'+c+' STAR CORES!');float(r.x,r.y-60,'+'+c+' STAR CORES','#ffc23d',30,1)}else{banner('GEM BURST ×77!');spawnGems(r.x,r.y,Math.max(bg*77,recentG(1.5)),10,2)}A('trophy')}
 save()}
function jackUpd(dt,live){if(jackT>0&&live)jackT=Math.max(0,jackT-dt);
 if(live&&!jack&&!reel&&jackOn()&&!isBoss(S.stage)&&!clearing){jackNext-=dt*(1+(RV.jack||0));if(jackNext<=0)jackSpawn()}
 const mv=live||(clearing&&novaT<=0&&!ofrOpen&&!adBusy&&!titleOn);if(jack&&mv){jack.t+=dt;jack.x+=jack.vx*dt;if(Math.random()<.5*Q)glowP(jack.x+(Math.random()-.5)*jack.r,jack.y+(Math.random()-.5)*jack.r,-jack.vx*.2,(Math.random()-.5)*20,8+Math.random()*8,Math.random()<.5?'#ffc23d':'#ff4fd0',.5);if(Math.random()<dt*6)twinkle(jack.x+(Math.random()-.5)*jack.r*1.6,jack.y+(Math.random()-.5)*jack.r*1.6,10);if(jack.x<-80||jack.x>W+80){jack=null;jackNext=38+Math.random()*20}}
 if(reel){reel.t+=dt;if(!reel.done&&reel.t>=1.3){reel.done=true;jackPay(reel)}if(reel.t>=1.3&&reel.t-dt<1.3)A('trophy');if(reel.t>2.6)reel=null}}
function drawJack(t){const j=jack;if(!j)return;const r=j.r*(1+.06*Math.sin(t*7)),y=j.y+Math.sin(j.t*2.4)*10,rot=j.t*1.2;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.75;cx.drawImage(glow('#ffa81f'),j.x-r*2.4,y-r*2.4,r*4.8,r*4.8);cx.globalAlpha=.5;cx.drawImage(glow('#ff4fd0'),j.x-r*1.6,y-r*1.6,r*3.2,r*3.2);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
 cx.translate(j.x,y);cx.rotate(Math.sin(rot)*.3);const P=[[-1,-.35],[-.45,-1],[.4,-.95],[1,-.3],[.95,.45],[.35,1],[-.5,.95],[-1,.4]];
 const path=(s)=>{cx.beginPath();P.forEach(([a,b],i)=>i?cx.lineTo(a*r*s,b*r*s):cx.moveTo(a*r*s,b*r*s));cx.closePath()};
 const g=cx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#ffe08a');g.addColorStop(.45,'#ffa81f');g.addColorStop(1,'#c2480a');path(1);cx.fillStyle=g;cx.fill();cx.lineWidth=3;cx.strokeStyle='#05060c';cx.stroke();
 const g2=cx.createRadialGradient(0,0,r*.1,0,0,r*.7);g2.addColorStop(0,'#ff6fd8');g2.addColorStop(1,'#7a0a5a');path(.66);cx.fillStyle=g2;cx.fill();cx.lineWidth=2;cx.stroke();
 cx.strokeStyle=`hsl(${(t*200)%360|0},100%,70%)`;cx.lineWidth=2.5;cx.globalCompositeOperation='lighter';path(1.08);cx.stroke();cx.globalCompositeOperation='source-over';
 cx.font=`${r*.95}px 'Lilita One','Arial Rounded MT Bold','Avenir Next',sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=5;cx.strokeStyle='#05060c';cx.strokeText('7',0,r*.06);cx.fillStyle='#fff36b';cx.fillText('7',0,r*.06);cx.restore()}
function drawSym(s,x,y,z){cx.save();cx.translate(x,y);if(s===0){cx.font=`${z*1.25}px 'Lilita One','Arial Rounded MT Bold',sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=5;cx.strokeStyle='#05060c';cx.strokeText('7',0,2);cx.fillStyle='#ff2a4a';cx.fillText('7',0,2)}
 else if(s===1){const[c,l,d]=GEMS[1];cx.fillStyle=d;cx.beginPath();cx.moveTo(0,-z*.55);cx.lineTo(z*.45,0);cx.lineTo(0,z*.55);cx.lineTo(-z*.45,0);cx.closePath();cx.fill();cx.lineWidth=2;cx.strokeStyle='#05060c';cx.stroke();cx.fillStyle=c;cx.beginPath();cx.moveTo(0,-z*.55);cx.lineTo(z*.45,0);cx.lineTo(0,z*.1);cx.closePath();cx.fill();cx.fillStyle=l;cx.beginPath();cx.moveTo(0,-z*.45);cx.lineTo(-z*.25,-z*.05);cx.lineTo(0,0);cx.closePath();cx.fill()}
 else{cx.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.5708,rr=i%2?z*.22:z*.55;i?cx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):cx.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}cx.closePath();cx.fillStyle='#ffc23d';cx.fill();cx.lineWidth=2;cx.strokeStyle='#05060c';cx.stroke()}cx.restore()}
function drawReel(t){const r=reel;if(!r)return;const a=r.t<.15?r.t/.15:r.t>2.2?Math.max(0,(2.6-r.t)/.4):1,cw=46,ch=54,x0=r.x-cw*1.5-8,y0=r.y-ch/2;cx.save();cx.globalAlpha=a;
 const fr=cx.createLinearGradient(0,y0-14,0,y0+ch+14);fr.addColorStop(0,'#ffe08a');fr.addColorStop(.5,'#ff8a1f');fr.addColorStop(1,'#c2186b');cx.fillStyle=fr;cx.strokeStyle='#05060c';cx.lineWidth=3;cx.beginPath();cx.roundRect(x0-8,y0-12,cw*3+32,ch+24,14);cx.fill();cx.stroke();
 for(let i=0;i<3;i++){const x=x0+8+i*(cw+4),stop=.55+i*.3;cx.fillStyle='#fff6ea';cx.beginPath();cx.roundRect(x,y0,cw,ch,8);cx.fill();cx.stroke();cx.save();cx.beginPath();cx.roundRect(x,y0,cw,ch,8);cx.clip();
  if(r.t<stop){const off=(r.t*900)%ch;for(let k=-1;k<2;k++)drawSym((Math.floor(r.t*20)+k+i)%3,x+cw/2,y0+ch/2+k*ch+off-ch/2,30)}else{const b=Math.min(1,(r.t-stop)/.12),bo=Math.sin(b*Math.PI)*6;drawSym(r.sym[i],x+cw/2,y0+ch/2-bo,30)}cx.restore()}
 if(r.done){const lbl=TR(r.out==='mega'?'×777!':r.out==='rush'?'×7 · 10s':r.out==='gem'?'×77 GEMS':'STAR CORES');cx.font=`26px 'Lilita One','Arial Rounded MT Bold',sans-serif`;cx.textAlign='center';cx.lineWidth=6;cx.strokeStyle='#05060c';const yy=y0+ch+40;cx.strokeText(lbl,r.x,yy);cx.fillStyle='#ffe14d';cx.fillText(lbl,r.x,yy)}cx.restore()}


/* ---------- promo codes ---------- */
/* Codes live in promo.json on the game's website, so new codes need no app update. Each entry:
   {"h": codeHash("CODE"), "until": "2027-01-31", "gemMin": 60, "cores": 10, "boostH": 2}
   gemMin = minutes of the player's recent gem income (never less than a small stage-based amount),
   cores = like a paid core pack (grows with the Core Vault after the first Supernova), boostH = hours of ×2 gems.
   One use per save. The file only holds hashes, so it doesn't reveal the codes. */
const PROMO_URL='https://rocknovagame.github.io/promo.json';
const codeHash=c=>{let h1=0xdeadbeef^7,h2=0x41c6ce57^7;for(const ch of 'rocknova:'+c){const k=ch.charCodeAt(0);h1=Math.imul(h1^k,2654435761);h2=Math.imul(h2^k,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0')};
let pcBusy=false;
async function promoRedeem(){if(pcBusy)return;const el=$('pcode'),c=String(el.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(!c){toastNow('Enter a code');return}
 if(!S.promo||typeof S.promo!=='object')S.promo={};const h=codeHash(c);if(S.promo[h]){toastNow('You already used that code');return}
 pcBusy=true;$('pcgo').disabled=true;let list=null;try{const r=await fetch(PROMO_URL+'?t='+Date.now(),{cache:'no-store'});if(r.ok){const j=await r.json();list=Array.isArray(j)?j:j&&Array.isArray(j.codes)?j.codes:null}}catch(e){}pcBusy=false;$('pcgo').disabled=false;
 if(!list){toastNow("Couldn't check the code. Check your connection and try again.");return}
 const e=list.find(x=>x&&x.h===h);if(!e){toastNow("That code doesn't exist");return}
 if(e.until&&Date.now()>Date.parse(e.until+'T23:59:59')){toastNow('That code has expired');return}
 if(e.from&&Date.now()<Date.parse(e.from)){toastNow("That code doesn't exist");return}
 S.promo[h]=Date.now();const out=[];
 const gm=Math.max(0,Math.min(6000,+e.gemMin||0));if(gm){const g=Math.max(baseGem(Math.max(S.stage,10))*gm*5*offM(),recentG(gm));if(isFinite(g)&&g>0){S.gems=Math.min(1e300,S.gems+g);S.total=Math.min(1e300,S.total+g);out.push('+'+fmt(g)+' gems')}}
 const cn=Math.max(0,Math.min(1e6,Math.floor(+e.cores||0)));if(cn){const c2=pcN(cn);S.cores+=c2;out.push('+'+cf(c2)+' Star Cores')}
 const bh=Math.max(0,Math.min(12,+e.boostH||0));if(bh){S.ad.gemUntil=Math.min(Date.now()+12*3600e3,Math.max(Date.now(),S.ad.gemUntil||0)+bh*3600e3);adHudK='';out.push(bh===1?'1 hour of ×2 gems':bh+' hours of ×2 gems')}
 el.value='';el.blur();storeDirty=true;aDirty=true;save('hard');banner('CODE REDEEMED!');A('trophy');flashA=.35;buzz(30);if(out.length&&!titleOn)spawnGems(W/2,CY,1e-9,10);ringFx(W/2,CY,160,'#ffd84d',8);
 toastNow(out.length?'Code redeemed! '+out.join(', '):'Code redeemed!')}
$('pcgo').addEventListener('click',()=>{A('init');promoRedeem()});
$('adpb').addEventListener('click',()=>{A('init');adAsk(true)});
$('pcode').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();promoRedeem()}});

/* ---------- languages ---------- */
window.RN_NOUNS=[...TYPES.map(t=>t.n),...BOSS,...UPS.map(u=>u.name),...PERKS.map(u=>u.name),...RELS.map(r=>r.n),...RSETS.map(r=>r.n),...EVS.map(e=>e.name),'Storm','Overcharge','Nova Bomb',...PRODUCTS.filter(p=>!p.n&&p.type!=='cons').map(p=>p.name),...SKINS.filter(k=>k.name!=='Supernova').map(k=>k.name)];
{const sel=$('olang'),L=window.RN_LANGS||{en:'English'};sel.innerHTML=Object.keys(L).map(k=>`<option value="${k}"${k===(window.RN_LANG_CODE||'en')?' selected':''}>${L[k]}</option>`).join('');sel.addEventListener('change',()=>{try{localStorage.setItem('rocknova-lang',sel.value)}catch(e){}save();location.reload()})}
/* ---------- save & loop ---------- */
let noSave=false,lastBak=0,hiddenAt=0;
let saveAt=0,saveTm=0;
let cloudAt=0,cloudOk=false,cloudLast=null,hadSave=false;
/* Never let this phone overwrite better progress in iCloud: wait until we know what iCloud holds
   (read at start, a change from iCloud, or 2 minutes with nothing there), and skip the push while
   iCloud has more progress than this phone. A save that was already on this phone and is past the
   tutorial is real progress, so it is backed up right away. A reset or a restored save code always
   goes through. */
function cloudPush(j,wipe){if(!NP().RNCloud||S.acct)return;if(!wipe&&(!cloudOk||(cloudLast&&svAhead(cloudLast,S))))return;
 cloudAt=Date.now();cloudLast=null;try{cloudLast=JSON.parse(j)}catch(e){}nat('RNCloud','set',{key:CLOUD_KEY,value:j})}
function save(force){if(noSave)return;const now=Date.now();if(!force&&now-saveAt<2500){if(!saveTm)saveTm=setTimeout(()=>{saveTm=0;save(true)},2500-(now-saveAt));return}if(saveTm){clearTimeout(saveTm);saveTm=0}saveAt=now;S.saved=now;for(const k of ['gems','total','cores','coresTotal','rate'])if(!isFinite(S[k])||S[k]>1e300)S[k]=S[k]>0?1e300:0;try{const j=JSON.stringify(S);localStorage.setItem(SVK,j);nat('Preferences','set',{key:SVK,value:j});if(force==='hard'||force==='wipe'||now-cloudAt>60000)cloudPush(j,force==='wipe');if(force==='hard'||force==='wipe'||now-acAt>150000)acPush(j,force==='wipe');if(Date.now()-lastBak>60000){lastBak=Date.now();localStorage.setItem(SVK+'-bak',j)}}catch(e){}}
function notifSchedule(){if(!S.opt.notif)return;const list=[];if(lv('drone')>0)list.push({id:1,title:TR('Cargo hold full!'),body:TR('Your drones filled up on gems. Come collect them.'),schedule:{at:new Date(Date.now()+(8+4*pe('cargo'))*3600e3)}});const t=new Date();t.setDate(t.getDate()+1);t.setHours(10,0,0,0);list.push({id:2,title:TR('New daily quests'),body:TR('Fresh quests and your daily reward are waiting.'),schedule:{at:t}});{const n=nextEv();if(n&&n.at>Date.now()+3600e3)list.push({id:3,title:TR(n.e.name+' starts now!'),body:TR('A 3-day event with an exclusive pickaxe. Tap to jump in.'),schedule:{at:new Date(n.at+10*3600e3)}})}{const sl=S.ex&&S.ex.slots.filter(x=>x.end>Date.now()+60e3).sort((a,b)=>a.end-b.end)[0];if(sl)list.push({id:4,title:TR('Your ship is back!'),body:TR('Back from the '+TYPES[sl.z].n+' with loot. Tap to collect.'),schedule:{at:new Date(sl.end)}})}nat('LocalNotifications','schedule',{notifications:list})}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();save('hard');notifSchedule();gcW(true)}else{IAP.refresh();nat('LocalNotifications','cancel',{notifications:[{id:1},{id:2},{id:3},{id:4}]});expDirty=true;if(hiddenAt){const away=(Date.now()-hiddenAt)/1000;hiddenAt=0;const e=offlineCalc(away);if(e>=1&&away>60){offEarn+=e;$('wbamt').textContent=fmt(offEarn);if(!titleOn)$('wb').hidden=false}else if(!titleOn)checkDaily()}last=performance.now()}});
setInterval(()=>save(),5000);addEventListener('pagehide',()=>save('hard'));


let last=performance.now(),lastUI=0;
/* frame pacing (Settings > Frame rate). Auto: 60 while playing, 30 when nobody has touched the screen for 6s, a menu covers the play area or Graphics is Low; the Supernova animation always runs at 60. 30 and 60 are fixed caps; max = the screen's own rate (only offered on screens faster than 60Hz) */
const IDLE_MS=6000;let lastIn=performance.now(),wasSlow=false;
/* The phone tells the game (native RNPower plugin) when Low Power Mode / Battery Saver is on or when it is running hot
   (heat: 0 normal, 1 warm, 2 hot, 3 very hot). While either is true, the Auto settings ease off: Frame rate Auto = 30,
   Graphics Auto = lighter effects and 1.25x resolution. Fixed choices (30/60, High/Low) are left alone. Goes back by itself. */
function eco(){return pwLow||pwHeat>=2}
function pwSet(d){if(!d||typeof d!=='object')return;pwLow=!!d.lowPower;pwHeat=+d.heat||0}
/* Tell the player why the game looks different, so they don't think the game is slow: a toast when it starts (at most once every
   5 minutes per reason) and a line under Settings > Frame rate while it lasts. Only when something really changes for them:
   an Auto setting is in use, or it is an iPhone in Low Power Mode (iOS itself holds the game to 30 there). 1 = power saving, 2 = heat. */
function ecoWhy(){return !eco()?0:((pwLow&&PLAT==='ios')||S.opt.fps==='auto'||S.opt.q==='auto')?(pwLow?1:2):0}
function ecoMsg(w){return w===1?(AND?'Battery Saver is on: graphics are reduced to save battery':'Low Power Mode is on: graphics are reduced to save battery'):'Your phone is hot: graphics are reduced until it cools down'}
function ecoNote(){const n=$('econote');if(!n)return;const w=ecoWhy();if(n.hidden!==!w)n.hidden=!w;if(w){const m=ecoMsg(w);if(n.dataset.m!==m){n.dataset.m=m;n.textContent=m}}}
(function(){const P=NP().RNPower;if(!P||typeof P.status!=='function')return;const ask=()=>{try{const r=P.status();if(r&&r.then)r.then(pwSet).catch(()=>{})}catch(e){}};ask();try{const l=P.addListener('change',pwSet);if(l&&l.catch)l.catch(()=>{})}catch(e){}document.addEventListener('visibilitychange',()=>{if(!document.hidden)ask()})})();
let hzP=0,hzA=[],dispHz=60;const hzName=()=>{let b=120,bd=1e9;for(const v of[75,90,120,144,165,240]){const d=Math.abs(v-dispHz);if(d<bd){bd=d;b=v}}return String(b)};
function hzShow(){const b=$('ofpsmax');if(!b)return;const on=dispHz>70;if(b.hidden===on)b.hidden=!on;if(on&&b.textContent!==hzName())b.textContent=hzName();const cur=S.opt.fps==='max'&&!on?'60':(S.opt.fps||'auto');document.querySelectorAll('#ofps button').forEach(x=>{const v=x.dataset.f===cur?'true':'false';if(x.getAttribute('aria-pressed')!==v)x.setAttribute('aria-pressed',v)})}
function hzTick(now){const d=now-hzP;hzP=now;if(d>2&&d<50)hzA.push(d);if(hzA.length>=90){hzA.sort((a,b)=>a-b);const h=1000/hzA[45];hzA=[];if(h>dispHz+8){dispHz=h;hzShow()}}}
/* pop-ups wait for a pause in tapping, and ignore taps for 0.8s after they appear, so spam taps can't close them */
function busyTap(){return performance.now()-lastIn<1400}
{const mods=[...document.querySelectorAll('.modal')],guard=m=>{m.classList.add('mguard');clearTimeout(m._gt);m._gt=setTimeout(()=>m.classList.remove('mguard'),800)};const mo=new MutationObserver(l=>{for(const r of l){const m=r.target;if(!m.hidden&&r.oldValue!==null)guard(m)}});for(const m of mods)mo.observe(m,{attributes:true,attributeFilter:['hidden'],attributeOldValue:true})}
const markIn=()=>{lastIn=performance.now()};for(const ev of['pointerdown','pointermove','touchstart','keydown','wheel'])window.addEventListener(ev,markIn,{capture:true,passive:true});
function fxBusy(){return frenLeft>0||!!comet||!!ufo||shower.length>0||!!hole||!!jack||!!reel||!!orbit||novaT>0||hs>0||warp>.02||clearing||flashA>.02||flashR>.02}
let fc=0,errN=0,lagT=0,gemsTx=null;const gemsEl=$('gems');
/* ---------- coach: first-session guidance (arrow + bubble) ---------- */
let unlNext=0,coachK='',coachGS=0,coachGT=0,coachP=null,coachKT=0,cThru=false,cUp=0,cBT=0,cBW=0,cBH=0,cBX=-1,cBY=-1,intro=null;const cEl=$('coach'),cBub=$('cbub'),cWrap=$('cwrap');
function coachEl(el){if(!el||el.offsetParent===null)return null;const R=el.getBoundingClientRect();return R.width?{x:R.left+R.width/2,y:R.top+R.height/2,r:Math.min(R.width,R.height)/2}:null}
function coachPlan(){
 if(titleOn||novaT>0||adBusy||ofrOpen||!$('wb').hidden||!$('dl').hidden||!$('nx').hidden||!$('ns').hidden||!$('nc').hidden||!$('tb').hidden||!$('acm').hidden||(S.tut<2&&navOn&&navOpen))return null;
 const sr=stageR||stage.getBoundingClientRect(),rk=p=>({x:sr.left+p.x,y:sr.top+p.y,r:p.r*.9});
 const upOpen=tab==='up'&&(!navOn||navOpen),tabUp=document.querySelector('.tab[data-tab=up]');
 if(S.tut===0)return!clearing&&pieces[0]?{k:'t0',t:'Tap the asteroid to crack it',pt:rk(pieces[0])}:null;
 if(S.tut===1){if(clearing||!pieces.length)return null;if(!pieces.includes(coachP)){let bd=1e9;for(const p of pieces){const d=Math.hypot(p.x-W/2,p.y-CY);if(d<bd){bd=d;coachP=p}}}const b=coachP;return{k:'t1',t:'Smash every piece. Each one drops gems',pt:rk(b)}}
 if(S.tut===2){const c=plan(UPS.find(u=>u.id==='pick')).c;if(S.gems<c)return navOpen?null:{k:'t2a',t:`Clear stages to collect ${fmt(c)} gems for your first upgrade`,el:$('gemc')};
  return upOpen?{k:'t2c',t:'Buy the Pickaxe. Every tap hits harder',el:$('u-pick')}:{k:'t2b',t:'You have enough gems! Tap Upgrades',el:tabUp}}
 const C=S.coach;
 if(!C.boss&&bossT>0&&!clearing&&!navOpen)return{k:'cb',t:'Boss! Break it before the timer runs out',el:$('btime')};
 if(!C.goal)return navOpen||clearing?null:{k:'cg',t:'Fill the bar to clear the stage. A boss comes every 5 stages',el:$('stgbox')};
 if(!C.drone){const d=UPS.find(u=>u.id==='drone');if(S.gems>=plan(d).c||upOpen&&coachK==='cd2')return upOpen?{k:'cd2',t:'Buy Laser drones. They keep mining, even while you are away',el:$('u-drone')}:{k:'cd1',t:'New upgrade ready! Tap Upgrades',el:tabUp}}
 return null}
function introOK(){return S.tut>=3&&!titleOn&&novaT<=0&&!adBusy&&!ofrOpen&&!(navOn&&navOpen)&&$('wb').hidden&&$('dl').hidden&&$('nx').hidden&&$('ns').hidden&&$('nc').hidden&&$('tb').hidden}
function introTick(){
 if(intro){if(!intro.g()){intro=null;return false}return true}
 if(!introOK())return false;
 const T=S.tips,on=o=>o&&o.x>50&&o.x<W-50&&o.y>hudB,q=(id,t,g)=>{if(intro||T[id]||!g())return;T[id]=1;intro={id,t,g,at:performance.now()};save()};
 if(on(comet))q('comet','Golden comet! Tap it for a frenzy, a gem burst or a drone swarm',()=>comet&&{x:comet.x,y:comet.y,r:30});
 if(ufo&&ufo.st==='hover')q('ufo',`UFO! Tap it ${ufo.max} times to shoot it down for a big gem bounty`,()=>ufo&&{x:ufo.x,y:ufo.y,r:42});
 {const h=hazards.find(h=>h.t>.8);if(h)q('haz','The boss throws meteors! Tap them. Each one that lands costs 2 seconds',()=>hazards.includes(h)&&{x:h.x,y:h.y,r:h.r+8})}
 {const m=shower.find(on);if(m)q('shower',snowy()?'Snowball storm! Tap the snowballs for gems':'Meteor shower! Tap the meteors for gems',()=>shower.includes(m)&&{x:m.x,y:m.y,r:m.r+10})}
 if(on(jack))q('jack','Jackpot rock! Tap it before it drifts away to spin for gems or Star Cores',()=>jack&&{x:jack.x,y:jack.y,r:jack.r+6});
 return!!intro}
/* ---------- player profile (Game Center) ---------- */
let gcState=0;// 0 signing in, 1 signed in, 2 not signed in
const gcOn=()=>(!testMode()&&!!NP().CapacitorGameConnect)||!!window.__gcSim;
function gcAuth(){if(!gcOn())return;const r=window.__gcSim?(window.__gcSim.fail?Promise.reject(0):Promise.resolve(window.__gcSim)):nat('CapacitorGameConnect','signIn');if(!r||!r.then){gcState=2;profUI();return}
 r.then(u=>{const n=u&&String(u.player_name||'').trim();if(n){S.gc={n:n.slice(0,40),id:String(u.player_id||'')};gcState=1;save();if(AND)for(const id in S.ach)if(S.ach[id])gcAch(id)}else gcState=2;profUI()}).catch(()=>{gcState=2;profUI()})}
function profUI(){const on=gcOn(),out=gcState===2;$('profsec').hidden=!on;$('gcnote').hidden=!out;$('gcopen').hidden=out;idUI()}
$('gcopen').addEventListener('click',()=>{A('init');nat('CapacitorGameConnect','showAchievements')});
/* ---------- account binding (Apple, Google, email) with a cloud save in Firebase ----------
   Guests play as before (their backup is iCloud). Binding a login attaches the game on this device to an online account (saves/{uid}):
   - the first bind backs up this game, no questions asked
   - more logins can be bound to the same game; binding any of them on another device loads it there
   - binding a login that already belongs to another game asks: load that game, or cancel
   - unbinding a login keeps the game playing here; unbinding the last one keeps the account (username, player ID, online copy) but with no login it can be lost
   - there is no sign in or sign out
   - the same game on two devices: the save with more progress wins
   S.acct = uid of the account this save belongs to ('' = guest). iCloud only ever holds guest saves.
   Usernames are unique (usernames/{lowercase} holds the uid), with one free change.
   Game Center is only Apple's achievements screen; it never decides which save loads.
   Talks to Firebase over its REST APIs (no SDK); Apple and Google hand the game an ID token via RNAuth. */
const FB={key:'AIzaSyBmUlpmat3bt_yzZP-WelvFtAYstqNOct0',proj:'rocknova-336f3',gid:'864980027616-kj6qspbs09l3g5kjmikfkc4rm05f2i5m.apps.googleusercontent.com',wid:'864980027616-53vmc8346rub7caevtjfmudd72lq14uk.apps.googleusercontent.com',bid:'com.huntcollective.rocknova'};
/* Anonymous counters (build 123). No player ID, no device ID, no account data: the game only adds 1 to named counters.
   One Firestore document per UTC day + platform + build (stats/2026-12-09_ios_123); every field is a counter.
   Errors go to errs/ as small documents (message, top of the stack, build, platform, day).
   Firestore rules make both write-only; nobody can read them from the game. Once-per-player flags live in S.tips (tk_*). */
const TK_KEYS=['view','lf','lm','ls','open','new','d1','d3','d7','tut1','tut2','tut3','s5','s10','s25','s50','s100','s200','nova1','m5','m15','m30','ad_tap','ad_ok','ad_skip','ad_none','iap','err'];
const TK={q:[],t:0,n:0,en:0,act:0,seen:{},
 on(){return !!window.RN_TK_TEST||!(testMode()&&/^(localhost|127\.0\.0\.1|)$/.test(location.hostname))},
 plat(){return CG?'cg':testMode()?'web':TF?'tf':AND?'android':'ios'},
 day(){return new Date().toISOString().slice(0,10)},
 base(){return 'https://firestore.googleapis.com/v1/projects/'+FB.proj+'/databases/(default)/documents'},
 hit(k){try{if(!this.on()||!TK_KEYS.includes(k)||this.q.includes(k)||this.n>=80)return;this.q.push(k);clearTimeout(this.t);this.t=setTimeout(()=>this.flush(),4000)}catch(e){}},
 once(k){try{if(S.tips['tk_'+k])return;S.tips['tk_'+k]=1;this.hit(k)}catch(e){}},
 flush(){try{clearTimeout(this.t);if(!this.q.length||navigator.onLine===false)return;const ks=this.q.splice(0);this.n+=ks.length;
  const name='projects/'+FB.proj+'/databases/(default)/documents/stats/'+this.day()+'_'+this.plat()+'_'+BUILD;
  fetch(this.base()+':commit?key='+FB.key,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:[{update:{name,fields:{}},updateMask:{fieldPaths:[]},updateTransforms:ks.map(k=>({fieldPath:k,increment:{integerValue:'1'}}))}]})}).catch(()=>{})}catch(e){}},
 err(m,st){try{m=String(m||'').slice(0,300);if(!m||!this.on()||this.seen[m])return;this.seen[m]=1;this.hit('err');if(this.en>=5||navigator.onLine===false)return;this.en++;
  const sv=v=>({stringValue:String(v)});
  fetch(this.base()+'/errs?key='+FB.key,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{m:sv(m),s:sv(String(st||'').replace(/https?:\/\/[^\s)]*\//g,'').slice(0,600)),b:sv(BUILD),p:sv(this.plat()),d:sv(this.day())}})}).catch(()=>{})}catch(e){}},
 /* called once when the player taps "Tap to play" */
 start(){try{const today=Math.floor(Date.now()/864e5),isNew=S.tut===0&&S.smashed===0&&!S.st.novas;
  if(S.tips.tk0==null)S.tips.tk0=isNew?today:-1;
  this.hit('open');if(isNew)this.once('new');
  const dd=S.tips.tk0>0?today-S.tips.tk0:-1;if(dd===1)this.once('d1');if(dd===3)this.once('d3');if(dd===7)this.once('d7');
  setInterval(()=>{if(document.hidden)return;const a=this.act;this.act+=20;for(const [sec,k] of [[300,'m5'],[900,'m15'],[1800,'m30']])if(a<sec&&this.act>=sec)this.hit(k)},20000);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)this.flush()})}catch(e){}},
 best(ob,nb){for(const m of [5,10,25,50,100,200])if(ob<m&&nb>=m)this.once('s'+m)}};
window.addEventListener('error',e=>{TK.err(e&&e.message,e&&e.error&&e.error.stack)});
window.addEventListener('unhandledrejection',e=>{const r=e&&e.reason;TK.err(r&&r.message?r.message:r,r&&r.stack)});
const AKEY='rocknova-acct',PROVS=['apple','google','email'],PID={apple:'apple.com',google:'google.com',email:'password'};
const acctOn=()=>!CG&&(!!NP().RNAuth||testMode()||!!window.__acSim);
let AC=null,acTok='',acExp=0,acOk=false,acAt=0,acLast=null,acBusy=false,acDelAt=0,acMode='',acUpd=null,acFly=false,acNext=null;
const acField=()=>TF?'tf':'main';
function acStore(){const j=AC?JSON.stringify(AC):'';try{j?localStorage.setItem(AKEY,j):localStorage.removeItem(AKEY)}catch(e){}if(j)nat('Preferences','set',{key:AKEY,value:j});else nat('Preferences','remove',{key:AKEY})}
async function fbCall(url,opt){let r;try{r=await fetch(url,opt)}catch(e){throw new Error('NETWORK')}const t=await r.text();let j={};try{j=t?JSON.parse(t):{}}catch(e){}
 if(!r.ok){if(r.status===404)return null;const m=j&&j.error?(typeof j.error==='string'?j.error:[j.error.message,j.error.status].filter(Boolean).join(' ')):'';const e=new Error(String(m||('HTTP '+r.status)));e.status=r.status;throw e}return j}
const fbHdr=tok=>{const h={'Content-Type':'application/json','X-Ios-Bundle-Identifier':FB.bid};if(tok)h.Authorization='Bearer '+tok;return h};
const fbAuth=(path,body)=>fbCall('https://identitytoolkit.googleapis.com/v1/'+path+'?key='+FB.key,{method:'POST',headers:fbHdr(),body:JSON.stringify(body)});
const FDB='https://firestore.googleapis.com/v1/projects/'+FB.proj+'/databases/(default)/documents/';
const fbDoc=uid=>FDB+'saves/'+encodeURIComponent(uid);
const isClash=e=>/FAILED_PRECONDITION|ALREADY_EXISTS/.test(e.message)||e.status===409||e.status===404;
const inUse=e=>/ALREADY_LINKED|EMAIL_EXISTS|CREDENTIAL_ALREADY_IN_USE/.test(String(e&&e.message||''));
function acTokSet(j){acTok=j.idToken;acExp=Date.now()+Math.max(300,+j.expiresIn||3600)*1000-120e3;if(j.refreshToken&&AC)AC.rt=j.refreshToken}
function acSet(j,prov,em){if(!j||!j.idToken||!j.localId)throw new Error(j&&j.needConfirmation?'NEED_CONFIRMATION':'NO_TOKEN');
 AC={uid:j.localId,rt:j.refreshToken,prov,provs:[prov],email:prov==='email'?String(em||j.email||'').trim():'',uname:'',unameN:0};acTokSet(j);acOk=false;acLast=null;acUpd=null;acStore()}
async function acToken(){if(!AC)throw new Error('UNBOUND');if(acTok&&Date.now()<acExp)return acTok;
 try{const j=await fbCall('https://securetoken.googleapis.com/v1/token?key='+FB.key,{method:'POST',headers:fbHdr(),body:JSON.stringify({grant_type:'refresh_token',refresh_token:AC.rt})});
  acTok=j.id_token;acExp=Date.now()+Math.max(300,+j.expires_in||3600)*1000-120e3;if(j.refresh_token&&j.refresh_token!==AC.rt){AC.rt=j.refresh_token;acStore()}return acTok}
 catch(e){if(/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|INVALID_GRANT_TYPE/.test(e.message)){acGone('Your login expired. Bind it again to keep backing up.')}throw e}}
function acGone(msg){AC=null;acTok='';acOk=false;acLast=null;acUpd=null;acNext=null;acStore();if(msg)toast(msg);acUI()}
/* which logins are bound to this game */
const provOf=p=>({'apple.com':'apple','google.com':'google','password':'email'})[p];
function acProvSet(info){if(!AC||!Array.isArray(info))return;AC.provs=PROVS.filter(p=>info.some(x=>provOf(x.providerId)===p));const pw=info.find(x=>x.providerId==='password');AC.email=pw&&pw.email||'';if(AC.provs.length&&!AC.provs.includes(AC.prov))AC.prov=AC.provs[0];acStore();acUI()}
async function acLookup(){const uid=AC.uid,tok=await acToken(),j=await fbAuth('accounts:lookup',{idToken:tok});const u=j&&j.users&&j.users[0];if(u&&AC&&AC.uid===uid)acProvSet(u.providerUserInfo||[]);return u}
async function acGet(){const uid=AC.uid,tok=await acToken(),j=await fbCall(fbDoc(uid),{headers:fbHdr(tok)});if(!AC||AC.uid!==uid)throw new Error('UNBOUND');acUpd=j&&j.updateTime||'';
 const F=j&&j.fields||{};AC.uname=F.uname&&F.uname.stringValue||'';AC.unameN=+(F.unameN&&F.unameN.integerValue)||0;acStore();
 const f=F[acField()];return f&&typeof f.stringValue==='string'?f.stringValue:null}
async function acPut(raw,force){const uid=AC.uid,tok=await acToken(),k=acField(),body={fields:{[k]:{stringValue:raw},[k+'At']:{integerValue:String(Date.now())},build:{stringValue:BUILD}}};
 const pre=force||acUpd==null?'':acUpd?'&currentDocument.updateTime='+encodeURIComponent(acUpd):'&currentDocument.exists=false';
 const j=await fbCall(fbDoc(uid)+'?updateMask.fieldPaths='+k+'&updateMask.fieldPaths='+k+'At&updateMask.fieldPaths=build'+pre,{method:'PATCH',headers:fbHdr(tok),body:JSON.stringify(body)});
 if(!j){const e=new Error('FAILED_PRECONDITION');e.status=404;throw e}if(AC&&AC.uid===uid)acUpd=j.updateTime||acUpd;return j}
const acMine=()=>!!AC&&S.acct===AC.uid;
/* push from save(): only this account's own save, only once we know what the account holds, never while it has more progress */
function acPush(j,wipe){if(!AC||!acctOn()||!acMine())return;if(!wipe&&(!acOk||(acLast&&svAhead(acLast,S))))return;acAt=Date.now();if(acFly){acNext={j,wipe};return}acFly=true;
 acPut(j,wipe).then(()=>{try{acLast=JSON.parse(j)}catch(e){}},e=>{if(isClash(e)){acOk=false;acNext=null;acFly=false;acSync().catch(()=>{});return true}}).then(r=>{if(r)return;acFly=false;if(acNext){const n=acNext;acNext=null;acPush(n.j,n.wipe)}})}
/* push the current save and wait for it (before switching games): skips if the account already has more progress */
async function acFlush(){S.saved=Date.now();const raw=JSON.stringify(S);for(let i=0;i<3;i++){try{if(acUpd==null)acLast=svParse(await acGet());if(acLast&&svAhead(acLast,S))return;await acPut(raw);acLast=svParse(raw);return}catch(e){if(isClash(e)){acLast=svParse(await acGet());continue}throw e}}throw new Error('NETWORK')}
const hasProg=o=>!!o&&((+o.tut||0)>=3||(+o.total||0)>0);
const stg=o=>Math.max(1,Math.floor(+(o&&(o.best||o.stage))||1));
function cloudForget(){if(NP().RNCloud){cloudLast=null;nat('RNCloud','set',{key:CLOUD_KEY,value:''})}}
/* replace this device's save with raw and restart */
function acLoad(raw,msg){noSave=true;try{localStorage.setItem(SVK,raw);localStorage.removeItem(SVK+'-bak')}catch(e){}nat('Preferences','set',{key:SVK,value:raw});if(msg)toast(msg);setTimeout(()=>location.reload(),1300)}
/* a small pop-up for account questions; resolves 'ok', 'no', or the typed text */
const AGW=()=>TR('I AGREE'),agN=v=>String(v||'').toUpperCase().replace(/[^\p{L}]/gu,''),agOk=v=>{const n=agN(v);return !!n&&(n===agN(AGW())||n==='IAGREE')};
function acAsk(o){return new Promise(res=>{const m=$('acm'),ok=$('acmok'),no=$('acmno'),inp=$('acmin'),er=$('acmerr'),txt=!!(o.input||o.agree);$('acmt').textContent=o.t;{const tg=m.querySelector('.acmtag');if(tg)tg.style.display=o.info?'none':''}m.classList.toggle('acinfo',!!o.info);$('acmp').textContent=o.agree?TR(o.p)+' '+TR('Type I AGREE to confirm.').replace(/I AGREE/,AGW()):o.p;ok.textContent=o.ok;no.textContent=o.no||'';no.hidden=!o.no;
 inp.hidden=!txt;inp.type=o.pw?'password':'text';inp.maxLength=o.pw||o.agree?128:16;inp.placeholder=o.agree?AGW():'';inp.autocapitalize=o.agree?'characters':'off';inp.setAttribute('aria-label',o.agree?AGW():o.pw?TR('Password'):TR('Username'));inp.value=o.value||'';er.textContent='';m.hidden=false;
 const gate=()=>{if(o.agree)ok.disabled=!agOk(inp.value);if(o.live){const m=o.live(inp.value);er.textContent=m?TR(m):'';inp.classList.toggle('bad',!!m);ok.disabled=!!m}};ok.disabled=false;gate();inp.oninput=gate;
 let wait=false;const done=v=>{m.hidden=true;inp.classList.remove('bad');ok.onclick=no.onclick=inp.onkeydown=inp.oninput=null;ok.disabled=false;inp.value='';res(v)};
 ok.onclick=async()=>{if(wait)return;A('init');if(o.agree&&!agOk(inp.value)){er.textContent=TR('Type I AGREE to confirm.').replace(/I AGREE/,AGW());return}
  if(o.check){wait=true;ok.disabled=true;let r;try{r=await o.check(inp.value.trim())}catch(e){r=acErr(e)||"Something went wrong. Try again."}wait=false;ok.disabled=false;if(r!==true){er.textContent=r;inp.classList.add('bad');try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}return}}done(o.input?(o.pw?inp.value:inp.value.trim()):'ok')};
 no.onclick=()=>{A('init');done('no')};if(txt){inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok.click()}};setTimeout(()=>inp.focus(),400)}})}
/* this device has an account: back up this game there, or load the game the account already has */
async function acSync(){const raw=await acGet(),c=svParse(raw),uid=AC.uid;acOk=true;acLast=c;acUI();
 if(acMine()){if(c&&svAhead(c,S)&&!noSave){acLoad(raw,'Loading your progress from your account');return true}save('hard');return false}
 if(c){if(hasProg(S)&&raw!==JSON.stringify(S)){const a=await acAsk({t:'Load that game?',p:'That login is bound to a game at stage '+stg(c)+'. Load it on this device? The game here (stage '+stg(S)+') will be replaced.',ok:'Load it',no:'Cancel',agree:true});if(a!=='ok')throw new Error('CANCELED')}
  if(!S.acct)cloudForget();acLoad(raw,'Loading your game');return true}
 if(!S.acct)cloudForget();S.acct=uid;save('hard');return false}
/* logins: Apple and Google hand over an ID token, email uses a password */
const idp=(c,tok)=>fbAuth('accounts:signInWithIdp',Object.assign({postBody:'id_token='+encodeURIComponent(c.a.idToken)+'&providerId='+c.pid+(c.a.nonce?'&nonce='+encodeURIComponent(c.a.nonce):''),requestUri:'http://localhost',returnSecureToken:true,returnIdpCredential:true},tok?{idToken:tok}:{}));
async function credFor(prov,em,pw){if(prov==='apple')return {a:await NP().RNAuth.apple(),pid:'apple.com'};if(prov==='google')return {a:await NP().RNAuth.google({clientId:FB.gid,webClientId:FB.wid}),pid:'google.com'};return {em,pw}}
/* use a login on its own: makes a new account for it, or opens the account it already belongs to */
async function credOpen(c,create){if(c.pid)return idp(c);
 if(create){try{return await fbAuth('accounts:signUp',{email:c.em,password:c.pw,returnSecureToken:true})}catch(e){if(!/EMAIL_EXISTS/.test(e.message))throw e}}
 return fbAuth('accounts:signInWithPassword',{email:c.em,password:c.pw,returnSecureToken:true})}
/* add a login to this device's account */
/* email: signUp with the account's idToken links email + password (accounts:update is refused by Firebase's email protection) */
async function credLink(c){const tok=await acToken();return c.pid?idp(c,tok):fbAuth('accounts:signUp',{idToken:tok,email:c.em,password:c.pw,returnSecureToken:true})}
/* some changes need a recent login: confirm with a bound login first */
function acStale(){try{const p=JSON.parse(atob(acTok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));return !!p.auth_time&&Date.now()/1000-p.auth_time>270}catch(e){return false}}
async function acReauth(){const p=AC.provs.includes(AC.prov)?AC.prov:AC.provs[0];let j;
 if(p==='email'){const pw=await acAsk({t:"Confirm it's you",p:TR('Enter the password for')+' '+AC.email,ok:'Continue',no:'Cancel',input:true,pw:true});if(pw==='no'||!pw)throw new Error('CANCELED');j=await fbAuth('accounts:signInWithPassword',{email:AC.email,password:pw,returnSecureToken:true})}
 else{toast(p==='apple'?"Confirm it's you with Apple":"Confirm it's you with Google");j=await idp(await credFor(p))}
 if(!j||j.localId!==AC.uid)throw new Error('WRONG_ACCOUNT');acTokSet(j);acStore()}
async function acFresh(fn,recent){const can=!!AC&&AC.provs.length>0;if(recent&&can){await acToken();if(acStale())await acReauth()}try{return await fn()}catch(e){if(!can||!/CREDENTIAL_TOO_OLD|LOGIN_AGAIN/.test(e.message))throw e;await acReauth();return fn()}}
const BOUND={apple:'Apple bound',google:'Google bound',email:'Email bound'};
/* Brand new install (no save was found on the device or in iCloud, no account on it, nothing played yet): ask once, right after
   "Tap to play" (after Apple's tracking prompt on iPhone), whether the player already has an account. "Log in" opens
   Settings at the Account section, where binding a login that already has a game loads that game. "Play" just starts.
   Players with a save never see it. Nathen, Dec 6 2026. */
function acFirst(){if(hadSave||AC||!acctOn()||S.tut!==0||S.tips.acq||hasProg(S)||noSave)return;S.tips.acq=1;
 acAsk({t:'Already have an account?',p:'Log in to load your saved game, or start a new one.',ok:'Play',no:'Log in'}).then(r=>{if(r!=='no')return;
  openPanel('set');setTimeout(()=>{const a=$('acctsec');if(a&&!a.hidden){try{a.scrollIntoView({block:'start'})}catch(e){}toast('Choose the login you used before')}},400)})}
async function acBind(prov,em,pw){if(acBusy||!acctOn())return;acBusy=true;acUI();let fresh=false;
 try{const c=await credFor(prov,em,pw);
  if(!AC){const j=await credOpen(c,true);acSet(j,prov,em);fresh=true;await acLookup().catch(()=>{});
   if(await acSync())return;toast(TR(BOUND[prov])+' ✓');acMode='';$('acpw').value=''}
  else{let j;try{j=await acFresh(()=>credLink(c))}catch(e){if(!inUse(e))throw e;await acSwitch(c,prov,em);return}
   if(!j||j.localId!==AC.uid)throw new Error('NO_TOKEN');acTokSet(j);acStore();acMode='';$('acpw').value='';await acLookup().catch(()=>{});toast(TR(BOUND[prov])+' ✓')}
  acBusy=false;acUI();if(AC&&!AC.uname)await unPick(false)}
 catch(e){if(fresh&&AC&&!acMine())acGone('');const m=acErr(e);if(m)toast(m)}finally{acBusy=false;acUI()}}
/* the login belongs to another game: offer to load it (this game stays saved to its own logins) */
async function acSwitch(c,prov,em){const j=await credOpen(c,false);if(!j||!j.idToken||j.localId===AC.uid)throw new Error('NO_TOKEN');
 const t2=j.idToken,d=await fbCall(fbDoc(j.localId),{headers:fbHdr(t2)}),F=d&&d.fields||{},f=F[acField()],raw=f&&f.stringValue||null,c2=svParse(raw),nm=F.uname&&F.uname.stringValue||'';
 if(!c2){/* an empty account with no game: remove it, then bind the login here */
  if(nm)await fbCall(FDB+'usernames/'+encodeURIComponent(nm.toLowerCase()),{method:'DELETE',headers:fbHdr(t2)}).catch(()=>{});
  await fbAuth('accounts:delete',{idToken:t2});const k=await acFresh(()=>credLink(c));acTokSet(k);acStore();acMode='';$('acpw').value='';await acLookup().catch(()=>{});toast(TR(BOUND[prov])+' ✓');return}
 const a=await acAsk({t:'Switch games?',p:'That login is bound to another game at stage '+stg(c2)+'. Load that game on this device? '+(AC.provs.length?'This game stays saved to your other logins.':'This game has no login bound, so it will be lost.'),ok:'Switch',no:'Cancel',agree:true});if(a!=='ok')return;
 if(acMine())await acFlush();acSet(j,prov,em);await acLookup().catch(()=>{});if(!S.acct)cloudForget();acLoad(raw,'Loading your game')}
async function acUnbind(prov){if(!AC||acBusy)return;const last=AC.provs.filter(p=>p!==prov).length===0;
 const a=await acAsk(last?{t:'Unbind your last login?',p:"You keep your game, username and player ID. With no login bound, you can't get this game back if you lose this phone or delete the app.",ok:'Unbind',no:'Cancel',agree:true}
  :{t:'Unbind this login?',p:'Your game stays bound to your other logins.',ok:'Unbind',no:'Cancel',agree:true});if(a!=='ok'||!AC)return;
 acBusy=true;acUI();try{const j=await acFresh(async()=>fbAuth('accounts:update',{idToken:await acToken(),deleteProvider:[PID[prov]],returnSecureToken:true}));if(j&&j.idToken)acTokSet(j);
  if(j&&Array.isArray(j.providerUserInfo))acProvSet(j.providerUserInfo);else if(last){AC.provs=[];AC.email='';acStore()}else await acLookup();
  /* Firebase keeps the email on the account after its login is removed; clear it so that email can be bound to another game */
  if(!AC.provs.includes('email'))await acToken().then(t=>fbAuth('accounts:update',{idToken:t,deleteAttribute:['EMAIL'],returnSecureToken:true})).then(k=>{if(k&&k.idToken)acTokSet(k);acStore()}).catch(()=>{});
  toast(last?'Unbound. No login is bound now, so this game can be lost.':'Unbound')}
 catch(e){const m=acErr(e);if(m)toast(m)}finally{acBusy=false;acUI()}}
/* usernames: 3-16 letters, numbers or _, unique (case-insensitive), one free change */
const UN_RE=/^[A-Za-z0-9_]{3,16}$/,UN_BAD=['fuck','shit','bitch','cunt','nigg','niga','fag','dick','pussy','cock','whore','slut','rape','nazi','hitler','porn','penis','vagina','retard','kys','kkk','anal','admin','moderator','official','rocknova','support','huntcollective'];
function unBad(n){const l=n.toLowerCase().replace(/_/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/8/g,'b');return UN_BAD.some(w=>l.includes(w))}
const unLive=v=>/[^A-Za-z0-9_]/.test(v)?(/\s/.test(v)?'No spaces. Use letters, numbers or _':'No symbols. Use letters, numbers or _'):'';
async function unClaim(n){if(!UN_RE.test(n))return 'Use 3 to 16 letters, numbers or _';if(unBad(n))return "That name isn't allowed. Try another.";
 const uid=AC.uid,tok=await acToken(),lo=n.toLowerCase(),old=AC.uname||'',oldLo=old.toLowerCase();
 if(lo!==oldLo){try{await fbCall(FDB+'usernames?documentId='+encodeURIComponent(lo),{method:'POST',headers:fbHdr(tok),body:JSON.stringify({fields:{uid:{stringValue:uid},name:{stringValue:n}}})})}catch(e){if(e.status===409||/ALREADY_EXISTS/.test(e.message))return 'That name is taken. Try another.';throw e}}
 const cnt=old?(AC.unameN||0)+1:0;const j=await fbCall(fbDoc(uid)+'?updateMask.fieldPaths=uname&updateMask.fieldPaths=unameN',{method:'PATCH',headers:fbHdr(tok),body:JSON.stringify({fields:{uname:{stringValue:n},unameN:{integerValue:String(cnt)}}})});
 if(j&&j.updateTime)acUpd=j.updateTime;
 if(old&&lo!==oldLo)fbCall(FDB+'usernames/'+encodeURIComponent(oldLo),{method:'DELETE',headers:fbHdr(tok)}).catch(()=>{});
 AC.uname=n;AC.unameN=cnt;acStore();acUI();return true}
async function unPick(change){if(!AC)return;const r=await acAsk({t:change?'Change username':'Choose a username',p:change?'You can change it once. 3 to 16 letters, numbers or _.':'This is how other players will see you. 3 to 16 letters, numbers or _.',ok:'Save',no:change?'Cancel':'',input:true,value:change?AC.uname:'',check:unClaim,live:unLive});
 if(r!=='no'&&AC&&AC.uname)toast(TR('Username saved')+': '+AC.uname)}
function acBoot(){if(!acctOn())return;const use=raw=>{try{const a=JSON.parse(raw||'null');if(a&&a.uid&&a.rt){if(!Array.isArray(a.provs))a.provs=a.prov?[a.prov]:[];AC=a;acUI();acLookup().catch(()=>{});
   acSync().then(m=>{if(!m&&AC&&!AC.uname)unPick(false)},e=>{if(/CANCELED/.test(e&&e.message))acGone('')})}}catch(e){}};
 let l=null;try{l=localStorage.getItem(AKEY)}catch(e){}if(l){use(l);return}
 const P=NP().Preferences;if(P&&typeof P.get==='function')Promise.resolve(P.get({key:AKEY})).then(x=>{if(x&&x.value&&!AC){try{localStorage.setItem(AKEY,x.value)}catch(e){}use(x.value)}},()=>{})}
function acErr(e){const m=String(e&&(e.code||e.message)||e||'');if(/CANCEL/i.test(m)||/CANCEL/i.test(String(e&&e.message||'')))return '';
 if(/NETWORK|Failed to fetch|Load failed|offline|connection/i.test(m))return "No connection. Try again when you're online.";
 if(/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|MISSING_PASSWORD/.test(m))return 'Wrong email or password.';
 if(/WEAK_PASSWORD/.test(m))return 'Use a password with at least 6 characters.';
 if(/INVALID_EMAIL|MISSING_EMAIL/.test(m))return 'Enter a valid email address.';
 if(/TOO_MANY_ATTEMPTS/.test(m))return 'Too many tries. Wait a minute and try again.';
 if(/WRONG_ACCOUNT/.test(m))return "That login isn't bound to this game.";
 if(/NEED_CONFIRMATION|FEDERATED|EXISTS_WITH_DIFFERENT|ALREADY_LINKED|EMAIL_EXISTS/.test(m))return 'That email already uses a different login. Bind that one instead.';
 if(/USER_DISABLED/.test(m))return 'This account is turned off. Contact support.';
 return "That didn't work. Try again."}
/* Delete account removes the online account, save and username; the game stays on this device as a guest */
async function acDelete(){if(!AC||acBusy)return;acBusy=true;acUI();
 try{const uid=AC.uid,un=(AC.uname||'').toLowerCase(),can=AC.provs.length>0;
  await acFresh(async()=>{const tok=await acToken();try{await fbCall(fbDoc(uid),{method:'DELETE',headers:fbHdr(tok)})}catch(e){if(e.status!==404)throw e}
   if(un)await fbCall(FDB+'usernames/'+encodeURIComponent(un),{method:'DELETE',headers:fbHdr(tok)}).catch(()=>{});
   try{await fbAuth('accounts:delete',{idToken:await acToken()})}catch(e){/* no login left to confirm with: the save and username are gone, the empty login-less record holds nothing */if(can||!/CREDENTIAL_TOO_OLD|LOGIN_AGAIN/.test(e.message))throw e}},true);
  S.acct='';acGone('');save('hard');toast('Account deleted. Your progress stays on this device.')}
 catch(e){const m=acErr(e);if(m)toast(/Try again/.test(m)?"Couldn't delete the account. Try again.":m)}finally{acBusy=false;acUI()}}
function acUI(){idUI();const on=acctOn();$('acctsec').hidden=!on;if(!on)return;$('acem').placeholder=TR('Email');$('acpw').placeholder=TR('Password');
 const nm=AC&&AC.uname||'';$('acname').textContent=nm||TR(AC?'Player':'Guest');$('acav').textContent=nm?[...nm][0].toUpperCase():'?';
 const nb=!!AC&&!AC.provs.length;$('acsub').textContent=!AC?'Not backed up online':nb?'No login bound':'Backed up online';$('acsub').classList.toggle('warn',nb);
 const pid=$('acpid');pid.hidden=!AC;if(AC)pid.textContent=TR('Player ID')+' '+AC.uid.slice(0,10);
 $('acintro').textContent=nb?"No login is bound, so this game can be lost if you lose this phone or delete the app. Bind a login to keep it safe.":AC?'Bind more logins to load this game from any of them.':'Bind a login to back up your game and play it on other devices. To load a game you bound before, bind the same login here.';
 const nat_=!!NP().RNAuth||!!window.__acSim;
 for(const p of PROVS){const b=$('acb'+p),y=!!AC&&AC.provs.includes(p);$('acr'+p).hidden=(p!=='email'&&!nat_)||(AND&&p==='apple'&&!y);
  $('acs'+p).textContent=y?(p==='email'&&AC.email?AC.email:TR('Bound')):'';b.textContent=y?'Unbind':'Bind';b.classList.toggle('on',y);b.disabled=acBusy}
 $('acform').hidden=acMode!=='email';$('acgo').disabled=acBusy;
 $('acextra').hidden=!AC;if(AC){const rn=$('acrename');rn.hidden=!!AC.uname&&(AC.unameN||0)>=1;rn.textContent=AC.uname?'Change username':'Choose a username';rn.disabled=acBusy;
  $('acdelete').textContent='Delete account';$('acdelete').disabled=acBusy}}
/* who the player is: the RockNova username when bound (never the Game Center name) */
function idUI(){const nm=AC&&AC.uname||'';$('tprof').hidden=!nm;$('tprofn').textContent=nm;try{window.RNL&&RNL.id(nm?TR('Playing as')+' '+nm:'')}catch(e){}}
for(const p of PROVS)$('acb'+p).addEventListener('click',()=>{A('init');if(acBusy)return;if(AC&&AC.provs.includes(p)){acUnbind(p);return}
 if(p==='email'){acMode=acMode==='email'?'':'email';acUI();if(acMode)$('acem').focus();return}acMode='';acUI();acBind(p)});
function acEmailGo(){const em=$('acem').value.trim(),pw=$('acpw').value;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast('Enter a valid email address.');return}if(pw.length<6){toast('Use a password with at least 6 characters.');return}acBind('email',em,pw)}
$('acgo').addEventListener('click',()=>{A('init');acEmailGo()});
$('acforgot').addEventListener('click',()=>{const em=$('acem').value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast('Type your email first, then tap Forgot password');$('acem').focus();return}
 fbAuth('accounts:sendOobCode',{requestType:'PASSWORD_RESET',email:em}).then(()=>toast('Check your email for a link to reset your password'),e=>{const m=acErr(e);toast(/Wrong email/.test(m)?'Check your email for a link to reset your password':m||"Couldn't send the email. Try again.")})});
$('acpid').addEventListener('click',()=>{if(!AC)return;const id=AC.uid;try{navigator.clipboard.writeText(id).then(()=>toast('Player ID copied'),()=>toast(TR('Player ID')+': '+id))}catch(e){toast(TR('Player ID')+': '+id)}});
$('acrename').addEventListener('click',()=>{A('init');if(!AC||acBusy)return;unPick(!!AC.uname)});
$('acdelete').addEventListener('click',async()=>{A('init');if(!AC||acBusy)return;const a=await acAsk({t:'Delete account?',p:'This deletes your online backup and your username. Your game stays on this device.',ok:'Delete',no:'Cancel',agree:true});if(a==='ok')acDelete()});
for(const id of ['acem','acpw'])$(id).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(id==='acem')$('acpw').focus();else acEmailGo()}});
function coachTick(){
 if(S.tut>=3&&!S.coach.done){const C=S.coach,now=performance.now();
  if(!C.goal){if(!coachGS){coachGS=S.stage;coachGT=now}else if(S.stage!==coachGS&&now-coachGT>4000)C.goal=1}
  if(lv('drone')>0)C.drone=1;
  if(isBoss(S.stage)&&bossT>0)C.bs=1;else if(C.bs&&!isBoss(S.stage))C.boss=1;
  if((coachK==='cg'||coachK==='cb')&&!cEl.hidden&&now-coachKT>5000){if(coachK==='cg')C.goal=1;else C.boss=C.bs=1;save()}
  if(C.goal&&C.drone&&C.boss||S.best>=12){C.done=1;save()}}
 let P=null,T=null;const sr=stageR||stage.getBoundingClientRect();
 if(intro){const o=introOK()&&intro.g();if(o){P={k:'i_'+intro.id,t:intro.t};T={x:sr.left+o.x,y:sr.top+o.y,r:o.r}}}
 else{P=S.tut>=3&&S.coach.done?null:coachPlan();T=P&&(P.pt||coachEl(P.el))}
 const hold=!!(T&&intro);if(cEl.classList.contains('hold')!==hold)cEl.classList.toggle('hold',hold);
 if(!T){if(!cEl.hidden){cEl.hidden=true;coachK=''}return}
 const vw=innerWidth,vh=innerHeight,nw=P.k!==coachK||cEl.hidden,mv=!!P.pt;
 cEl.hidden=false;if(P.k!==coachK){coachK=P.k;coachKT=performance.now();cBub.textContent=P.t;cBub.style.left='0px';reanim(cBub,'pop');cBW=cBub.offsetWidth;cBH=cBub.offsetHeight}
 if(nw)cUp=T.y<vh*.45;else if(cUp&&T.y>vh*.55)cUp=false;else if(!cUp&&T.y<vh*.35)cUp=true;
 if(hold){cEl.style.setProperty('--hx',T.x+'px');cEl.style.setProperty('--hy',T.y+'px');cEl.style.setProperty('--hr',(T.r+18)+'px')}
 const up=cUp,tip=up?T.y+T.r+4:T.y-T.r-4,ay=up?tip:tip-48;
 cWrap.style.transform=`translate3d(${(T.x-20).toFixed(1)}px,${ay.toFixed(1)}px,0)`+(up?' rotate(180deg)':'');
 let bx,by;
 if(mv){// moving target: bubble stays put (top or bottom of the play area), only the arrow follows
  const top=sr.top+hudB+10,bot=sr.top+PB-cBH-80;if(nw)cBT=T.y>bot-60;else if(cBT&&T.y<top+cBH+70)cBT=false;else if(!cBT&&T.y>bot-60)cBT=true;
  bx=(vw-cBW)/2;by=cBT?top:bot}
 else{bx=T.x-cBW/2;by=up?tip+54:tip-54-cBH}
 bx=Math.max(10,Math.min(vw-cBW-10,bx));by=Math.max(10,Math.min(vh-cBH-10,by));
 {let th=false;if(!hold){const L=bx-sr.left,Tp=by-sr.top,R=L+cBW,B=Tp+cBH,ov=o=>o&&o.x+o.r>L&&o.x-o.r<R&&o.y+o.r>Tp&&o.y-o.r<B;for(const q of pieces)if(ov(q)){th=true;break}if(!th)th=ov(jack)||ov(comet&&{x:comet.x,y:comet.y,r:26})||ov(ufo&&{x:ufo.x,y:ufo.y,r:40})}
  if(th!==cThru){cThru=th;cBub.classList.toggle('thru',th)}}
 if(nw||Math.abs(bx-cBX)>.5||Math.abs(by-cBY)>.5){cBX=bx;cBY=by;cBub.style.left=bx.toFixed(1)+'px';cBub.style.top=by.toFixed(1)+'px'}}
function frame(now){requestAnimationFrame(frame);hzTick(now);atTick(now);const fo=S.opt.fps,lim=fo==='30'?28:fo==='60'?12:fo==='max'?0:(eco()||S.opt.q==='low'||(navOn&&navOpen)||(now-lastIn>IDLE_MS&&novaT<=0))?28:12;if(now-last<lim)return;const slow=lim>20,raw=Math.min(.05,Math.max(0,(now-last)/1000));if(slow===wasSlow)ft=ft*.95+Math.min(80,now-last)*(slow?.5:1)*.05;last=now;wasSlow=slow;if(S.skin==='eternity')etH+=raw*(36+Math.min(combo,120)*1.5+(frenLeft>0?200:0));
 if(S.opt.q==='high')Q=1;else if(S.opt.q==='low')Q=.5;else if(eco())Q=.55;else if(ft>25)Q=.55;else if(ft<18)Q=1;
 {const e=eco()&&S.opt.q!=='high'&&S.opt.q!=='low';if(e!==ecoD){ecoD=e;size()}}
 {const w=titleOn?ecoN:ecoWhy();if(w!==ecoN){ecoN=w;ecoNote();if(w&&now-ecoAt[w]>300000){ecoAt[w]=now;toast(ecoMsg(w))}}}
 {if(S.opt.q==='low'){if(dprCap!==1.25){dprCap=1.25;size()}}else if(S.opt.q==='high'){if(dprCap!==2){dprCap=2;size()}}else if(dprCap===2&&!titleOn){lagT=ft>30?lagT+raw:Math.max(0,lagT-raw*2);if(lagT>4){dprCap=1.25;size()}}}
 if(!S.opt.shake){shake=0;zoom=0}
 let dt=raw;if(hs>0){hs-=raw;dt=raw*.08}if(hsCd>0)hsCd-=raw;if(introTick())dt=0;
 if(!titleOn)S.st.time+=raw;
 if(fc%30===0||layoutDirty){layoutDirty=false;const a=$('gemi').getBoundingClientRect(),b=stage.getBoundingClientRect();stageR=b;gemT={x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2};const sb=$('stgbox').getBoundingClientRect();hudB=Math.min(H*.3,sb.bottom-b.top);tabsH=navOn?tabsEl.offsetHeight:0}
 {const v=navOn?tabsH:0;if(Math.abs(v-VIS)>.5){VIS=v;appEl.style.setProperty('--vis',v+'px');appEl.style.setProperty('--tabh',v+'px')}}
 PB=Math.max(hudB+H*.35,H-VIS);{const ty=hudB+(PB-hudB)*.5;CY+=(ty-CY)*Math.min(1,raw*7)}
 fc++;try{update(dt,now/1000);if(!titleOn||!cEl.hidden)coachTick();draw(now/1000);errN=Math.max(0,errN-.01)}catch(e){errN++;if(errN<4)console.error(e);try{if(cx.reset)cx.reset();cx.setTransform(dpr,0,0,dpr,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}catch(_){}if(errN>8){errN=0;try{parts=[];floats=[];gemsF=[];hazards=[];clearing=false;spawnStage()}catch(_){}}}
 shown+=(S.gems-shown)*Math.min(1,raw*12);if(Math.abs(S.gems-shown)<.5)shown=S.gems;{const g=fmt(shown);if(g!==gemsTx){gemsTx=g;gemsEl.textContent=g}}
 if(now-lastUI>120){lastUI=now;try{refresh()}catch(e){if(errN<4)console.error(e)}}}
function offlineCalc(sec){const cp=S.iap&&S.iap['rocknova.cargo']?1:0;sec=Math.max(0,Math.min((8+4*pe('cargo')+12*cp)*3600,sec||0));const dps=lv('drone')*droneD(lv('dpow'))/.8*novaM()*sbv('drone',1);const cap=baseGem(S.stage)*21*offM()/90*sec*.65;const e=Math.max(Math.min(cap,dps*sec*3.5*baseGem(S.stage)/hpFor(S.stage)*offM()),recentG(sec/60*.05));return isFinite(e)?e*(1+cp)*(passOn()?2:1)*(1+(RV.off||0)):0}
function load(data){let d=data&&typeof data.gems==='number'?data:null;
 const ok=o=>o&&typeof o==='object'&&!Array.isArray(o)&&('gems' in o||'stage' in o);
 if(!ok(d)){d=null;for(const key of [SVK,SVK+'-bak']){try{d=JSON.parse(localStorage.getItem(key)||'null')}catch(e){d=null}if(ok(d))break;d=null}}
 if(!d)return;hadSave=true;
 const f=fresh();S=Object.assign(f,d);const lvl=(o,list)=>{const r={};if(o&&typeof o==='object')for(const u of list){const v=Math.floor(+o[u.id]);if(isFinite(v)&&v>0)r[u.id]=Math.min(v,u.max>=999?u.max:(u.max+(u.mx2||0)+(u.id==='drone'?60:20))*(u.K||1))}return r};S.ups=lvl(d.ups,UPS);S.perks=lvl(d.perks,PERKS);if(!(+d.pkv>=2))for(const u of PERKS)if(u.K&&S.perks[u.id])S.perks[u.id]*=u.K;S.pkv=2;S.ach=d.ach&&typeof d.ach==='object'?d.ach:{};S.st=defSt();if(d.st&&typeof d.st==='object')for(const k in S.st){const v=+d.st[k];if(isFinite(v)&&v>=0)S.st[k]=v}S.opt=Object.assign(defOpt(),d.opt&&typeof d.opt==='object'?d.opt:{});if(!['auto','high','low'].includes(S.opt.q))S.opt.q='auto';if(![0,1,2].includes(S.opt.adc))S.opt.adc=0;for(const k of ['music','sfx'])S.opt[k]=Math.max(0,Math.min(100,+S.opt[k]||0));if(![1,10,'max'].includes(S.opt.buy))S.opt.buy=1;if(![1,10,'max'].includes(S.opt.buyk))S.opt.buyk=1;S.login=Object.assign({last:'',streak:0},d.login||{});S.tips=d.tips||{};S.unl=d.unl||{};
 for(const k of ['gems','total','cores','coresTotal','smashed','rate']){const v=+S[k];S[k]=isFinite(v)&&v>=0?Math.min(v,1e300):0}{const aL=Math.min(40,Math.floor(+(d.perks&&d.perks.auto))||0);if(aL>0){let c=0;for(let i=0;i<aL;i++)c+=Math.round(8*Math.pow(1.8,i));S.cores=Math.min(1e300,S.cores+c);autoRef=c}}const st3=v=>Math.min(1e6,Math.max(1,Math.floor(+v)||1));S.stage=st3(S.stage);S.best=Math.max(S.stage,st3(S.best));S.runBest=Math.max(S.stage,st3(S.runBest));S.tut=[0,1,2,3].includes(+S.tut)?+S.tut:3;
 const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};S.unl=obj(d.unl);S.tips=obj(d.tips);S.coach=d.coach&&typeof d.coach==='object'?obj(d.coach):(S.tut>=3?{done:1}:{});{const mig=o=>{const r={};for(const k in o)r[k.replace(/^shatter\./,'rocknova.')]=o[k];return r};d.iap=mig(obj(d.iap));d.cdmg=mig(obj(d.cdmg));const io=obj(d.iap);S.iap={};for(const p of PRODUCTS)if(p.type==='once'&&io[p.id]===true)S.iap[p.id]=true;const cd=obj(d.cdmg);S.cdmg={};for(const p of PRODUCTS)if(p.n&&cd[p.id])S.cdmg[p.id]=1}S.skin=SKINS.some(k=>k.id===d.skin)?d.skin:'classic';S.ach=obj(d.ach);const lg=obj(d.login);S.login={last:typeof lg.last==='string'?lg.last:'',streak:Math.max(0,Math.floor(+lg.streak)||0)};
 {const D=defOpt();for(const k of ['shake','hap','flash','notif','muted','sheet','autob','aim'])S.opt[k]=typeof S.opt[k]==='boolean'?S.opt[k]:D[k]}
 {const a=obj(d.ad);S.ad={gemUntil:Math.min(Date.now()+12*3600e3,Math.max(0,+a.gemUntil||0)),chest:typeof a.chest==='string'?a.chest:'',warp:Math.min(Date.now(),Math.max(0,+a.warp||0)),fbd:typeof a.fbd==='string'?a.fbd:'',fbn:Math.max(0,Math.min(99,Math.floor(+a.fbn||0)))};for(const k of ['vault','vgain']){const v=+d[k];S[k]=isFinite(v)&&v>0?Math.min(v,1e300):0}S.vfull=d.vfull?1:0;if(!S.vgain&&S.st.novas>0)S.vgain=coresFor(S.best)}
 {const ps=obj(d.pass);S.pass={until:Math.max(0,+ps.until||0),day:typeof ps.day==='string'?ps.day:''};S.offers={};const of=obj(d.offers);for(const k of ['boss','nova'])if(+of[k]>0)S.offers[k]=+of[k];const w=d.wk&&typeof d.wk==='object'?d.wk:null;S.wk=w&&typeof w.k==='string'?{k:w.k,base:Math.max(10,+w.base||10),best:Math.max(0,+w.best||0),got:Math.max(0,Math.min(3,w.got|0))}:null;const e=d.ev&&typeof d.ev==='object'?d.ev:null;S.ev=e&&typeof e.k==='string'?{k:e.k,pts:Math.max(0,+e.pts||0),got:Math.max(0,Math.min(5,e.got|0))}:null;S.evs={};const es=obj(d.evs);for(const k of ['gold','boss','ufo','met'])if(es[k])S.evs[k]=1;S.evSeen=typeof d.evSeen==='string'?d.evSeen:''}
 {const r=obj(d.rel),l=obj(r.lv);S.rel={lv:{},pity:Math.max(0,Math.min(9,r.pity|0)),bd:typeof r.bd==='string'?r.bd:'',bn:Math.max(0,r.bn|0)};for(const q of RELS){const v=Math.floor(+l[q.id]);if(v>0)S.rel.lv[q.id]=Math.min(v,RAR[q.r].mx)}
  const x=obj(d.ex),okO=o=>o&&typeof o==='object'&&Number.isInteger(o.z)&&o.z>=0&&o.z<12&&Number.isInteger(o.d)&&o.d>=0&&o.d<4;S.ex=d.ex?{n:Math.max(0,x.n|0),board:(Array.isArray(x.board)?x.board.filter(okO).map(o=>({z:o.z,d:o.d,g:o.g?1:0})):[]),slots:(Array.isArray(x.slots)?x.slots.filter(o=>okO(o)&&isFinite(+o.end)&&isFinite(+o.t0)).slice(0,4).map(o=>({z:o.z,d:o.d,g:o.g?1:0,t0:+o.t0,end:Math.min(+o.end,Date.now()+480*60e3),half:o.half?1:0,told:o.told?1:0})):[])}:null}
 S.acct=typeof d.acct==='string'?d.acct.slice(0,128):'';{const pr=obj(d.promo);S.promo={};for(const k in pr)if(/^[0-9a-f]{16}$/.test(k)&&+pr[k]>0)S.promo[k]=+pr[k]}
 if(typeof d.runBest!=='number')S.runBest=Math.max(S.stage,S.best||1);if(typeof d.tut!=='number')S.tut=S.smashed>0?3:0;if(S.tut===2&&S.smashed>30)S.tut=3;
 if(!isFinite(S.gems))S.gems=S.gems>0?1e300:0;if(isBoss(S.stage))S.stage=Math.max(1,S.stage-1);
 const away=(Date.now()-(+d.saved||Date.now()))/1000,earn=offlineCalc(away);if(earn>=1&&away>60){offEarn=earn;$('wbamt').textContent=fmt(earn)}
 if(pk('start')&&S.stage===startStage()&&!Object.keys(S.ups).length&&S.hsRun!==S.st.novas&&S.gems<hsGems(1,S.stage)*.05)giveHS(1,S.stage);
 $('tsub').textContent=S.best>1?`Best stage ${S.best}${S.coresTotal?` · ${fmt(S.coresTotal)} star cores`:''}`:''}
if(location.hash==='#qa'&&/^(localhost|127\.0\.0\.1|)$/.test(location.hostname))window.__sh={TK,get load(){return {parts:parts.length,floats:floats.length,gemsF:gemsF.length,pieces:pieces.length}},get hs(){return hs},ev:k=>{if(k==='comet')cometNext=0;if(k==='ufo')ufoNext=0;if(k==='shower')showerNext=0;if(k==='jack')jackNext=0},get intro(){return intro&&intro.id},gc:()=>[gcState,S.gc],goto:n=>{S.stage=n;S.runBest=n;pieces=[];hazards=[];bossT=0;clearing=false;spawnStage()},get ents(){return {comet:comet&&[comet.x|0,comet.y|0],cn:cometNext|0,ufo:ufo&&ufo.st,un:ufoNext|0,jack:jack&&(jack.x|0),jn:jackNext|0,sh:shower.length,sn:showerNext|0,W,hudB:hudB|0,ofr:ofrOpen,ad:adBusy,cl:clearing,nav:navOpen}},get dprCap(){return dprCap},dmgB,look:m=>{LOOK=m;try{localStorage.setItem('rn-look',m)}catch(e){}makeBg(Math.max(0,curZone));size()},get S(){return S},strings:()=>{const o=[];const P=x=>o.push(x);for(const k in RKF){for(const v of [.08,.5,2,1])P(RKF[k](v));P(RKF[k](.1)+' per level');P('Next level: '+RKF[k](.2));P('Set bonus: '+RKF[k](.3));P('✓ Set bonus: '+RKF[k](.3))}
 RSETS.forEach(st=>{P(st.n+' set');P('Set bonus (all 4 '+st.n+' relics): '+RKF[st.k](st.v));P('Finds more '+st.n+' relics')});
 for(const u of UPS){P(u.name);for(const L of [0,1,5,20])P(u.eff(L));P(u.eff(0)+' → '+u.eff(1));P(u.eff(3)+' → '+u.eff(4))}
 for(const u of PERKS){P(u.name);P(PDESC[u.id]);for(const L of [0,1,3])P(u.eff(L));P(u.eff(0)+' → '+u.eff(1));P(u.eff(2)+' → '+u.eff(3))}
 for(const m of NOVA_MS){P(m.t);P(m.d)}for(const k of SKINS){P(k.name);P(k.txt);P(k.bt);P(k.name+' equipped')}for(const p of PRODUCTS){P(p.name);if(p.desc)P(p.desc)}
 for(const e of EVS){P(e.name);P(e.txt);P(e.name+' event');P(e.name.toUpperCase()+'!')}for(const q of QT)for(const n of q.ns)P(q.t(n));for(const a of ACH){P(a[1]);P(a[2])}
 for(const t of TYPES)P(t.n);for(const b of BOSS)P('Boss: '+b);for(const r of RELS)P(r.n);for(const r of RAR){P(r.n);P(r.n.toUpperCase());P('New '+r.n.toLowerCase()+' relic!');P(r.n+' · Level up!')}
 for(const k in AB){P(AB[k].name);P('New ability: '+AB[k].name+'! Tap it to use it.');P('Tap '+AB[k].name+' on the right!')}for(const d of EXD){P(d.l);P(d.l+' trip');P(d.l+' trip · back with loot!')}
 return o},icon:id=>ICONS[id],get RV(){return RV},axe:(x,y)=>axes.push({x,y,t:.03,side:1}),get etH(){return etH},set etH(v){etH=v},get jack(){return jack},get reel(){return reel},get jackT(){return jackT},jackSpawn,jackHit,exLaunch,exCollect,relRoll,relCalc,showLoot,get lootQ(){return lootQ},get pieces(){return pieces},get hazards(){return hazards},get comet(){return comet},get rushT(){return rushT},boss(st){S.stage=st;spawnStage()},nova:startNova,tap:hit,set noEvt(v){noEvt=!!v},medal:id=>medalSvg(id,true),ach:()=>ACH.map(a=>[a[0],a[1],a[2]]),grant:id=>grantP(PRODUCTS.find(p=>p.id===id)),panel:t=>t?openPanel(t):closePanel(),fx:k=>{if(k==='gb')gemBoostT=Math.min(180,gemBoostT+30);if(k==='ufo')ufoNext=0;if(k==='shower')showerNext=0;if(k==='hole')holeCd=0;if(k==='orbit')orbitCd=0;if(k==='storm'){AB.storm.go();abCd.storm=AB.storm.cd}if(k==='over'){AB.over.go();abCd.over=AB.over.cd}},get ufo(){return ufo},art:{ICONS,icoH,ACH,medalSvg,skinSvg,SKINS},get bossT(){return bossT},set bossT(v){bossT=v},get adBusy(){return adBusy},get offEarn(){return offEarn},gemM:()=>gemM(),vcap:()=>vaultCap(),get hole(){return hole},get shower(){return shower}};
function silentUnlocks(){for(const u of UPS)if(u.un&&S.best>=u.un)S.unl['u_'+u.id]=1;for(const k in AB)if(S.best>=AB[k].un)S.unl['ab_'+k]=1;if(S.best>=EXP_AT)S.unl.exp=1}
function start(data){try{window.RN_I18N_START&&window.RN_I18N_START()}catch(e){console.error(e)}
 load(data);if(hadSave&&S.tut>=3&&NP().RNCloud&&!cloudOk){cloudOk=true;setTimeout(()=>save('hard'),1500)}relCalc();silentUnlocks();ensureQuests();muteIco();navLayout();size();CY=H*.52;PB=H;spawnStage();setTab('up');IAP.init();$('wbad').hidden=!vOn();$('verl').textContent=' · RockNova '+APPV+' (build ';$('bld').textContent=BUILD+(TF?' · TestFlight save':'');$('reset').hidden=!(TF||testMode());if(window.RNL){RNL.ver('v'+APPV+' ('+BUILD+')');RNL.onPlay(()=>{if(titleOn){startGame();A('fanfare')}});RNL.step(85);requestAnimationFrame(()=>requestAnimationFrame(()=>{RNL.done();try{const ms=performance.now();TK.hit('view');TK.hit(ms<2000?'lf':ms<5000?'lm':'ls')}catch(e){}}))}$('ttbld').textContent=BUILD;profUI();gcAuth();acUI();acBoot();atUI();requestAnimationFrame(frame)}
/* On the phone the save lives in three places: web storage, native storage (Preferences, which
   iOS never clears) and the player's iCloud (key-value storage, which survives deleting the app).
   Before the game starts, read all of them (up to 3 seconds). Between the two copies on this phone the
   newer one wins. Against iCloud the save with more progress wins (lifetime gems, then Star Cores,
   then the newer), so a reinstall that started fresh before iCloud answered can never replace real
   progress. If iCloud answers late, the first two minutes still check and bring the progress back. */
const svOk=o=>o&&typeof o==='object'&&!Array.isArray(o)&&('gems' in o||'stage' in o);
const svParse=r=>{try{const o=typeof r==='string'?JSON.parse(r):null;return svOk(o)?o:null}catch(e){return null}};
const svAhead=(a,b)=>{if(!svOk(a))return false;if(!svOk(b))return true;const f=(o,k)=>{const v=+o[k];return isFinite(v)?v:0};
 for(const k of ['total','coresTotal'])if(f(a,k)!==f(b,k))return f(a,k)>f(b,k);return f(a,'saved')>f(b,'saved')};
let bootAt=0,cloudSeen=false;
function cloudAdopt(raw){const c=svParse(raw);if(c){cloudOk=true;cloudLast=c}if(!c||S.acct||c.acct||noSave||Date.now()-bootAt>120000||!svAhead(c,S))return false;
 noSave=true;try{localStorage.setItem(SVK,raw)}catch(e){}nat('Preferences','set',{key:SVK,value:raw});
 toast('Welcome back! Loading your progress from iCloud');setTimeout(()=>location.reload(),1200);return true}
function cloudLate(){const C=NP().RNCloud;if(!C||typeof C.get!=='function')return;
 const check=()=>{if(noSave||Date.now()-bootAt>120000)return;try{C.get({key:CLOUD_KEY}).then(x=>{if(x&&x.value)cloudAdopt(x.value)},()=>{})}catch(e){}};
 try{if(typeof C.addListener==='function'){const r=C.addListener('change',check);if(r&&r.catch)r.catch(()=>{})}}catch(e){}
 if(!cloudSeen)for(const t of [2e3,5e3,12e3,30e3,60e3,100e3])setTimeout(check,t);
 setTimeout(()=>{if(!cloudOk){cloudOk=true;save('hard')}},121000)}
function boot(){try{window.RNL&&RNL.step(40)}catch(e){}let done=false;const go=()=>{if(done)return;done=true;try{window.RNL&&RNL.step(65)}catch(e){}bootAt=Date.now();start({});cloudLate()};
 const N=NP(),P=N.Preferences,C=N.RNCloud,can=(o)=>o&&typeof o.get==='function';
 if(!can(P)&&!can(C)){/* CrazyGames: wait for the SDK to load the player's saved data first */if(window.RN_CGWAIT)Promise.race([window.RN_CGWAIT,new Promise(r=>setTimeout(r,6000))]).then(go,go);else go();return}
 setTimeout(go,4500);
 const ask=(o,key)=>can(o)?Promise.resolve().then(()=>o.get({key})).then(x=>x&&x.value||null,()=>null):Promise.resolve(null);
 const env=new Promise(res=>{setTimeout(res,1500);try{if(C&&typeof C.env==='function')Promise.resolve(C.env()).then(x=>{if(x&&x.testflight)useTF();res()},()=>res());else res()}catch(e){res()}});
 env.then(()=>Promise.all([ask(P,SVK),ask(C,CLOUD_KEY)])).then(([pRaw,cRaw])=>{if(done)return;try{
  let lRaw=null;try{lRaw=localStorage.getItem(SVK)}catch(e){}
  const ls=svParse(lRaw),ps=svParse(pRaw),cs=svParse(cRaw);if(cs){cloudSeen=true;cloudOk=true;cloudLast=cs}
  let raw=lRaw,cur=ls;if(ps&&(!ls||(+ps.saved||0)>(+ls.saved||0))){raw=pRaw;cur=ps}
  if(cs&&!cs.acct&&!(cur&&cur.acct)&&svAhead(cs,cur)){raw=cRaw;cur=cs}
  if(cur){if(raw!==lRaw)localStorage.setItem(SVK,raw);if(raw!==pRaw&&can(P))nat('Preferences','set',{key:SVK,value:raw});if(cs&&!cur.acct&&raw!==cRaw&&can(C)){cloudLast=cur;nat('RNCloud','set',{key:CLOUD_KEY,value:raw})}}
 }catch(e){}go()},()=>go())}
boot();
}
