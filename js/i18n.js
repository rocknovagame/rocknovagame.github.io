/* RockNova translations. Every on-screen text is translated as it appears:
   numbers become #, known names become @, and the sentence template is looked up
   in the language table (js/lang/<code>.js fills window.RN_LANG[code]). */
(function(){
const LANGS={en:'English',es:'Español',pt:'Português',fr:'Français',de:'Deutsch',ja:'日本語'};
let lang='en';try{lang=localStorage.getItem('rocknova-lang')||''}catch(e){}
if(!LANGS[lang]){const n=((navigator.languages&&navigator.languages[0])||navigator.language||'en').slice(0,2).toLowerCase();lang=LANGS[n]?n:'en'}
window.RN_LANGS=LANGS;window.RN_LANG_CODE=lang;window.RN_LANG=window.RN_LANG||{};
try{document.documentElement.lang=lang}catch(e){}
const NUM=/#?[+\-]?\d[\d,]*(?:\.\d+)?(?:Qa|Qi|Sx|Sp|Oc|No|Dc|[KMBT]|[a-z]{2,4}(?![a-z]))?(?![\d])/g;
const ONLYNUM=/^[\s\d.,:+\-×%#()\/·KMBTQaiSxpOcNoD]*$/;
let NOUNS=[],nounRe=null,D=null,cache=new Map();
function setup(){D=(window.RN_LANG&&window.RN_LANG[lang])||null;NOUNS=(window.RN_NOUNS||[]).slice().sort((a,b)=>b.length-a.length);
 nounRe=NOUNS.length?new RegExp('(^|[^A-Za-z])('+NOUNS.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z])','g'):null}
function key(s){const nouns=[],nums=[];let k=s;
 if(nounRe)k=k.replace(nounRe,(m,a,b)=>{nouns.push(b);return a+'\u0001'});
 k=k.replace(NUM,m=>{nums.push(m);return '\u0002'});
 return {k:k.replace(/\u0001/g,'@').replace(/\u0002/g,'#'),nouns,nums}}
function fill(t,nouns,nums){let ni=0,ui=0;
 return t.replace(/([@#])(\d?)/g,(m,c,i)=>{if(c==='#'){const v=i?nums[+i-1]:nums[ui++];return v==null?m:v}const v=i?nouns[+i-1]:nouns[ni++];return v==null?m:tr(v)})}
function tr(s){if(!s||lang==='en'&&!window.RN_COLLECT)return s;if(!/[A-Za-z\u00C0-\uFFFF]/.test(s.replace(NUM,'')))return s;
 const c=cache.get(s);if(c!==undefined)return c;
 const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2];let out=core;
 if(window.RN_COLLECT){const K=key(core);(window.__keys=window.__keys||new Set()).add(core in (D||{})?core:K.k)}
 if(D)out=look(core);
 out=m[1]+out+m[3];if(cache.size>4000)cache.clear();cache.set(s,out);return out}
function look(core){if(D[core]!=null)return D[core];const K=key(core);if(D[K.k]!=null)return fill(D[K.k],K.nouns,K.nums);const K2=key0(core);if(D[K2.k]!=null)return fill(D[K2.k],[],K2.nums);
 if(core.indexOf(' → ')>0)return core.split(' → ').map(x=>tr(x)).join(' → ');
 let m=core.match(/^(Next level|✓ Set bonus|Set bonus|Set bonus \(all \d [A-Za-z]+ relics\)): (.+)$/);if(m){const P=D[key(m[1]+': %s').k];if(P!=null)return fill(P,key(m[1]).nouns,key(m[1]).nums).replace('%s',tr(m[2]))}
 m=core.match(/^(.+) per level$/);if(m&&D['%s per level']!=null)return D['%s per level'].replace('%s',tr(m[1]));
 return core}
function key0(s){const nums=[];return {k:s.replace(NUM,m=>{nums.push(m);return '#'}),nums}}
window.RN_T=tr;window.RN_KEY=s=>{if(!nounRe)setup();return key(s).k};
/* live DOM translation */
const done=new WeakMap(),SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,svg:1,SVG:1};
function node(n){const p=n.parentNode;if(!p||SKIP[p.nodeName]||p.closest&&p.closest('[data-noi18n],svg'))return;const v=n.data;if(done.get(n)===v)return;const t=tr(v);done.set(n,t);if(t!==v)n.data=t}
function walk(el){if(el.nodeType===3){node(el);return}if(el.nodeType!==1||SKIP[el.nodeName]||el.hasAttribute&&el.hasAttribute('data-noi18n'))return;
 for(const a of ['aria-label','placeholder','title'])if(el.hasAttribute&&el.hasAttribute(a)){const v=el.getAttribute(a),t=tr(v);if(t!==v)el.setAttribute(a,t)}
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let x;while((x=w.nextNode()))node(x)}
function start(){setup();if(lang==='en'&&!window.RN_COLLECT)return;walk(document.body);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')node(m.target);else if(m.type==='attributes'){const el=m.target,v=el.getAttribute(m.attributeName);if(v){const t=tr(v);if(t!==v)el.setAttribute(m.attributeName,t)}}else for(const a of m.addedNodes)walk(a)}})
  .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder']})}
window.RN_I18N_START=start;
})();
