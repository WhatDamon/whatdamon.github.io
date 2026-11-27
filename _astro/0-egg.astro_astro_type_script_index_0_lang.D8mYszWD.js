import{t as e}from"./utils.CDKS67qZ.js";import{f as t,l as n,p as r}from"./site.gwPblWsi.js";import{M as i,T as a,d as o,f as s,h as c,j as l,l as u,m as d,p as f,t as p,u as m}from"./museum.BpfCLbC9.js";import{t as h}from"./toc.C2XXlQxR.js";import{t as g}from"./preload-helper.CxFQXtKk.js";var _=((e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports))(((e,t)=>{var n=(function(){var e=String.fromCharCode,t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`,n=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$`,r={};function i(e,t){if(!r[e]){r[e]={};for(var n=0;n<e.length;n++)r[e][e.charAt(n)]=n}return r[e][t]}var a={compressToBase64:function(e){if(e==null)return``;var n=a._compress(e,6,function(e){return t.charAt(e)});switch(n.length%4){default:case 0:return n;case 1:return n+`===`;case 2:return n+`==`;case 3:return n+`=`}},decompressFromBase64:function(e){return e==null?``:e==``?null:a._decompress(e.length,32,function(n){return i(t,e.charAt(n))})},compressToUTF16:function(t){return t==null?``:a._compress(t,15,function(t){return e(t+32)})+` `},decompressFromUTF16:function(e){return e==null?``:e==``?null:a._decompress(e.length,16384,function(t){return e.charCodeAt(t)-32})},compressToUint8Array:function(e){for(var t=a.compress(e),n=new Uint8Array(t.length*2),r=0,i=t.length;r<i;r++){var o=t.charCodeAt(r);n[r*2]=o>>>8,n[r*2+1]=o%256}return n},decompressFromUint8Array:function(t){if(t==null)return a.decompress(t);for(var n=Array(t.length/2),r=0,i=n.length;r<i;r++)n[r]=t[r*2]*256+t[r*2+1];var o=[];return n.forEach(function(t){o.push(e(t))}),a.decompress(o.join(``))},compressToEncodedURIComponent:function(e){return e==null?``:a._compress(e,6,function(e){return n.charAt(e)})},decompressFromEncodedURIComponent:function(e){return e==null?``:e==``?null:(e=e.replace(/ /g,`+`),a._decompress(e.length,32,function(t){return i(n,e.charAt(t))}))},compress:function(t){return a._compress(t,16,function(t){return e(t)})},_compress:function(e,t,n){if(e==null)return``;var r,i,a={},o={},s=``,c=``,l=``,u=2,d=3,f=2,p=[],m=0,h=0,g;for(g=0;g<e.length;g+=1)if(s=e.charAt(g),Object.prototype.hasOwnProperty.call(a,s)||(a[s]=d++,o[s]=!0),c=l+s,Object.prototype.hasOwnProperty.call(a,c))l=c;else{if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++),a[c]=d++,l=String(s)}if(l!==``){if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++)}for(i=2,r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;for(;;)if(m<<=1,h==t-1){p.push(n(m));break}else h++;return p.join(``)},decompress:function(e){return e==null?``:e==``?null:a._decompress(e.length,32768,function(t){return e.charCodeAt(t)})},_decompress:function(t,n,r){var i=[],a=4,o=4,s=3,c=``,l=[],u,d,f,p,m,h,g,_={val:r(0),position:n,index:1};for(u=0;u<3;u+=1)i[u]=u;for(f=0,m=2**2,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;switch(f){case 0:for(f=0,m=2**8,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;g=e(f);break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;g=e(f);break;case 2:return``}for(i[3]=g,d=g,l.push(g);;){if(_.index>t)return``;for(f=0,m=2**s,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;switch(g=f){case 0:for(f=0,m=2**8,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 2:return l.join(``)}if(a==0&&(a=2**s,s++),i[g])c=i[g];else if(g===o)c=d+d.charAt(0);else return null;l.push(c),i[o++]=d+c.charAt(0),a--,d=c,a==0&&(a=2**s,s++)}}};return a})();typeof define==`function`&&define.amd?define(function(){return n}):t!==void 0&&t!=null?t.exports=n:typeof angular<`u`&&angular!=null&&angular.module(`LZString`,[]).factory(`LZString`,function(){return n})}))(),v=`dsm_ui_state`,y=[79,138,44,213,113,27,227,154],b=1,x={c:0,a:!1};function S(e){let t=JSON.stringify(e),n=2166136261;for(let e=0;e<t.length;e++)n^=t.charCodeAt(e),n=Math.imul(n,16777619);return n>>>0}function C(e){let t=``;for(let n=0;n<e.length;n++)t+=String.fromCharCode(e.charCodeAt(n)^y[n%y.length]);return t}function ee(){return Math.random().toString(36).slice(2,10)}function w(){try{let e=localStorage.getItem(v);if(!e)return null;let t=(0,_.decompressFromBase64)(e);if(!t)return null;let n=C(t),r=JSON.parse(n);if(r.v!==b)return null;let{h:i,...a}=r;return S(a)===i?r:null}catch{return null}}function T(e){try{let t={v:b,d:e,p:ee(),h:0};t.h=S({v:t.v,d:t.d,p:t.p});let n=(0,_.compressToBase64)(C(JSON.stringify(t)));localStorage.setItem(v,n)}catch{}}function E(){let e=w()?.d;return e?{c:typeof e.c==`number`&&e.c>=0?e.c:x.c,a:e.a===!0}:{...x}}function D(e){let t=w()?.d??{};e.c!==void 0&&(t.c=e.c),e.a!==void 0&&(t.a=e.a),T(t)}function O(){try{localStorage.removeItem(v)}catch{}}var k=r(`win98_envelope.png`),A=r(`win98_previous.png`),j=r(`win98_next.png`),M=r(`win98_go.png`),N=r(`win98_refresh.png`),P=1e3,F=null,I=null;function L(e,t){F=e,I=t}async function R(){let e=new(window.AudioContext??window.webkitAudioContext);try{let n=await fetch(t).then(e=>e.arrayBuffer()),r=await e.decodeAudioData(n),i=e.createBufferSource();i.buffer=r,i.connect(e.destination),i.start(0)}catch{e.close()}}function z(){return E().c}function B(e){D({c:e})}function V(){return E().a}function H(){D({a:!0})}function U(){let e=document.createElement(`button`);e.className=`achievement-hint`;let t=document.createElement(`img`);t.src=k,t.alt=``,t.width=12,t.height=12,t.className=`achievement-hint-icon`,e.append(t,` Achievement unlocked! Click to view.`),e.addEventListener(`click`,()=>{R(),e.remove(),W()}),document.body.append(e)}function W(){H();let t=document.createElement(`div`);t.className=`window-overlay achievement-overlay`,t.setAttribute(`role`,`dialog`),e(t,`
		<div class="window achievement-dialog">
			<div class="title-bar">
				<div class="title-bar-text">ACHIEVEMENT UNLOCKED!</div>
				<div class="title-bar-controls">
					<button aria-label="Close"></button>
				</div>
			</div>
			<div class="window-body" style="text-align: center; padding: 20px;">
				<pre style="font-family: monospace; font-size: 11px; line-height: 1.3; margin: 0 0 12px 0;">
      .--.  .--.
      /     \\/     \\
     |  []     []   |
    /|     ___      |\\
   / |    /   \\     | \\
  /  |   |  ∞  |  1 |  \\
  |  |    \\___/   0 |  |
  |  |       \\     /|  |
  |  |        \\   / |  |
  |__|_________\\_/__|__|
     |   1000   |
     |  VISITS  |
     |__________|
        ═══════
   EXHIBIT #0 ACHIEVEMENT
				</pre>
				<p style="font-size: 12px; margin: 8px 0;"><strong>MUSEUM VETERAN</strong></p>
				<p style="font-size: 11px; color: #686868; margin: 8px 0;">
					1,000 refreshes. 40+ jokes.<br />All for this one dialog box.
				</p>
				<p style="font-size: 11px; color: #686868; margin: 8px 0;">
					This is the internet —<br />effort is not always rewarded,<br />but it always finds its easter egg.
				</p>
				<div style="margin-top: 16px;">
					<button class="achievement-ok-btn" style="min-width: 75px;">OK</button>
				</div>
			</div>
		</div>
	`),I?.classList.add(`inactive`),document.body.append(t);let n=()=>{I?.classList.remove(`inactive`),t.remove()};t.querySelector(`.title-bar-controls button`)?.addEventListener(`click`,n),t.querySelector(`.achievement-ok-btn`)?.addEventListener(`click`,n),t.addEventListener(`click`,e=>{e.target===t&&n()})}function G(){O(),window.location.reload()}function K(){let t=document.createElement(`div`);t.className=`window-overlay m1-overlay`,e(t,`<div class="window m1-dialog">
			<div class="title-bar">
				<div class="title-bar-text">${c}</div>
				<div class="title-bar-controls"></div>
			</div>
			<div class="window-body">
				<div class="m1-hang-body">
					${i(l,`alt="" class="m1-hang-icon" width="32" height="32"`)}
					<div class="m1-hang-text">${f}</div>
				</div>
				<div class="m1-actions">
					<button id="reset-ok">${d}</button>
					<button id="reset-cancel" class="default">${s}</button>
				</div>
			</div>
		</div>`),document.body.append(t),I?.classList.add(`inactive`),t.querySelector(`#reset-ok`)?.addEventListener(`click`,()=>{G()}),t.querySelector(`#reset-cancel`)?.addEventListener(`click`,()=>{I?.classList.remove(`inactive`),t.remove()}),t.addEventListener(`click`,e=>{e.target===t&&(I?.classList.remove(`inactive`),t.remove())})}var q=0,J=null,Y=null;async function X(){if(J)return;let e=await g(()=>import(`./jokes.IjKlRV2a.js`),[]);J=e.EGG_JOKES,q=J.length,Y=e.patchCHOSVersion}function Z(t,r){if(!F||!J)return;let a=J[t-1],s=`
		<div class="article-nav">
			<a href="${n}" id="egg-back-link">${p}</a>
		</div>
		${r?`<div class="egg-nav">
			<button class="egg-nav-prev default" data-egg-go="${(t-2+q)%q+1}">${i(A,`alt="" class="egg-nav-icon" width="12" height="12"`)}</button>
			<span class="egg-nav-label">${m(t,q)}</span>
			<button class="egg-nav-next default" data-egg-go="${t%q+1}">${i(j,`alt="" class="egg-nav-icon" width="12" height="12"`)}</button>
			<span class="egg-nav-sep"></span>
			<input type="text" class="egg-nav-input" placeholder="#" />
			<button class="egg-nav-go default">${i(M,`alt="Go" class="egg-nav-icon" width="12" height="12"`)}</button>
			<span class="egg-nav-sep"></span>
			<button class="egg-nav-reset default">${i(N,`alt="${o}" class="egg-nav-icon" width="12" height="12"`)}</button>
		</div>`:``}
		<div class="article-content">
			${a}
		</div>
	`;if(e(F,s),r&&te(t),r){F.querySelectorAll(`[data-egg-go]`).forEach(e=>{e.addEventListener(`click`,()=>{Z(Number(e.dataset.eggGo),!0)})});let e=F.querySelector(`.egg-nav-input`),t=F.querySelector(`.egg-nav-go`),n=()=>{if(!e)return;let t=parseInt(e.value,10);if(Number.isNaN(t)||t<1||t>q){e.value=``;return}Z(t,!0)};t?.addEventListener(`click`,n),e?.addEventListener(`keydown`,e=>{e.key===`Enter`&&n()}),F.querySelector(`.egg-nav-reset`)?.addEventListener(`click`,K)}Y?.()}function Q(){try{let e=new URLSearchParams(window.location.search).get(`joke`);if(!e)return null;let t=parseInt(e,10);return Number.isNaN(t)||t<1||t>q?null:t}catch{return null}}function te(e){try{let t=new URL(window.location.href);t.searchParams.set(`joke`,String(e)),history.replaceState(null,``,t.pathname+t.search)}catch{}}function $(){return Math.floor(Math.random()*q)+1}function ne(e){let t=document.querySelector(`.title-bar-text`);t&&(t.textContent=e),document.title=`${e}${a}`}async function re(){if(!F)return;await X(),h();let e=z()+1;B(e),e>=P&&!V()&&U(),ne(u);let t=V();Z(t?Q()??$():$(),t)}L(document.querySelector(`#app`),document.querySelector(`.title-bar`)),re().catch(console.error);