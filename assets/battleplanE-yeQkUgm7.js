import{a as d,j as e}from"./styles-BzWZimto.js";import{iI as re,iJ as We,iK as ie,iL as xe,ez as oe,iM as X,iN as S,iO as M,iP as Me,iQ as Fe,iR as qe,h5 as Ce,hh as Ue,ey as He,iS as Ge,hi as Xe,iT as Ye,iU as Ke,hj as Ve,iV as Je,hk as Ze,hl as Qe,ca as U,r as j,iW as ea,iX as de,iY as aa,hm as sa,h6 as ta,c9 as ge,aG as la,iZ as na,i_ as ra,cy as pe,i$ as ia,j0 as oa,j1 as ce,g3 as da,hr as be,hn as he,j2 as D,j3 as F,j4 as pa,ho as q,hp as ca,j5 as H,hq as ba,j6 as ha,i as Y,ht as ya,cb as ye,hu as ma,ce as ua,cf as xa,cg as ga,j7 as fa,j8 as ka,hv as wa}from"./index-DG_MR3vf.js";import{g as ja,W as Na,b as va}from"./WiltBell-CLudyRdv.js";import{h as Ea,r as La}from"./rowHold-6GdQhfzc.js";import{u as $a,R as Sa,L as me}from"./family-D9Oxpk7c.js";function Da({title:m=null,today:o=""}={}){return m?`Next: ${m} — unroll the day`:`The day ${o} · unroll to plan`}function Aa({clearance:m=0,large:o=!1}={}){const i=`${m+We}px`;return o?{className:" is-two-lines",style:{bottom:i,minHeight:`${re}px`}}:{className:"",style:{bottom:i,height:`${re}px`}}}function Ta({anchors:m,hours:o,onSetAnchors:i=null,alarms:u=null,alarmKinds:x=xe,onSetStoneAlarm:c=null}){const[t,g]=d.useState(null),[v,E]=d.useState(null),[z,f]=d.useState(()=>{var s,l;return((l=(s=ie)==null?void 0:s.last())==null?void 0:l.leave)??null});d.useEffect(()=>{var s;return(s=ie)==null?void 0:s.listen(l=>f(l.leave))},[]),d.useEffect(()=>{if(!t)return;const s=l=>{var y,r,p,k;((k=(p=(r=(y=l.target)==null?void 0:y.closest)==null?void 0:r.call(y,".dc-band-pen"))==null?void 0:p.dataset)==null?void 0:k.stone)!==t.stone&&g(null)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[t]);const h=d.useRef(null);d.useEffect(()=>{var s;t!=null&&t.editing||!h.current||((s=document.querySelector(`.dc-band-pen[data-stone="${h.current}"] .dc-band-choose`))==null||s.focus(),h.current=null)},[t]);const b=s=>{h.current=s,g(null)},n=s=>{E(null),g(l=>(l==null?void 0:l.stone)===s&&!l.editing?null:{stone:s,editing:!1,draft:"",error:null})},L=s=>{E(null),g({stone:s,editing:!0,draft:qe(m,s),error:null})},A=s=>{if(s.preventDefault(),!(t!=null&&t.editing))return;const l=Fe(m,t.stone,t.draft);if(!l.ok){g({...t,error:l.error});return}l.changed&&(i==null||i(l.write)),b(t.stone),E({stone:t.stone,line:l.said})},N=s=>{s.key==="Escape"&&(s.stopPropagation(),b((t==null?void 0:t.stone)??null))},T=s=>{if(!(t!=null&&t.editing))return;const l=c(t.stone,s);g({...t,alarmSaid:l!=null&&l.ok?{kind:s}:l!=null&&l.error?{error:l.error}:null})};return s=>i?e.jsxs("div",{className:"dc-band-wrap lay-bpe-stone",children:[e.jsxs("div",{className:`dc-band dc-band-pen${(t==null?void 0:t.stone)===s?" is-chosen":""}${(t==null?void 0:t.stone)===s&&t.editing?" is-editing":""}`,"data-stone":s,onKeyDown:N,children:[(t==null?void 0:t.stone)===s&&t.editing?e.jsxs("form",{className:"dc-pen-editor",onSubmit:A,noValidate:!0,children:[e.jsxs("label",{className:"dc-pen-field",children:[e.jsx("span",{className:"dc-stone",children:X[s]}),e.jsx("input",{className:"dc-pen-time",type:"time",value:t.draft,"aria-label":S.field(s),autoFocus:!0,onChange:l=>g({...t,draft:l.target.value,error:null})})]}),e.jsxs("span",{className:"dc-pen-acts",children:[e.jsx("button",{type:"submit",className:"dc-pen-keep",title:S.keepTitle(s),children:S.keep}),e.jsx("button",{type:"button",className:"dc-pen-leave",onClick:()=>b(s),title:S.leaveTitle,children:S.leave})]}),t.error&&e.jsx("p",{className:"dc-pen-refused",role:"alert",children:t.error})]}):e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",className:"dc-band-choose","aria-expanded":(t==null?void 0:t.stone)===s,onClick:()=>n(s),title:S.chooseTitle(s),children:[e.jsx("span",{className:"dc-hour",children:oe(o[s])}),e.jsx("span",{className:"dc-stone",children:X[s]})]}),e.jsx("button",{type:"button",className:"dc-pen",onClick:()=>L(s),title:S.pen(s),"aria-label":S.pen(s),children:e.jsx("span",{"aria-hidden":"true",children:"✎"})})]}),(t==null?void 0:t.stone)===s&&t.editing&&u&&c&&e.jsxs("div",{className:"dc-pen-alarm",role:"group","aria-label":M.group(s),children:[e.jsx("span",{className:"dc-pen-alarm-label","aria-hidden":"true",children:M.label}),e.jsx("span",{className:"dc-pen-alarm-kinds",children:x.map(l=>e.jsx("button",{type:"button",className:"dc-pen-alarm-kind","aria-pressed":u[s]===l,onClick:()=>T(l),title:M.title[l](s),children:M.kind[l]},l))}),(()=>{const l=Me({said:t.alarmSaid,kind:u[s],hm:o[s],leave:z});return l?e.jsx("p",{className:"dc-pen-alarm-said",role:"status",children:l}):null})()]})]}),(v==null?void 0:v.stone)===s&&e.jsx("p",{className:"dc-pen-said",role:"status",children:v.line})]},s):e.jsxs("div",{className:"dc-band lay-bpe-stone",children:[e.jsx("span",{className:"dc-hour",children:oe(o[s])}),e.jsx("span",{className:"dc-stone",children:X[s]})]},s)}const C=Object.freeze({door:"In hand",title:"Every open step in the realm, by quest, priority, week or month",sheet:"In hand"}),Ia=new Map,fe={light:"Light",medium:"Medium",deep:"Deep"};function Wa({sheetYields:m=!1,guide:o=null,orders:i=[],energy:u="high",onSetEnergy:x,isCampDay:c=!1,onToggleCampDay:t,sleepNight:g=null,sleepAnswered:v=null,onSleepAnswer:E=null,campDays:z=[],today:f,onSelectQuest:h,onCompleteTask:b,onReoptimize:n,onOpenBookshelf:L=null,dodges:A=Ia,anchors:N,onVerdictMenu:T,onHoldMenu:P=null,onOpenRite:s=null,onClose:l,rolled:y=!0,onRoll:r,stepsMark:p=null,noDay:k=[],onNameRiteDay:K=null,onOpenGatehouse:O=null,held:V=[],onTickHeld:J=null,epics:I=null,statuses:Z=null,onOpenRoadInShelf:ke=null,onSetAnchors:we=null,stoneAlarms:je=null,alarmKinds:Ne=xe,onSetStoneAlarm:ve=null}){const Ee=$a(),[,Q]=d.useState(0),[ee,ae]=d.useState(!1),[Le,$e]=d.useState(!1),[Se,G]=Ce();d.useEffect(()=>{y&&G(null)},[y,G]),d.useEffect(()=>{const a=setInterval(()=>Q($=>$+1),6e4);return()=>clearInterval(a)},[]),Ue(()=>Q(a=>a+1));const{hours:B,placeholder:De}=d.useMemo(()=>He({anchors:N}),[N]),Ae=Ge(),Te=d.useMemo(()=>Xe(B),[B]),Ie=Ta({anchors:N,hours:B,onSetAnchors:we,alarms:je,alarmKinds:Ne,onSetStoneAlarm:ve}),_e=Ye({lit:!!o,graduated:!!I&&Ke(I,Z)}),W=a=>_e?Ie(a):null,se=d.useMemo(()=>Ve(i,a=>a.task.effort,a=>a.task.title,a=>a.urgent===!0),[i]),_=d.useMemo(()=>Je([...i,...k]),[i,k]),te=new Date,le=Ze(te.getHours()*60+te.getMinutes(),B),ze=Qe(i),Pe=i.length===0,ne=(o==null?void 0:o.target)==="task"?i.find(a=>a.task.id===o.taskId):null,w=ne??i[0]??null,Oe=!!ne||(o==null?void 0:o.target)==="energy";if(y||m){const a=Aa({clearance:Ee,large:Ae});return e.jsxs("div",{className:"lay-bpe",children:[e.jsx("style",{children:ue}),e.jsxs("div",{className:`lay-bpe-rod${a.className}${Oe?" guide-lit":""}`,style:a.style,children:[w&&U(w.task,j())!=="none"&&e.jsx(Sa,{onPress:()=>{U(w.task,j())!=="none"&&(b==null||b(w.quest.id,w.task.id))},label:`Sign off ${w.task.title}`}),e.jsxs("button",{type:"button",className:"lay-bpe-rodbtn",onClick:()=>r==null?void 0:r(!1),"aria-label":Da(w?{title:w.task.title}:{today:f}),children:[e.jsx("span",{className:"lay-rod-text",children:w?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-rod-kicker",children:"Next"}),w.task.title]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-rod-kicker",children:"The day"}),f," · unroll to plan"]})}),e.jsx("span",{className:"lay-rod-chev","aria-hidden":"true",children:"⌃"})]})]})]})}const Re=()=>r==null?void 0:r(!0),Be={...ea,onPress:()=>{var a;return G(((a=n==null?void 0:n())==null?void 0:a.line)??null)}};return e.jsxs("div",{className:"lay-bpe",children:[e.jsx("style",{children:ue}),e.jsxs(me,{name:"The day",badge:de.battleplan,rods:!0,onSetDown:Re,escapes:!ee,lead:Be,said:Se,ariaLabel:"The day, unrolled",children:[e.jsxs("div",{className:"lay-bpe-top",children:[e.jsx(aa,{text:f,className:"lay-bpe-date",size:52}),e.jsxs("p",{className:"lay-bpe-claim",children:[e.jsx("span",{children:"A winnable day, nothing more."}),e.jsxs("span",{title:sa,children:["~",ta(ze)," planned"]})]})]}),e.jsxs("div",{className:`lay-bpe-energy${pe(o,"energy")?` ${ge}`:""}`,role:"group","aria-label":"Today's energy",children:[e.jsx("span",{className:"lay-bpe-energy-label",children:"Today's energy"}),e.jsx("button",{type:"button",className:`lay-bpe-energy-btn energy-cell energy-camp${c?" on lit":""}`,"aria-pressed":!!c,"aria-label":c?"Camp Day — resting today":"Camp Day — rest today",title:la.campDay,onClick:()=>{c||t==null||t()},children:e.jsx(na,{})}),["low","medium","high"].map((a,$)=>e.jsx("button",{type:"button",className:`lay-bpe-energy-btn energy-cell${!c&&u===a?" on lit":""}`,"aria-pressed":!c&&u===a,"aria-label":`${a[0].toUpperCase()}${a.slice(1)} energy`,onClick:()=>x==null?void 0:x(a),title:`${a[0].toUpperCase()}${a.slice(1)} energy — the day's five are chosen against it`,children:e.jsx(ra,{n:$+1})},a))]}),c&&e.jsx("p",{className:"lay-bpe-open lay-bpe-camp",children:ia}),e.jsx(oa,{night:g,level:c?"camp":u,today:j(),answered:v,onAnswer:E,onSetEnergy:x,className:"sleep-phone"}),(L||I)&&e.jsxs("div",{className:"lay-bpe-acts",children:[L&&e.jsx("button",{type:"button",className:"lay-bpe-allquests",onClick:L,title:ce.title,children:ce.word}),I&&e.jsx("button",{type:"button",className:"lay-bpe-register-door",onClick:()=>ae(!0),title:C.title,children:C.door})]}),Pe?e.jsx(da,{children:be.empty}):e.jsxs(e.Fragment,{children:[W("wake"),W("breakfast"),Te.map((a,$)=>e.jsxs(d.Fragment,{children:[e.jsxs("section",{className:`lay-bpe-field${le===a.id?" is-now":""}`,children:[e.jsxs("header",{className:"lay-bpe-field-head",children:[e.jsx("span",{className:"lay-bpe-field-name",children:a.label}),e.jsxs("span",{className:"lay-bpe-field-hours",children:[he(a.from)," – ",he(a.to)]}),le===a.id&&e.jsx("span",{className:"lay-bpe-here",children:"you are here"})]}),se[a.id].length===0?e.jsx("p",{className:"lay-bpe-open",children:"Open ground."}):e.jsx("ul",{className:"lay-bpe-list",children:se[a.id].map(R=>e.jsx(_a,{entry:R,lit:pe(o,"task",R.task.id),dodges:A,onSelectQuest:h,onCompleteTask:b,onVerdictMenu:T,onHoldMenu:P,onOpenRite:s,twin:_.get(R.task.id)??null,campDays:z,onOpenGatehouse:O,stepsLine:p&&p.taskId===R.task.id?p.line:null},R.task.id))})]}),$<2&&W($===0?"lunch":"supper")]},a.id)),W("bed")]}),V.length>0&&e.jsxs("section",{className:"lay-bpe-field lay-bpe-noday lay-bpe-held","aria-label":D.head,children:[e.jsx("header",{className:"lay-bpe-field-head",children:e.jsx("span",{className:"lay-bpe-field-name",children:D.head})}),e.jsx("ul",{className:"lay-bpe-list",children:V.map(a=>e.jsxs("li",{className:`lay-bpe-row${F(a)?" is-done":""}`,children:[J&&e.jsx("button",{type:"button",className:"lay-bpe-sign","aria-pressed":F(a),title:F(a)?D.untick:D.tick,"aria-label":F(a)?`${a.step.title}: ${D.untick}`:`${a.step.title}: ${D.tick}`,onClick:()=>J(a.id),children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}),e.jsxs("button",{type:"button",className:"lay-bpe-main",onClick:()=>O==null?void 0:O(),disabled:!O,title:D.press,children:[e.jsx("span",{className:"lay-bpe-title",children:a.step.title}),e.jsx("span",{className:"lay-bpe-meta",children:pa(a)})]})]},a.id))}),e.jsx("p",{className:"lay-bpe-open",children:D.why})]}),k.length>0&&e.jsxs("section",{className:"lay-bpe-field lay-bpe-noday","aria-label":q.head,children:[e.jsx("header",{className:"lay-bpe-field-head",children:e.jsx("span",{className:"lay-bpe-field-name",children:q.head})}),e.jsx("ul",{className:"lay-bpe-list",children:k.map(a=>e.jsxs("li",{className:"lay-bpe-row",children:[e.jsxs("button",{type:"button",className:"lay-bpe-main",onClick:()=>s?s(a.task.id):h==null?void 0:h(a.quest.id),title:s?q.press:`Open ${a.quest.title}`,children:[e.jsx("span",{className:"lay-bpe-title",children:a.task.title}),e.jsxs("span",{className:`lay-bpe-meta${_.has(a.task.id)?" has-twin":""}`,title:_.has(a.task.id)?H.hover(_.get(a.task.id)):void 0,children:[e.jsx("i",{className:"lay-bpe-accent",style:{background:a.epic.accent},"aria-hidden":"true"}),fe[a.task.effort]??"Medium"," · ",ca(a.task,j()),_.has(a.task.id)&&e.jsx("span",{className:"twin-quest",children:` · ${H.line(_.get(a.task.id))}`})]})]}),K&&e.jsx(ba,{dress:"lay-bpe",short:!0,onName:$=>K(a.quest.id,a.task.id,$)})]},a.task.id))}),e.jsx("p",{className:"lay-bpe-open",children:q.why})]}),De&&e.jsx("p",{className:"lay-bpe-placeholder",children:be.placeholder})]}),ee&&I&&e.jsx(me,{name:C.sheet,badge:de.battleplan,kind:"dark",onSetDown:()=>ae(!1),escapes:!Le,className:"lay-bpe-register",ariaLabel:C.title,children:e.jsx(ha,{epics:I,statuses:Z,orders:i,today:j(),onSelectQuest:h,onOpenRoadInShelf:ke,onCompleteTask:b,onAheadOpen:$e})})]})}function _a({entry:m,dodges:o,onSelectQuest:i,onCompleteTask:u,onVerdictMenu:x,onHoldMenu:c=null,onOpenRite:t=null,onOpenGatehouse:g=null,lit:v=!1,stepsLine:E=null,campDays:z=[],twin:f=null}){const{epic:h,quest:b,task:n}=m,L=Y(n)?ya(n,{today:j(),campDays:z}):null,A=o.get(n.id)??0,N=ja({task:n,dodged:A}),[T,P]=d.useState(!1),s=!!t&&Y(n),l=d.useRef(null);l.current=c?p=>c(Ea(p),b.id,n.id):null;const y=d.useRef(null);y.current||(y.current=La(p=>{var k;return(k=l.current)==null?void 0:k.call(l,p)}));const r=c?y.current:null;return e.jsxs("li",{className:`lay-bpe-row${N?" is-asked":""}${v?` ${ge}`:""}`,children:[U(n,j())==="none"?e.jsx("span",{className:"lay-bpe-sign is-kept",role:"img","aria-label":ye(n,j()),title:ye(n,j()),children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}):e.jsx("button",{type:"button",className:"lay-bpe-sign",title:"Sign it off","aria-label":`Sign off ${n.title}`,onClick:()=>{U(n,j())!=="none"&&(u==null||u(b.id,n.id))},children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}),N&&e.jsx(Na,{title:n.title,open:T,onToggle:()=>P(p=>!p),className:"lay-bpe-bell"}),e.jsxs("button",{type:"button",className:"lay-bpe-main","data-holdable":r?"":void 0,onClick:()=>{r!=null&&r.takeClick()||(s?t(n.id):i==null||i(b.id))},onPointerDown:r==null?void 0:r.onPointerDown,onPointerMove:r==null?void 0:r.onPointerMove,onPointerUp:r==null?void 0:r.onPointerUp,onPointerCancel:r==null?void 0:r.onPointerCancel,onTouchEnd:r==null?void 0:r.onTouchEnd,onContextMenu:x?p=>x(p,b.id,n.id):c?p=>c(p,b.id,n.id):void 0,title:s?wa(n.id):`Open ${b.title}`,children:[e.jsx("span",{className:"lay-bpe-title",children:n.title}),e.jsxs("span",{className:`lay-bpe-meta${f?" has-twin":""}`,title:f?H.hover(f):void 0,children:[e.jsx("i",{className:"lay-bpe-accent",style:{background:h.accent},"aria-hidden":"true"}),fe[n.effort]??"Medium",Y(n)?` · ${ma(n)}`:n.due?` · ${n.hardDue?"⚑ ":""}due ${ua(n.due)}`:"",e.jsx(xa,{task:n}),e.jsx(ga,{task:n}),f&&e.jsx("span",{className:"twin-quest",children:` · ${H.line(f)}`})]}),L&&e.jsx("span",{className:"lay-bpe-bonus",children:L}),fa(n)&&e.jsx("span",{className:"lay-bpe-realm-mark",children:ka}),E&&e.jsx("span",{className:"lay-bpe-steps",children:E})]}),x&&e.jsx("button",{type:"button",className:"lay-bpe-more",onClick:p=>x(p,b.id,n.id),title:"Give this step a verdict — not today, out of my hands, needs more context…","aria-label":`Verdicts for ${n.title}`,children:"⋯"}),N&&T&&e.jsx(va,{taskId:n.id,dodged:A,onOpenGatehouse:g,onDone:()=>P(!1),className:"lay-bpe-ask"})]})}const ue=`
/* THE REGISTER LAID OUT FOR A THUMB (phone-held-register = B): the desk's own
   register, on the Lift's dark kind because its inks are drawn for the desk's
   dark bookcase (on paper its fact line and spines read light on light). Every
   press at 44px; the small words at the phone's own floor tokens, as X672
   raised them under a coarse pointer; the register's own "In hand" stands
   down, the sheet's name says it. */
.lay-bpe-register .sr-head > .study-col-label { display: none; }
.lay-bpe-register .sr-orders button { min-height: 44px; }
.lay-bpe-register .sr-chapter-head { min-height: 44px; }
/* a book with one line of words stood 36px tall on the sheet (measured 22 Dec 2026 at 393 and 375 wide); a book is a press */
.lay-bpe-register .sr-spine { min-height: 44px; }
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
/* the painted doors' hairline of glowing gold, on the one button beside them (his word, 22 Dec 2026; GILT_BANDS, src/doorTrace.js) */
.lay-bpe .lay-bpe-rod:not(.guide-lit) { box-shadow: 0 0 0 1px rgba(244, 201, 93, 0.75), 0 0 9px 1px rgba(244, 201, 93, 0.3), 0 6px 22px rgba(0, 0, 0, 0.55), inset 0 -3px 6px rgba(0, 0, 0, 0.25); }
/* d-25 = B: at large text the NEXT line takes two lines (a longer title is still cut after the second) and the
   rod grows from its 52px floor to hold them (\`rodBox\`, src/battlePlanRod.js) */
/* two lines reach nearer the rod's dark foot, where #2b2013 read 4.25:1 on #9b8053: the two-line rod's gradient
   ends one shade lighter, so the whole band its words can cover clears 4.5:1 (tests/rodtwolines.test.js) */
.lay-bpe .lay-bpe-rod.is-two-lines { padding-top: 4px; padding-bottom: 4px; background: linear-gradient(#d9c39a, #b89b6a 55%, #a08457); }
.lay-bpe .lay-bpe-rod.is-two-lines .lay-rod-text { white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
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
/* TWO ROWS WITH ONE TITLE (N11-24 = B, src/twinSteps.js): a twin's small line holds to ONE line and cuts the
   name, drawn last, with an ellipsis, so the row is never taller than it was (his condition) */
.lay-bpe .lay-bpe-meta.has-twin { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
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
`;export{Wa as default};
