(function(){const e=new URL(location.href),a=new URLSearchParams,t={mode:["pve","training","pvp"],hero:["arc","shadow"],chapter:["1","2","3"],activity:["endless"],map:["range","arena"]};for(const[n,c]of Object.entries(t)){const r=e.searchParams.get(n);c.includes(r)&&a.append(n,r)}e.search=a,e.hash="",location.href!==e.href&&history.replaceState(null,"",e)})();
;
window.RidgeArrival=(()=>{"use strict";const r=document.createElement("div"),o=e=>document.getElementById(e),s=new URLSearchParams(location.search),d=s.get("mode")==="training"||!s.has("mode")&&s.get("map")==="range",u=s.get("mode")==="pvp"||!s.has("mode")&&!d&&s.get("map")==="arena",h=!d&&!u&&s.get("activity")!=="endless",L=d?"山脊靶场":u?"双塔枢纽":h?"机械失乐园":"无尽深渊",A=d?"训练基地 / 07":u?"团队竞技 / 双塔":h?"剧情副本 / 单人":"无尽深渊 / 生存",P=d?"在移动靶前试试不同距离的点射。":u?"留意队友位置和敌人的脚步方向。":h?"旋木领班、送葬乐长和安珂每损失 10% 生命，都会掉落特殊弹药。":"连续击杀提高积分倍率，选择词条时暂停连杀计时。",f=["装配武器与角色","角色装配","武器校准","场景与灯光"],M=["assets.js","studio-data.js","wardrobe-data.js","arsenal63-data.js","reports.js","spectrum-data.js"];function S(){try{if(performance.getEntriesByType?.("navigation")?.[0]?.type==="reload"||!document.referrer)return!0;const e=new URL(location.href),t=new URL(document.referrer);return e.origin!==t.origin||e.pathname!==t.pathname}catch{return!0}}const n=false,Z=performance.now();let b=!1,T=!1,x=0;function z(){let e=97331;const t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;let i="";for(let a=0;a<460;a++){const l=(t()*2e3-1e3).toFixed(1),m=(t()*1060-530).toFixed(1);if(Math.abs(l)<320&&Math.abs(m+94)<272||m>260)continue;const D=(.22+Math.pow(t(),6)*1.23).toFixed(2);i+='<circle cx="'+l+'" cy="'+m+'" r="'+D+'" opacity="'+(.17+.67*t()).toFixed(2)+'"/>'}return'<svg class="distant" viewBox="-1000 -530 2000 1060" preserveAspectRatio="xMidYMid slice" fill="#e2f4ff" aria-hidden="true">'+i+"</svg>"}function I(){return`<div class="limb" aria-hidden="true"></div>${z()}
   <div class="eventHorizon" aria-hidden="true"><i></i><b></b></div>
   <div class="firstTitle">
    <svg class="insignia" viewBox="-110 -92 220 184" aria-hidden="true">
     <g fill="none" stroke="currentColor" stroke-width="1">
      <ellipse rx="96" ry="31" transform="rotate(-24)" stroke-dasharray="154 18 32 8" opacity=".48"/>
      <circle r="67" stroke-dasharray="1.5 7.27" opacity=".43"/>
      <path d="M0-86v17M0 65v23M-86 0h16M86 0H70"/>
     </g>
     <path fill="currentColor" d="M-59 31 -10-49H2L-45 31ZM-29 31 11-36 54 31H38L11-12-15 31Z"/>
     <path fill="#fff4df" d="M8 13l4-7 12 20H11L4 38H-7Z"/>
    </svg>
    <h1 aria-label="命运3">命运<span>3</span></h1>
    <div class="folio" aria-hidden="true"><i></i><b></b><i></i></div>
   </div>`}r.id="arrival",r.className=n?"firstLight":d||u?"field":h?"opera":"endless",r.setAttribute("aria-label",n?"命运3":"正在进入"+L);const c=(e,t,i)=>{const a=e*Math.PI*2/t;return(i*Math.cos(a)).toFixed(2)+" "+(i*Math.sin(a)).toFixed(2)},j=(e,t)=>Array.from({length:e},(i,a)=>t(a)).join(""),U=j(72,e=>'<path d="M'+c(e,72,e%6?227:218)+"L"+c(e,72,231)+'"/>'),N=j(12,e=>'<path d="M'+c(e,12,62)+"L"+c(e+1,12,174)+" "+c(e+2,12,62)+'"/><g transform="translate('+c(e,12,174)+')"><circle r="8"/><circle class="point" r="2.8"/></g>');r.innerHTML=(n?I():`
<div id="travelBrand"><b>命运3</b></div>
    <svg viewBox="-248 -248 496 496" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1">
      <g class="rim">${U}<circle r="215"/><circle r="241" stroke-dasharray="2 12"/></g>
      <g class="revolve"><circle r="182"/><circle r="172"/><circle r="163" stroke-dasharray="1 4"/>
        <path d="M-125 -146L-190 -30 -162 98 -74 179 74 179 162 98 190 -30 125 -146 0 -190Z"/>
        ${N}
      </g>
      <circle class="tracer" r="210" stroke-width="2.5" stroke-dasharray="32 82 134 189"/>
      <circle r="68" opacity=".3"/><circle r="57" stroke-dasharray="1 7"/>
      <path class="stamp" d="M-36 17 -13 -17h12L-24 17zm20 0L7 -17l28 34H21L8 -1-4 17z"/>
    </svg>
    <div class="destination">
      <div class="platform">${A}</div><div class="title">${L}</div>
      <div class="advice">${P}</div>
    </div>
    `)+`<div class="arrivalFoot">
      <div class="arrivalState"><span id="travelTask" role="status">${f[0]}</span><output id="travelCount"></output></div>
      <div class="stations" aria-hidden="true">${f.map((e,t)=>'<i id="station'+t+'"></i>').join("")}</div>
      <button type="button" id="travelRetry" hidden>重新载入</button>
    </div>`,document.body.appendChild(r),document.title="命运3 · "+L;const R=o("travelCount"),k=o("travelTask"),_=f.map((e,t)=>o("station"+t)),g=o("menu");g&&(g.inert=!0);let E=0,q=0,p=!1,v=!1,$=!1;function y(e,t=0,i=0){p||v||e<E||(E=e,k.textContent!==f[e]&&(k.textContent=f[e]),R.textContent=i?t+" / "+i:"0"+(e+1)+"　／　04",_.forEach((a,l)=>{const m=l<e?1:l===e&&i?t/i:0;a.style.setProperty("--load",String(Math.min(1,m))),a.classList.toggle("current",l===e)}))}function H(e){E||$||!e.target?.src||M.includes(e.target.src.split("/").pop())&&y(0,++q,M.length)}function C(){if(p||v)return;T=!0;const e=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,t=n&&!b?(e?890:2210)-(performance.now()-Z):0;if(t>0){clearTimeout(x),x=setTimeout(C,Math.ceil(t));return}p=!0,clearTimeout(x),r.removeEventListener("pointerdown",w),window.removeEventListener("keydown",w,!0),document.removeEventListener?.("load",H,!0),window.removeEventListener("error",B,!0),g&&(g.inert=!1),r.classList.add("complete"),r.setAttribute("aria-hidden","true"),setTimeout(()=>r.remove(),n&&!e?521:306)}function w(e){!n||p||v||e.repeat||e.type==="keydown"&&!["Space","Enter","Escape"].includes(e.code)||(e.preventDefault(),e.stopPropagation(),b=!0,T&&C())}n&&(r.addEventListener("pointerdown",w),window.addEventListener("keydown",w,!0));function F(e){p||(v=!0,k.textContent=e,R.textContent="",r.classList.add("failed"),o("travelRetry").hidden=!1)}function B(e){e.target?.tagName==="SCRIPT"&&e.target.src&&F("未能读取 "+e.target.src.split("/").pop()+"。请刷新后重试。")}return o("travelRetry").onclick=()=>location.reload(),y(0,0,M.length),document.addEventListener("load",H,!0),window.addEventListener("error",B,!0),{step:y,close:C,error:F,get debut(){return n&&!b&&!v},transfer(e,t){$=!0,y(0,e,t)}}})();
;
window.readyStyle=new Promise((o,n)=>{const e=document.getElementById("gameStyle");function t(){document.body.classList.remove("loading84"),o()}e.onload=t,e.onerror=()=>{document.body.classList.remove("loading84"),window.RidgeArrival?.error("游戏界面载入失败，请重新载入"),n(new Error("样式没有加载"))},e.media="all",e.sheet&&t()}),document.getElementById("travelTask").textContent="装配武器与角色",document.getElementById("travelCount").textContent="正在载入";
;(()=>{const s=document.getElementById("arrival");if(!s)return;const a=document.createElement("a");a.href="./";a.textContent="‹　返回玩法选择";a.className="return85";s.appendChild(a)})();