["#stats","#feedback"].includes(location.hash)&&(document.documentElement.dataset.trialPanel=location.hash),(function(){const r=new URL(location.href),i=new URLSearchParams,a={mode:["pve","training","pvp"],hero:["arc","shadow"],chapter:["1","2","3"],activity:["endless"],map:["range","arena"]};for(const[n,c]of Object.entries(a)){const l=r.searchParams.get(n);c.includes(l)&&i.append(n,l)}r.search=i,r.hash="",location.href!==r.href&&history.replaceState(null,"",r)})(),window.RidgeArrival=(()=>{"use strict";const r=document.createElement("div"),i=e=>document.getElementById(e),a=new URLSearchParams(location.search),n=a.get("mode")==="training"||!a.has("mode")&&a.get("map")==="range",c=a.get("mode")==="pvp"||!a.has("mode")&&!n&&(a.get("map")==="arena"||a.get("p")&&a.get("lan")),l=!n&&!c&&a.get("activity")!=="endless",L=n?"山脊靶场":c?"双塔枢纽":l?"机械失乐园":"无尽深渊",H=n?"训练基地 / 07":c?"团队竞技 / 双塔":l?"剧情副本 / 单人":"无尽深渊 / 生存",F=n?"在移动靶前试试不同距离的点射。":c?"留意队友位置和敌人的脚步方向。":l?"旋木领班、送葬乐长和安珂每损失 10% 生命，都会掉落特殊弹药。":"连续击杀提高积分倍率，选择词条时暂停连杀计时。",f=["装配武器与角色","角色装配","武器校准","场景与灯光"],b=["assets.js","studio-data.js","wardrobe-data.js","arsenal63-data.js","reports.js","spectrum-data.js"];function A(){try{if(performance.getEntriesByType?.("navigation")?.[0]?.type==="reload"||!document.referrer)return!0;const e=new URL(location.href),t=new URL(document.referrer);return e.origin!==t.origin||e.pathname!==t.pathname}catch{return!0}}const d=A(),I=performance.now();let M=!1,R=!1,x=0;function U(){let e=97331;const t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;let s="";for(let o=0;o<460;o++){const m=(t()*2e3-1e3).toFixed(1),h=(t()*1060-530).toFixed(1);if(Math.abs(m)<320&&Math.abs(h+94)<272||h>260)continue;const D=(.22+Math.pow(t(),6)*1.23).toFixed(2);s+='<circle cx="'+m+'" cy="'+h+'" r="'+D+'" opacity="'+(.17+.67*t()).toFixed(2)+'"/>'}return'<svg class="distant" viewBox="-1000 -530 2000 1060" preserveAspectRatio="xMidYMid slice" fill="#e2f4ff" aria-hidden="true">'+s+"</svg>"}function Z(){return`<div class="limb" aria-hidden="true"></div>${U()}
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
   </div>`}r.id="arrival",r.className=d?"firstLight":n||c?"field":l?"opera":"endless",r.setAttribute("aria-label",d?"命运3":"正在进入"+L);const u=(e,t,s)=>{const o=e*Math.PI*2/t;return(s*Math.cos(o)).toFixed(2)+" "+(s*Math.sin(o)).toFixed(2)},T=(e,t)=>Array.from({length:e},(s,o)=>t(o)).join(""),z=T(72,e=>'<path d="M'+u(e,72,e%6?227:218)+"L"+u(e,72,231)+'"/>'),q=T(12,e=>'<path d="M'+u(e,12,62)+"L"+u(e+1,12,174)+" "+u(e+2,12,62)+'"/><g transform="translate('+u(e,12,174)+')"><circle r="8"/><circle class="point" r="2.8"/></g>');r.innerHTML=(d?Z():`
<div id="travelBrand"><b>命运3</b></div>
    <svg viewBox="-248 -248 496 496" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1">
      <g class="rim">${z}<circle r="215"/><circle r="241" stroke-dasharray="2 12"/></g>
      <g class="revolve"><circle r="182"/><circle r="172"/><circle r="163" stroke-dasharray="1 4"/>
        <path d="M-125 -146L-190 -30 -162 98 -74 179 74 179 162 98 190 -30 125 -146 0 -190Z"/>
        ${q}
      </g>
      <circle class="tracer" r="210" stroke-width="2.5" stroke-dasharray="32 82 134 189"/>
      <circle r="68" opacity=".3"/><circle r="57" stroke-dasharray="1 7"/>
      <path class="stamp" d="M-36 17 -13 -17h12L-24 17zm20 0L7 -17l28 34H21L8 -1-4 17z"/>
    </svg>
    <div class="destination">
      <div class="platform">${H}</div><div class="title">${L}</div>
      <div class="advice">${F}</div>
    </div>
    `)+`<div class="arrivalFoot">
      <div class="arrivalState"><span id="travelTask" role="status">${f[0]}</span><output id="travelCount"></output></div>
      <div class="stations" aria-hidden="true">${f.map((e,t)=>'<i id="station'+t+'"></i>').join("")}</div>
      <button type="button" id="travelRetry" hidden>重新载入</button>
    </div>`,document.body.appendChild(r),document.title="命运3 · "+L;const j=i("travelCount"),E=i("travelTask"),N=f.map((e,t)=>i("station"+t)),g=i("menu");g&&(g.inert=!0);let k=0,_=0,p=!1,v=!1,S=!1;function y(e,t=0,s=0){p||v||e<k||(k=e,E.textContent!==f[e]&&(E.textContent=f[e]),j.textContent=s?t+" / "+s:"0"+(e+1)+"　／　04",N.forEach((o,m)=>{const h=m<e?1:m===e&&s?t/s:0;o.style.setProperty("--load",String(Math.min(1,h))),o.classList.toggle("current",m===e)}))}function B(e){k||S||!e.target?.src||b.includes(e.target.src.split("/").pop())&&y(0,++_,b.length)}function C(){if(p||v)return;R=!0;const e=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,t=d&&!M?(e?890:2210)-(performance.now()-I):0;if(t>0){clearTimeout(x),x=setTimeout(C,Math.ceil(t));return}p=!0,clearTimeout(x),r.removeEventListener("pointerdown",w),window.removeEventListener("keydown",w,!0),document.removeEventListener?.("load",B,!0),window.removeEventListener("error",$,!0),g&&(g.inert=!1),r.classList.add("complete"),r.setAttribute("aria-hidden","true"),setTimeout(()=>r.remove(),d&&!e?521:306)}function w(e){document.querySelector("dialog[open]")||!d||p||v||e.repeat||e.type==="keydown"&&!["Space","Enter","Escape"].includes(e.code)||(e.preventDefault(),e.stopPropagation(),M=!0,R&&C())}d&&(r.addEventListener("pointerdown",w),window.addEventListener("keydown",w,!0));function P(e){p||(v=!0,E.textContent=e,j.textContent="",r.classList.add("failed"),i("travelRetry").hidden=!1)}function $(e){e.target?.tagName==="SCRIPT"&&e.target.src&&P("未能读取 "+e.target.src.split("/").pop()+"。请刷新后重试。")}return i("travelRetry").onclick=()=>location.reload(),y(0,0,b.length),document.addEventListener("load",B,!0),window.addEventListener("error",$,!0),{step:y,close:C,error:P,get debut(){return d&&!M&&!v},transfer(e,t){S=!0,y(0,e,t)}}})(),window.readyStyle=new Promise((r,i)=>{const a=document.getElementById("gameStyle");function n(){document.body.classList.remove("loading84"),r()}a.onload=n,a.onerror=()=>{document.body.classList.remove("loading84"),window.RidgeArrival?.error("游戏界面载入失败，请重新载入"),i(new Error("样式没有加载"))},a.media="all",a.sheet&&n()}),document.getElementById("travelTask").textContent="装配武器与角色",document.getElementById("travelCount").textContent="正在载入";
