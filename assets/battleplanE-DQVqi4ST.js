import{r as p,j as e}from"./styles-DZxd1L5p.js";import{eE as te,eF as ye,eG as le,eH as H,eI as $,eJ as M,eK as _e,eL as Ie,eM as Te,cP as Re,d1 as Be,d2 as Fe,eN as Me,eO as Oe,d3 as We,d4 as qe,d5 as Ue,eP as Ce,dg as U,r as f,eQ as He,eR as Ge,eS as ne,eT as Xe,d6 as Ye,cQ as Ke,d7 as he,aE as Ve,eU as Je,eV as Ze,d8 as re,eW as Qe,eX as ea,eY as ie,bT as aa,eZ as oe,d9 as de,e_ as D,e$ as O,f0 as sa,da as W,db as ta,dc as la,f1 as na,i as G,de as ra,df as ia,dh as pe,di as oa,dj as da,cS as pa,dk as ca,dl as ba,f2 as ya,f3 as ha,dm as ma}from"./index-DOXPhGzF.js";import{h as ua,r as xa}from"./rowHold-DGNMiUPZ.js";import{u as ga,R as fa,L as ce}from"./family-B52eV0Ae.js";function ka({title:x=null,today:o=""}={}){return x?`Next: ${x} — unroll the day`:`The day ${o} · unroll to plan`}function ja({anchors:x,hours:o,onSetAnchors:b=null,alarms:y=null,alarmKinds:h=ye,onSetStoneAlarm:c=null}){const[t,m]=p.useState(null),[k,j]=p.useState(null),[P,N]=p.useState(()=>{var a,l;return((l=(a=te)==null?void 0:a.last())==null?void 0:l.leave)??null});p.useEffect(()=>{var a;return(a=te)==null?void 0:a.listen(l=>N(l.leave))},[]),p.useEffect(()=>{if(!t)return;const a=l=>{var r,i,g,I;((I=(g=(i=(r=l.target)==null?void 0:r.closest)==null?void 0:i.call(r,".dc-band-pen"))==null?void 0:g.dataset)==null?void 0:I.stone)!==t.stone&&m(null)};return document.addEventListener("pointerdown",a),()=>document.removeEventListener("pointerdown",a)},[t]);const d=p.useRef(null);p.useEffect(()=>{var a;t!=null&&t.editing||!d.current||((a=document.querySelector(`.dc-band-pen[data-stone="${d.current}"] .dc-band-choose`))==null||a.focus(),d.current=null)},[t]);const n=a=>{d.current=a,m(null)},w=a=>{j(null),m(l=>(l==null?void 0:l.stone)===a&&!l.editing?null:{stone:a,editing:!1,draft:"",error:null})},v=a=>{j(null),m({stone:a,editing:!0,draft:Te(x,a),error:null})},S=a=>{if(a.preventDefault(),!(t!=null&&t.editing))return;const l=Ie(x,t.stone,t.draft);if(!l.ok){m({...t,error:l.error});return}l.changed&&(b==null||b(l.write)),n(t.stone),j({stone:t.stone,line:l.said})},E=a=>{a.key==="Escape"&&(a.stopPropagation(),n((t==null?void 0:t.stone)??null))},A=a=>{if(!(t!=null&&t.editing))return;const l=c(t.stone,a);m({...t,alarmSaid:l!=null&&l.ok?{kind:a}:l!=null&&l.error?{error:l.error}:null})};return a=>b?e.jsxs("div",{className:"dc-band-wrap lay-bpe-stone",children:[e.jsxs("div",{className:`dc-band dc-band-pen${(t==null?void 0:t.stone)===a?" is-chosen":""}${(t==null?void 0:t.stone)===a&&t.editing?" is-editing":""}`,"data-stone":a,onKeyDown:E,children:[(t==null?void 0:t.stone)===a&&t.editing?e.jsxs("form",{className:"dc-pen-editor",onSubmit:S,noValidate:!0,children:[e.jsxs("label",{className:"dc-pen-field",children:[e.jsx("span",{className:"dc-stone",children:H[a]}),e.jsx("input",{className:"dc-pen-time",type:"time",value:t.draft,"aria-label":$.field(a),autoFocus:!0,onChange:l=>m({...t,draft:l.target.value,error:null})})]}),e.jsxs("span",{className:"dc-pen-acts",children:[e.jsx("button",{type:"submit",className:"dc-pen-keep",title:$.keepTitle(a),children:$.keep}),e.jsx("button",{type:"button",className:"dc-pen-leave",onClick:()=>n(a),title:$.leaveTitle,children:$.leave})]}),t.error&&e.jsx("p",{className:"dc-pen-refused",role:"alert",children:t.error})]}):e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",className:"dc-band-choose","aria-expanded":(t==null?void 0:t.stone)===a,onClick:()=>w(a),title:$.chooseTitle(a),children:[e.jsx("span",{className:"dc-hour",children:le(o[a])}),e.jsx("span",{className:"dc-stone",children:H[a]})]}),e.jsx("button",{type:"button",className:"dc-pen",onClick:()=>v(a),title:$.pen(a),"aria-label":$.pen(a),children:e.jsx("span",{"aria-hidden":"true",children:"✎"})})]}),(t==null?void 0:t.stone)===a&&t.editing&&y&&c&&e.jsxs("div",{className:"dc-pen-alarm",role:"group","aria-label":M.group(a),children:[e.jsx("span",{className:"dc-pen-alarm-label","aria-hidden":"true",children:M.label}),e.jsx("span",{className:"dc-pen-alarm-kinds",children:h.map(l=>e.jsx("button",{type:"button",className:"dc-pen-alarm-kind","aria-pressed":y[a]===l,onClick:()=>A(l),title:M.title[l](a),children:M.kind[l]},l))}),(()=>{const l=_e({said:t.alarmSaid,kind:y[a],hm:o[a],leave:P});return l?e.jsx("p",{className:"dc-pen-alarm-said",role:"status",children:l}):null})()]})]}),(k==null?void 0:k.stone)===a&&e.jsx("p",{className:"dc-pen-said",role:"status",children:k.line})]},a):e.jsxs("div",{className:"dc-band lay-bpe-stone",children:[e.jsx("span",{className:"dc-hour",children:le(o[a])}),e.jsx("span",{className:"dc-stone",children:H[a]})]},a)}const q=Object.freeze({door:"In hand",title:"Every open step in the realm, by quest, priority, week or month",sheet:"In hand"}),Na=new Map,me={light:"Light",medium:"Medium",deep:"Deep"};function Da({sheetYields:x=!1,guide:o=null,orders:b=[],energy:y="high",onSetEnergy:h,isCampDay:c=!1,onToggleCampDay:t,sleepNight:m=null,sleepAnswered:k=null,onSleepAnswer:j=null,campDays:P=[],today:N,onSelectQuest:d,onCompleteTask:n,onReoptimize:w,onOpenBookshelf:v=null,dodges:S=Na,anchors:E,onVerdictMenu:A,onHoldMenu:_=null,onOpenRite:a=null,onClose:l,rolled:r=!0,onRoll:i,stepsMark:g=null,noDay:I=[],onNameRiteDay:X=null,onOpenGatehouse:T=null,held:Y=[],onTickHeld:K=null,epics:z=null,statuses:V=null,onOpenRoadInShelf:ue=null,onSetAnchors:xe=null,stoneAlarms:ge=null,alarmKinds:fe=ye,onSetStoneAlarm:ke=null}){const je=ga(),[,Ne]=p.useState(0),[J,Z]=p.useState(!1),[we,C]=Re();p.useEffect(()=>{r&&C(null)},[r,C]),p.useEffect(()=>{const s=setInterval(()=>Ne(L=>L+1),6e4);return()=>clearInterval(s)},[]);const{hours:R,placeholder:ve}=p.useMemo(()=>Be({anchors:E}),[E]),Ee=p.useMemo(()=>Fe(R),[R]),Le=ja({anchors:E,hours:R,onSetAnchors:xe,alarms:ge,alarmKinds:fe,onSetStoneAlarm:ke}),$e=Me({lit:!!o,graduated:!!z&&Oe(z,V)}),B=s=>$e?Le(s):null,Q=p.useMemo(()=>We(b,s=>s.task.effort,s=>s.task.title,s=>s.urgent===!0),[b]),ee=new Date,ae=qe(ee.getHours()*60+ee.getMinutes(),R),De=Ue(b),Se=b.length===0,se=(o==null?void 0:o.target)==="task"?b.find(s=>s.task.id===o.taskId):null,u=se??b[0]??null,Ae=!!se||(o==null?void 0:o.target)==="energy";if(r||x)return e.jsxs("div",{className:"lay-bpe",children:[e.jsx("style",{children:be}),e.jsxs("div",{className:`lay-bpe-rod${Ae?" guide-lit":""}`,style:{bottom:`${je+He}px`,height:`${Ce}px`},children:[u&&U(u.task,f())!=="none"&&e.jsx(fa,{onPress:()=>{U(u.task,f())!=="none"&&(n==null||n(u.quest.id,u.task.id))},label:`Sign off ${u.task.title}`}),e.jsxs("button",{type:"button",className:"lay-bpe-rodbtn",onClick:()=>i==null?void 0:i(!1),"aria-label":ka(u?{title:u.task.title}:{today:N}),children:[e.jsx("span",{className:"lay-rod-text",children:u?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-rod-kicker",children:"Next"}),u.task.title]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-rod-kicker",children:"The day"}),N," · unroll to plan"]})}),e.jsx("span",{className:"lay-rod-chev","aria-hidden":"true",children:"⌃"})]})]})]});const ze=()=>i==null?void 0:i(!0),Pe={...Ge,onPress:()=>{var s;return C(((s=w==null?void 0:w())==null?void 0:s.line)??null)}};return e.jsxs("div",{className:"lay-bpe",children:[e.jsx("style",{children:be}),e.jsxs(ce,{name:"The day",badge:ne.battleplan,rods:!0,onSetDown:ze,escapes:!J,lead:Pe,said:we,ariaLabel:"The day, unrolled",children:[e.jsxs("div",{className:"lay-bpe-top",children:[e.jsx(Xe,{text:N,className:"lay-bpe-date",size:52}),e.jsxs("p",{className:"lay-bpe-claim",children:[e.jsx("span",{children:"A winnable day, nothing more."}),e.jsxs("span",{title:Ye,children:["~",Ke(De)," planned"]})]})]}),e.jsxs("div",{className:`lay-bpe-energy${re(o,"energy")?` ${he}`:""}`,role:"group","aria-label":"Today's energy",children:[e.jsx("span",{className:"lay-bpe-energy-label",children:"Today's energy"}),e.jsx("button",{type:"button",className:`lay-bpe-energy-btn energy-cell energy-camp${c?" on lit":""}`,"aria-pressed":!!c,"aria-label":c?"Camp Day — resting today":"Camp Day — rest today",title:Ve.campDay,onClick:()=>{c||t==null||t()},children:e.jsx(Je,{})}),["low","medium","high"].map((s,L)=>e.jsx("button",{type:"button",className:`lay-bpe-energy-btn energy-cell${!c&&y===s?" on lit":""}`,"aria-pressed":!c&&y===s,"aria-label":`${s[0].toUpperCase()}${s.slice(1)} energy`,onClick:()=>h==null?void 0:h(s),title:`${s[0].toUpperCase()}${s.slice(1)} energy — the day's five are chosen against it`,children:e.jsx(Ze,{n:L+1})},s))]}),c&&e.jsx("p",{className:"lay-bpe-open lay-bpe-camp",children:Qe}),e.jsx(ea,{night:m,level:c?"camp":y,today:f(),answered:k,onAnswer:j,onSetEnergy:h,className:"sleep-phone"}),(v||z)&&e.jsxs("div",{className:"lay-bpe-acts",children:[v&&e.jsx("button",{type:"button",className:"lay-bpe-allquests",onClick:v,title:ie.title,children:ie.word}),z&&e.jsx("button",{type:"button",className:"lay-bpe-register-door",onClick:()=>Z(!0),title:q.title,children:q.door})]}),Se?e.jsx(aa,{children:oe.empty}):e.jsxs(e.Fragment,{children:[B("wake"),B("breakfast"),Ee.map((s,L)=>e.jsxs(p.Fragment,{children:[e.jsxs("section",{className:`lay-bpe-field${ae===s.id?" is-now":""}`,children:[e.jsxs("header",{className:"lay-bpe-field-head",children:[e.jsx("span",{className:"lay-bpe-field-name",children:s.label}),e.jsxs("span",{className:"lay-bpe-field-hours",children:[de(s.from)," – ",de(s.to)]}),ae===s.id&&e.jsx("span",{className:"lay-bpe-here",children:"you are here"})]}),Q[s.id].length===0?e.jsx("p",{className:"lay-bpe-open",children:"Open ground."}):e.jsx("ul",{className:"lay-bpe-list",children:Q[s.id].map(F=>e.jsx(wa,{entry:F,lit:re(o,"task",F.task.id),dodges:S,onSelectQuest:d,onCompleteTask:n,onVerdictMenu:A,onHoldMenu:_,onOpenRite:a,campDays:P,onOpenGatehouse:T,stepsLine:g&&g.taskId===F.task.id?g.line:null},F.task.id))})]}),L<2&&B(L===0?"lunch":"supper")]},s.id)),B("bed")]}),Y.length>0&&e.jsxs("section",{className:"lay-bpe-field lay-bpe-noday lay-bpe-held","aria-label":D.head,children:[e.jsx("header",{className:"lay-bpe-field-head",children:e.jsx("span",{className:"lay-bpe-field-name",children:D.head})}),e.jsx("ul",{className:"lay-bpe-list",children:Y.map(s=>e.jsxs("li",{className:`lay-bpe-row${O(s)?" is-done":""}`,children:[K&&e.jsx("button",{type:"button",className:"lay-bpe-sign","aria-pressed":O(s),title:O(s)?D.untick:D.tick,"aria-label":O(s)?`${s.step.title}: ${D.untick}`:`${s.step.title}: ${D.tick}`,onClick:()=>K(s.id),children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}),e.jsxs("button",{type:"button",className:"lay-bpe-main",onClick:()=>T==null?void 0:T(),disabled:!T,title:D.press,children:[e.jsx("span",{className:"lay-bpe-title",children:s.step.title}),e.jsx("span",{className:"lay-bpe-meta",children:sa(s)})]})]},s.id))}),e.jsx("p",{className:"lay-bpe-open",children:D.why})]}),I.length>0&&e.jsxs("section",{className:"lay-bpe-field lay-bpe-noday","aria-label":W.head,children:[e.jsx("header",{className:"lay-bpe-field-head",children:e.jsx("span",{className:"lay-bpe-field-name",children:W.head})}),e.jsx("ul",{className:"lay-bpe-list",children:I.map(s=>e.jsxs("li",{className:"lay-bpe-row",children:[e.jsxs("button",{type:"button",className:"lay-bpe-main",onClick:()=>a?a(s.task.id):d==null?void 0:d(s.quest.id),title:a?W.press:`Open ${s.quest.title}`,children:[e.jsx("span",{className:"lay-bpe-title",children:s.task.title}),e.jsxs("span",{className:"lay-bpe-meta",children:[e.jsx("i",{className:"lay-bpe-accent",style:{background:s.epic.accent},"aria-hidden":"true"}),me[s.task.effort]??"Medium"," · ",ta(s.task,f())]})]}),X&&e.jsx(la,{dress:"lay-bpe",short:!0,onName:L=>X(s.quest.id,s.task.id,L)})]},s.task.id))}),e.jsx("p",{className:"lay-bpe-open",children:W.why})]}),ve&&e.jsx("p",{className:"lay-bpe-placeholder",children:oe.placeholder})]}),J&&z&&e.jsx(ce,{name:q.sheet,badge:ne.battleplan,kind:"dark",onSetDown:()=>Z(!1),className:"lay-bpe-register",ariaLabel:q.title,children:e.jsx(na,{epics:z,statuses:V,orders:b,today:N,onSelectQuest:d,onOpenRoadInShelf:ue,onCompleteTask:n})})]})}function wa({entry:x,dodges:o,onSelectQuest:b,onCompleteTask:y,onVerdictMenu:h,onHoldMenu:c=null,onOpenRite:t=null,onOpenGatehouse:m=null,lit:k=!1,stepsLine:j=null,campDays:P=[]}){const{epic:N,quest:d,task:n}=x,w=G(n)?ra(n,{today:f(),campDays:P}):null,v=o.get(n.id)??0,S=ia({task:n,dodged:v}),[E,A]=p.useState(!1),_=!!t&&G(n),a=p.useRef(null);a.current=c?i=>c(ua(i),d.id,n.id):null;const l=p.useRef(null);l.current||(l.current=xa(i=>{var g;return(g=a.current)==null?void 0:g.call(a,i)}));const r=c?l.current:null;return e.jsxs("li",{className:`lay-bpe-row${S?" is-asked":""}${k?` ${he}`:""}`,children:[U(n,f())==="none"?e.jsx("span",{className:"lay-bpe-sign is-kept",role:"img","aria-label":pe(n,f()),title:pe(n,f()),children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}):e.jsx("button",{type:"button",className:"lay-bpe-sign",title:"Sign it off","aria-label":`Sign off ${n.title}`,onClick:()=>{U(n,f())!=="none"&&(y==null||y(d.id,n.id))},children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}),S&&e.jsx(oa,{title:n.title,open:E,onToggle:()=>A(i=>!i),className:"lay-bpe-bell"}),e.jsxs("button",{type:"button",className:"lay-bpe-main","data-holdable":r?"":void 0,onClick:()=>{r!=null&&r.takeClick()||(_?t(n.id):b==null||b(d.id))},onPointerDown:r==null?void 0:r.onPointerDown,onPointerMove:r==null?void 0:r.onPointerMove,onPointerUp:r==null?void 0:r.onPointerUp,onPointerCancel:r==null?void 0:r.onPointerCancel,onTouchEnd:r==null?void 0:r.onTouchEnd,onContextMenu:h?i=>h(i,d.id,n.id):c?i=>c(i,d.id,n.id):void 0,title:_?"Open this rite’s page":`Open ${d.title}`,children:[e.jsx("span",{className:"lay-bpe-title",children:n.title}),e.jsxs("span",{className:"lay-bpe-meta",children:[e.jsx("i",{className:"lay-bpe-accent",style:{background:N.accent},"aria-hidden":"true"}),me[n.effort]??"Medium",G(n)?` · ${da(n)}`:n.due?` · ${n.hardDue?"⚑ ":""}due ${pa(n.due)}`:"",e.jsx(ca,{task:n}),e.jsx(ba,{task:n})]}),w&&e.jsx("span",{className:"lay-bpe-bonus",children:w}),ya(n)&&e.jsx("span",{className:"lay-bpe-realm-mark",children:ha}),j&&e.jsx("span",{className:"lay-bpe-steps",children:j})]}),h&&e.jsx("button",{type:"button",className:"lay-bpe-more",onClick:i=>h(i,d.id,n.id),title:"Give this step a verdict — not today, out of my hands, needs more context…","aria-label":`Verdicts for ${n.title}`,children:"⋯"}),S&&E&&e.jsx(ma,{taskId:n.id,dodged:v,onOpenGatehouse:m,onDone:()=>A(!1),className:"lay-bpe-ask"})]})}const be=`
/* THE REGISTER LAID OUT FOR A THUMB (phone-held-register = B): the desk's own
   register, on the Lift's dark kind because its inks are drawn for the desk's
   dark bookcase (on paper its fact line and spines read light on light). Every
   press at 44px; the small words at the phone's own floor tokens, as X672
   raised them under a coarse pointer; the register's own "In hand" stands
   down, the sheet's name says it. */
.lay-bpe-register .sr-head > .study-col-label { display: none; }
.lay-bpe-register .sr-orders button { min-height: 44px; }
.lay-bpe-register .sr-chapter-head { min-height: 44px; }
.lay-bpe-register .sr-step-title { min-height: 44px; }
.lay-bpe-register .sr-tick { min-width: 44px; min-height: 44px; }
.lay-bpe-register .sr-locked,
.lay-bpe-register .sr-spine-today,
.lay-bpe-register .sr-scroll-note,
.lay-bpe-register .sr-chapter-head { font-size: var(--lay-fs-fine); }
.lay-bpe-register .sr-meta,
.lay-bpe-register .sr-plan { font-size: var(--lay-fs-note); }
.lay-bpe .lay-bpe-rod {
  position: fixed; left: 8px; right: 8px; z-index: 30; border-radius: 26px;
  background: linear-gradient(#d9c39a, #b89b6a 55%, #8c7248);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.55), inset 0 -3px 6px rgba(0, 0, 0, 0.25);
  display: flex; align-items: center; gap: 4px; padding: 0 6px 0 4px; color: #2b2013;
}
.lay-bpe .lay-bpe-rod.guide-lit { border-radius: 26px; }
.lay-bpe .lay-bpe-rodbtn {
  flex: 1 1 auto; min-width: 0; min-height: 44px; display: flex; align-items: center; gap: 8px;
  border: 0; background: none; color: #2b2013; font: inherit; font-size: 15px; text-align: left; padding: 0 4px; cursor: pointer;
}
.lay-bpe .lay-bpe-date { margin: 0.2rem 0 0; font-family: 'Cinzel', Georgia, serif; font-size: 22px; line-height: 1.2; color: var(--ink); }
.lay-bpe .lay-bpe-claim {
  display: flex; align-items: baseline; justify-content: space-between; gap: 0.6rem;
  margin: 0.25rem 0 0.5rem; font-size: 14.5px; font-style: italic; color: var(--ink-dim);
}
.lay-bpe .lay-bpe-energy { display: flex; align-items: center; gap: 0.35rem; margin: 0 0 0.4rem; }
.lay-bpe .lay-bpe-energy.guide-lit { border-radius: 999px; padding: 0.15rem 0.45rem; }
.lay-bpe .lay-bpe-energy-label { font-size: 12px; color: var(--ink-dim); margin-right: 0.2rem; }
.lay-bpe .lay-bpe-energy-btn {
  min-height: 44px; min-width: 68px; padding: 0 0.5rem; border: 1px solid var(--border); border-radius: 6px;
  background: transparent; color: var(--ink-dim); font-family: inherit; font-size: 14px; cursor: pointer;
}
.lay-bpe .lay-bpe-energy-btn.on { border-color: var(--gold); color: var(--ink); background: rgba(122, 92, 14, 0.12); }
.lay-bpe .lay-bpe-acts { display: flex; margin: 0 0 0.3rem; }
.lay-bpe .lay-bpe-allquests {
  min-height: 44px; min-width: 44px; padding: 0 0.9rem; border: 1px solid var(--border); border-radius: 6px;
  background: transparent; color: var(--ink); font-family: inherit; font-size: 14px; cursor: pointer;
}
.lay-bpe .lay-bpe-field { margin-top: 0.5rem; }
.lay-bpe .lay-bpe-field-head {
  display: flex; align-items: baseline; gap: 0.45rem; padding: 0.45rem 0 0.2rem;
  border-bottom: 1px solid rgba(43, 32, 19, 0.35);
}
.lay-bpe .lay-bpe-field-name { font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink); }
.lay-bpe .lay-bpe-field-hours { font-size: 13px; color: var(--ink-dim); }
.lay-bpe .lay-bpe-here { margin-left: auto; font-size: var(--lay-fs-fine); color: #5f460a; } /* X647: the gold token read 4.21:1; X673: #73560d read 4.37:1 at rest on the Lift's paper, so the house parchment gold of X39.1 (tests/x647inks.test.js) */
.lay-bpe .lay-bpe-open { margin: 0.4rem 0; font-size: 13px; font-style: italic; color: var(--ink-dim); }
.lay-bpe .lay-bpe-list { list-style: none; margin: 0; padding: 0; }
.lay-bpe .lay-bpe-row { display: flex; align-items: center; gap: 0.35rem; min-height: 56px; border-bottom: 1px solid rgba(43, 32, 19, 0.18); }
.lay-bpe .lay-bpe-row.guide-lit { border-radius: 10px; }
.lay-bpe .lay-bpe-sign { flex: 0 0 auto; width: 44px; height: 44px; display: grid; place-items: center; padding: 0; border: 0; background: transparent; cursor: pointer; }
.lay-bpe .lay-bpe-ring { width: 22px; height: 22px; border: 2px solid var(--ink); border-radius: 50%; }
.lay-bpe .lay-bpe-sign.is-kept { cursor: default; }
/* X333: a held step ticked on the plan — the ring filled, the words struck, as
   a sealed row wears them on the desk; it has paid nothing, and says so */
.lay-bpe .lay-bpe-held .is-done .lay-bpe-ring { background: var(--ink); }
.lay-bpe .lay-bpe-held .is-done .lay-bpe-title { text-decoration: line-through; opacity: 0.7; }
.lay-bpe .lay-bpe-sign.is-kept .lay-bpe-ring { background: var(--ink); }
.lay-bpe .lay-bpe-noday { margin-top: 0.9rem; }
/* D528 = A: the five hours between the fields, in the desk's own band and pen
   (src/styles.css .dc-band*); the thin ruled bar is the band's, the inks are
   the desk's contrast-measured ones (X647), and the empty-day line has none. */
.lay-bpe .lay-bpe-stone { margin: 0.3rem 0; }
.lay-bpe .dc-hour,
.lay-bpe .dc-stone { color: #403117; }
.lay-bpe .lay-bpe-noday .lay-bpe-field-head { border-bottom-style: dashed; }
/* B231 (D364 = A): the weekday choice on a no-day row, in the paper's own
   idiom (the energy presses'): a 44pt press at the row's end, gold-edged while
   open; the seven stand inline under the row, 44pt each, one ink, none pressed
   for him. The row wraps so the list takes the whole width. */
.lay-bpe .lay-bpe-noday .lay-bpe-row { flex-wrap: wrap; }
.lay-bpe .lay-bpe-nameday { display: contents; }
.lay-bpe .lay-bpe-nameday-press {
  flex: 0 0 auto; min-height: 44px; min-width: 44px; padding: 0 12px;
  border: 1px solid rgba(43, 32, 19, 0.35); border-radius: 6px; background: transparent;
  color: var(--ink); font-family: inherit; font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; cursor: pointer;
}
.lay-bpe .lay-bpe-nameday.is-open .lay-bpe-nameday-press { border-color: var(--gold); background: rgba(122, 92, 14, 0.12); }
.lay-bpe .lay-bpe-nameday-caret { margin-left: 6px; font-size: 11px; }
.lay-bpe .lay-bpe-nameday-days { flex-basis: 100%; display: flex; flex-direction: column; padding: 0 0 6px; }
.lay-bpe .lay-bpe-nameday-head { padding: 6px 0 2px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-dim); }
.lay-bpe .lay-bpe-nameday-day {
  min-height: 44px; display: flex; align-items: center; gap: 8px; padding: 0 4px;
  border: 0; border-top: 1px solid rgba(43, 32, 19, 0.18); background: transparent;
  color: var(--ink); font: inherit; font-size: 16px; text-align: left; cursor: pointer;
}
.lay-bpe .lay-bpe-nameday-day:hover { background: rgba(122, 92, 14, 0.12); }
.lay-bpe .lay-bpe-nameday-today { font-size: 12px; font-style: italic; color: var(--ink-dim); }
.lay-bpe .lay-bpe-main { flex: 1 1 auto; min-width: 0; min-height: 44px; padding: 0.35rem 0.2rem; border: 0; background: none; color: var(--ink); text-align: left; font: inherit; cursor: pointer; }
/* A HELD FINGER OPENS THE STEP'S MENU (src/rowHold.js): iOS must not spend the
   hold on selecting the title or on its own callout over the row. */
.lay-bpe .lay-bpe-main[data-holdable] { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
.lay-bpe .lay-bpe-title { display: block; font-size: 16px; line-height: 1.25; overflow-wrap: anywhere; }
.lay-bpe .lay-bpe-meta { display: block; margin-top: 0.15rem; font-size: 13px; color: var(--ink-dim); }
.lay-bpe .lay-bpe-bonus { display: block; margin-top: 0.1rem; font-size: 13px; font-weight: 700; color: #7a4b00; }
.lay-bpe .lay-bpe-steps { display: block; margin-top: 0.15rem; font-size: 13px; color: var(--ink-dim); font-variant-numeric: tabular-nums; }
/* D497 = B: the Gatehouse's bell before the title, a 44px press whose drawn
   bell sits on the title's first line (lifted 3px to meet it). Its box no
   longer reaches sideways: it carried -6px into the ring's 44 and -12px under
   the title's first letters, and measured on the seeded stranger at 375 and
   393 that was 0.4px of the ring's press and 6.4 x 38.3px of the title's, each
   reaching the bell instead (lane B, 6 Dec 2026; the mobile book §12, never
   let regions overlap; pinned by tests/campdayline.test.js). The
   answer opens under the row, across the title's column, in the paper's ink, on
   an opaque card (no see-through layers on the phone). */
.lay-bpe .lay-bpe-row.is-asked { flex-wrap: wrap; }
/* X588: on a wrapping row the title press grew from its content width, so a
   long title took a line of its own below the ring and the bell (measured at
   375 and 393). Growing from nothing, it takes what they leave and wraps its
   words inside; the answer keeps its own basis and still opens beneath.
   Pinned by tests/bellrowtitle.test.js. */
.lay-bpe .lay-bpe-row.is-asked .lay-bpe-main { flex-basis: 0; }
.lay-bpe .lay-bpe-bell {
  position: relative; z-index: 1; flex: 0 0 auto; align-self: flex-start; width: 44px; height: 44px; margin: -3px 0 0 0;
  display: grid; place-items: center; padding: 0; border: 0; border-radius: 6px; background: transparent;
  color: var(--ink); font-size: 15px; cursor: pointer;
}
.lay-bpe .lay-bpe-bell[aria-expanded="true"] { color: var(--gold); }
.lay-bpe .lay-bpe-ask {
  flex: 0 0 calc(100% - 88px); box-sizing: border-box; margin: 0 44px 0.5rem 44px; padding: 0.6rem 0.7rem;
  border: 1px solid rgba(43, 32, 19, 0.35); border-radius: 8px; background: #fbf5e4;
}
.lay-bpe .lay-bpe-ask p { margin: 0 0 0.5rem; font-size: 14px; line-height: 1.35; color: var(--ink); }
.lay-bpe .lay-bpe-ask p:last-child { margin-bottom: 0; color: var(--ink-dim); font-style: italic; }
.lay-bpe .lay-bpe-ask button {
  min-height: 44px; padding: 0 0.9rem; border: 1px solid var(--border); border-radius: 6px;
  background: rgba(122, 92, 14, 0.12); color: var(--ink); font-family: inherit; font-size: 14px; cursor: pointer;
}
.lay-bpe .lay-bpe-accent { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 0.35rem; vertical-align: middle; }
.lay-bpe .lay-bpe-more { flex: 0 0 auto; width: 44px; height: 44px; border: 0; background: none; color: var(--ink-dim); font-size: 20px; cursor: pointer; }
.lay-bpe .lay-bpe-placeholder { margin: 0.6rem 0; font-size: var(--lay-fs-fine); font-style: italic; color: var(--ink-dim); }
`;export{Da as default};
