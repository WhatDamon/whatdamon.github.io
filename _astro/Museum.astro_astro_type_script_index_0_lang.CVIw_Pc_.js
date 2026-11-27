import{t as e}from"./utils.CDKS67qZ.js";import{d as t}from"./site.gwPblWsi.js";import{C as n,M as r,S as i,_ as a,b as o,g as s,i as c,j as l,n as u,r as d,v as f,w as p,x as m,y as h}from"./museum.BpfCLbC9.js";function g(){let e=new Date().getHours(),t=[u[Math.floor(e/6)],...c],n=[`font-size: 20px; font-weight: bold; color: #008080;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 13px; color: #686868;`,`font-size: 11px; color: #a0a0a0;`,`font-size: 14px; font-weight: bold; color: #008080;`],r=t.map(e=>`%c${e}`).join(`
`);console.log(r,...n),console.log(`%c\n  ╔═══════════════════════════════════╗\n  ║    ${d}    ║\n  ╚═══════════════════════════════════╝\n`,`color: #008080; font-size: 11px; font-family: monospace;`)}function _(e){let t=document.querySelector(`#marquee-track`);t&&t.classList.toggle(`animating`,e)}function v(a){let s=a.querySelector(`.title-bar-text`),c=a.querySelector(`.window-body`);!s||!c||(s.textContent=p(t),e(c,`<div class="m1-hang-body">
			${r(l,`alt="" class="m1-hang-icon" width="32" height="32"`)}
			<div class="m1-hang-text">${n}</div>
		</div>
		<div class="m1-actions">
			<button id="m1-kill">${i}</button>
			<button id="m1-cancel" class="default">${m}</button>
		</div>`),document.querySelector(`#m1-cancel`)?.addEventListener(`click`,()=>{_(!0),a.closest(`.m1-overlay`)?.remove()}),document.querySelector(`#m1-kill`)?.addEventListener(`click`,()=>{s.textContent=o,e(c,`<p>${h}</p><div class="m1-actions"><button id="m1-close">${f}</button></div>`),document.querySelector(`#m1-close`)?.addEventListener(`click`,()=>{_(!0),a.closest(`.m1-overlay`)?.remove()})}),_(!1))}function y(){let t=document.querySelector(`.title-bar-controls button[aria-label="Close"]`);t&&t.addEventListener(`click`,()=>{if(document.querySelector(`.m1-overlay`))return;let t=document.createElement(`div`);t.className=`window-overlay m1-overlay`,e(t,`
			<div class="window m1-dialog">
				<div class="title-bar">
					<div class="title-bar-text">${a}</div>
					<div class="title-bar-controls"></div>
				</div>
				<div class="window-body">
					<p>${s}</p>
					<div class="m1-actions">
						<button id="m1-yes">是</button>
						<button id="m1-no">否</button>
					</div>
				</div>
			</div>
		`),document.body.append(t),document.querySelector(`#m1-yes`)?.addEventListener(`click`,()=>{v(t)}),document.querySelector(`#m1-no`)?.addEventListener(`click`,()=>{t.remove()})})}g(),y();