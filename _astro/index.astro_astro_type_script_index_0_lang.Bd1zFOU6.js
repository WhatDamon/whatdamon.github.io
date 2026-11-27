import{A as e,D as t,a as n,c as r,k as i,o as a,s as o}from"./museum.BpfCLbC9.js";var s=document.querySelector(`.title-bar`);function c(){let e=document.querySelector(`#marquee-track`),t=e?.parentElement;if(!e||!t)return;let n=e.querySelector(`span`);if(!n)return;let r=n.offsetWidth+96,i=t.clientWidth,a=Math.max(Math.ceil(i/r)+2,2);for(let t=e.children.length;t<a;t++)e.append(n.cloneNode(!0));let o=Math.max(r/80,4);e.style.setProperty(`--marquee-duration`,`${o}s`),e.style.setProperty(`--marquee-scroll`,`${100/a}%`),e.classList.add(`animating`)}var l=`
<div class="window-overlay" id="dmca-overlay">
	<div class="window dmca-dialog">
		<div class="title-bar">
			<div class="title-bar-text">${r}</div>
			<div class="title-bar-controls">
				<button aria-label="Close" id="dmca-close-btn"></button>
			</div>
		</div>
		<div class="window-body">
			<p>${a}</p>
			<p style="color:#686868;font-size:10px">${o}</p>
			<div class="dmca-dialog-actions">
				<button id="dmca-feedback-btn">${n}</button>
			</div>
		</div>
	</div>
</div>`;function u(e){history.replaceState(null,``,`#dmca`),s?.classList.add(`inactive`),document.querySelector(`#dmca-overlay`)?.remove();let t=document.createRange().createContextualFragment(l);document.body.append(t);let n=document.querySelector(`#dmca-overlay`);n&&(n.querySelector(`#dmca-close-btn`)?.addEventListener(`click`,d),n.addEventListener(`click`,e=>{e.target===n&&d()}),n.querySelector(`#dmca-feedback-btn`)?.addEventListener(`click`,()=>{if(e.startsWith(`mailto:`)){let t=document.createElement(`a`);t.href=e,t.click()}}))}function d(){s?.classList.remove(`inactive`),document.querySelector(`#dmca-overlay`)?.remove(),history.replaceState(null,``,window.location.pathname+window.location.search)}c();var f=t({bulb:i,question:e}),p=f[Math.floor(Math.random()*f.length)],m=document.querySelector(`.trivia-item`),h=m?.querySelector(`img`),g=m?.querySelector(`.trivia-question`),_=m?.querySelector(`.trivia-answer`);p&&h&&g&&_&&(h.src=p.icon,g.innerHTML=p.question,_.innerHTML=p.answer),document.querySelector(`#dmca-link`)?.addEventListener(`click`,e=>{e.preventDefault();let t=e.currentTarget;u(t.getAttribute(`href`)??``)});