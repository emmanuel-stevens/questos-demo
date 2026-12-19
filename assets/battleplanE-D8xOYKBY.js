import{a as d,j as e}from"./styles-e--O-Odg.js";import{iD as ie,iE as Be,iF as re,iG as xe,ex as oe,iH as X,iI as S,iJ as M,iK as Me,iL as Fe,iM as qe,h0 as Ce,hc as He,ew as Ue,iN as Ge,hd as Xe,iO as Ye,iP as Ke,he as Ve,iQ as Je,hf as Ze,hg as Qe,c8 as H,r as j,iR as ea,iS as de,iT as aa,hh as sa,h1 as ta,c7 as ge,aG as la,iU as na,iV as ia,cw as pe,iW as ra,iX as oa,iY as ce,g1 as da,hm as be,hi as he,iZ as D,i_ as F,i$ as pa,hj as q,hk as ca,j0 as U,hl as ba,j1 as ha,i as Y,ho as ya,c9 as ye,hp as ma,cc as ua,cd as xa,ce as ga,j2 as fa,j3 as ka,hq as wa}from"./index-Brzo-frb.js";import{g as ja,W as Na,b as va}from"./WiltBell-CIdyf2vU.js";import{h as Ea,r as $a}from"./rowHold-CzyjZvaJ.js";import{u as La,R as Sa,L as me}from"./family-BjOeBDnE.js";function Da({title:m=null,today:o=""}={}){return m?`Next: ${m} — unroll the day`:`The day ${o} · unroll to plan`}function Aa({clearance:m=0,large:o=!1}={}){const r=`${m+Be}px`;return o?{className:" is-two-lines",style:{bottom:r,minHeight:`${ie}px`}}:{className:"",style:{bottom:r,height:`${ie}px`}}}function Ia({anchors:m,hours:o,onSetAnchors:r=null,alarms:u=null,alarmKinds:x=xe,onSetStoneAlarm:c=null}){const[t,g]=d.useState(null),[v,E]=d.useState(null),[z,f]=d.useState(()=>{var s,l;return((l=(s=re)==null?void 0:s.last())==null?void 0:l.leave)??null});d.useEffect(()=>{var s;return(s=re)==null?void 0:s.listen(l=>f(l.leave))},[]),d.useEffect(()=>{if(!t)return;const s=l=>{var y,i,p,k;((k=(p=(i=(y=l.target)==null?void 0:y.closest)==null?void 0:i.call(y,".dc-band-pen"))==null?void 0:p.dataset)==null?void 0:k.stone)!==t.stone&&g(null)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[t]);const h=d.useRef(null);d.useEffect(()=>{var s;t!=null&&t.editing||!h.current||((s=document.querySelector(`.dc-band-pen[data-stone="${h.current}"] .dc-band-choose`))==null||s.focus(),h.current=null)},[t]);const b=s=>{h.current=s,g(null)},n=s=>{E(null),g(l=>(l==null?void 0:l.stone)===s&&!l.editing?null:{stone:s,editing:!1,draft:"",error:null})},$=s=>{E(null),g({stone:s,editing:!0,draft:qe(m,s),error:null})},A=s=>{if(s.preventDefault(),!(t!=null&&t.editing))return;const l=Fe(m,t.stone,t.draft);if(!l.ok){g({...t,error:l.error});return}l.changed&&(r==null||r(l.write)),b(t.stone),E({stone:t.stone,line:l.said})},N=s=>{s.key==="Escape"&&(s.stopPropagation(),b((t==null?void 0:t.stone)??null))},I=s=>{if(!(t!=null&&t.editing))return;const l=c(t.stone,s);g({...t,alarmSaid:l!=null&&l.ok?{kind:s}:l!=null&&l.error?{error:l.error}:null})};return s=>r?e.jsxs("div",{className:"dc-band-wrap lay-bpe-stone",children:[e.jsxs("div",{className:`dc-band dc-band-pen${(t==null?void 0:t.stone)===s?" is-chosen":""}${(t==null?void 0:t.stone)===s&&t.editing?" is-editing":""}`,"data-stone":s,onKeyDown:N,children:[(t==null?void 0:t.stone)===s&&t.editing?e.jsxs("form",{className:"dc-pen-editor",onSubmit:A,noValidate:!0,children:[e.jsxs("label",{className:"dc-pen-field",children:[e.jsx("span",{className:"dc-stone",children:X[s]}),e.jsx("input",{className:"dc-pen-time",type:"time",value:t.draft,"aria-label":S.field(s),autoFocus:!0,onChange:l=>g({...t,draft:l.target.value,error:null})})]}),e.jsxs("span",{className:"dc-pen-acts",children:[e.jsx("button",{type:"submit",className:"dc-pen-keep",title:S.keepTitle(s),children:S.keep}),e.jsx("button",{type:"button",className:"dc-pen-leave",onClick:()=>b(s),title:S.leaveTitle,children:S.leave})]}),t.error&&e.jsx("p",{className:"dc-pen-refused",role:"alert",children:t.error})]}):e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",className:"dc-band-choose","aria-expanded":(t==null?void 0:t.stone)===s,onClick:()=>n(s),title:S.chooseTitle(s),children:[e.jsx("span",{className:"dc-hour",children:oe(o[s])}),e.jsx("span",{className:"dc-stone",children:X[s]})]}),e.jsx("button",{type:"button",className:"dc-pen",onClick:()=>$(s),title:S.pen(s),"aria-label":S.pen(s),children:e.jsx("span",{"aria-hidden":"true",children:"✎"})})]}),(t==null?void 0:t.stone)===s&&t.editing&&u&&c&&e.jsxs("div",{className:"dc-pen-alarm",role:"group","aria-label":M.group(s),children:[e.jsx("span",{className:"dc-pen-alarm-label","aria-hidden":"true",children:M.label}),e.jsx("span",{className:"dc-pen-alarm-kinds",children:x.map(l=>e.jsx("button",{type:"button",className:"dc-pen-alarm-kind","aria-pressed":u[s]===l,onClick:()=>I(l),title:M.title[l](s),children:M.kind[l]},l))}),(()=>{const l=Me({said:t.alarmSaid,kind:u[s],hm:o[s],leave:z});return l?e.jsx("p",{className:"dc-pen-alarm-said",role:"status",children:l}):null})()]})]}),(v==null?void 0:v.stone)===s&&e.jsx("p",{className:"dc-pen-said",role:"status",children:v.line})]},s):e.jsxs("div",{className:"dc-band lay-bpe-stone",children:[e.jsx("span",{className:"dc-hour",children:oe(o[s])}),e.jsx("span",{className:"dc-stone",children:X[s]})]},s)}const C=Object.freeze({door:"In hand",title:"Every open step in the realm, by quest, priority, week or month",sheet:"In hand"}),Ta=new Map,fe={light:"Light",medium:"Medium",deep:"Deep"};function Ba({sheetYields:m=!1,guide:o=null,orders:r=[],energy:u="high",onSetEnergy:x,isCampDay:c=!1,onToggleCampDay:t,sleepNight:g=null,sleepAnswered:v=null,onSleepAnswer:E=null,campDays:z=[],today:f,onSelectQuest:h,onCompleteTask:b,onReoptimize:n,onOpenBookshelf:$=null,dodges:A=Ta,anchors:N,onVerdictMenu:I,onHoldMenu:P=null,onOpenRite:s=null,onClose:l,rolled:y=!0,onRoll:i,stepsMark:p=null,noDay:k=[],onNameRiteDay:K=null,onOpenGatehouse:O=null,held:V=[],onTickHeld:J=null,epics:T=null,statuses:Z=null,onOpenRoadInShelf:ke=null,onSetAnchors:we=null,stoneAlarms:je=null,alarmKinds:Ne=xe,onSetStoneAlarm:ve=null}){const Ee=La(),[,Q]=d.useState(0),[ee,ae]=d.useState(!1),[$e,Le]=d.useState(!1),[Se,G]=Ce();d.useEffect(()=>{y&&G(null)},[y,G]),d.useEffect(()=>{const a=setInterval(()=>Q(L=>L+1),6e4);return()=>clearInterval(a)},[]),He(()=>Q(a=>a+1));const{hours:W,placeholder:De}=d.useMemo(()=>Ue({anchors:N}),[N]),Ae=Ge(),Ie=d.useMemo(()=>Xe(W),[W]),Te=Ia({anchors:N,hours:W,onSetAnchors:we,alarms:je,alarmKinds:Ne,onSetStoneAlarm:ve}),_e=Ye({lit:!!o,graduated:!!T&&Ke(T,Z)}),B=a=>_e?Te(a):null,se=d.useMemo(()=>Ve(r,a=>a.task.effort,a=>a.task.title,a=>a.urgent===!0),[r]),_=d.useMemo(()=>Je([...r,...k]),[r,k]),te=new Date,le=Ze(te.getHours()*60+te.getMinutes(),W),ze=Qe(r),Pe=r.length===0,ne=(o==null?void 0:o.target)==="task"?r.find(a=>a.task.id===o.taskId):null,w=ne??r[0]??null,Oe=!!ne||(o==null?void 0:o.target)==="energy";if(y||m){const a=Aa({clearance:Ee,large:Ae});return e.jsxs("div",{className:"lay-bpe",children:[e.jsx("style",{children:ue}),e.jsxs("div",{className:`lay-bpe-rod${a.className}${Oe?" guide-lit":""}`,style:a.style,children:[w&&H(w.task,j())!=="none"&&e.jsx(Sa,{onPress:()=>{H(w.task,j())!=="none"&&(b==null||b(w.quest.id,w.task.id))},label:`Sign off ${w.task.title}`}),e.jsxs("button",{type:"button",className:"lay-bpe-rodbtn",onClick:()=>i==null?void 0:i(!1),"aria-label":Da(w?{title:w.task.title}:{today:f}),children:[e.jsx("span",{className:"lay-rod-text",children:w?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-rod-kicker",children:"Next"}),w.task.title]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-rod-kicker",children:"The day"}),f," · unroll to plan"]})}),e.jsx("span",{className:"lay-rod-chev","aria-hidden":"true",children:"⌃"})]})]})]})}const Re=()=>i==null?void 0:i(!0),We={...ea,onPress:()=>{var a;return G(((a=n==null?void 0:n())==null?void 0:a.line)??null)}};return e.jsxs("div",{className:"lay-bpe",children:[e.jsx("style",{children:ue}),e.jsxs(me,{name:"The day",badge:de.battleplan,rods:!0,onSetDown:Re,escapes:!ee,lead:We,said:Se,ariaLabel:"The day, unrolled",children:[e.jsxs("div",{className:"lay-bpe-top",children:[e.jsx(aa,{text:f,className:"lay-bpe-date",size:52}),e.jsxs("p",{className:"lay-bpe-claim",children:[e.jsx("span",{children:"A winnable day, nothing more."}),e.jsxs("span",{title:sa,children:["~",ta(ze)," planned"]})]})]}),e.jsxs("div",{className:`lay-bpe-energy${pe(o,"energy")?` ${ge}`:""}`,role:"group","aria-label":"Today's energy",children:[e.jsx("span",{className:"lay-bpe-energy-label",children:"Today's energy"}),e.jsx("button",{type:"button",className:`lay-bpe-energy-btn energy-cell energy-camp${c?" on lit":""}`,"aria-pressed":!!c,"aria-label":c?"Camp Day — resting today":"Camp Day — rest today",title:la.campDay,onClick:()=>{c||t==null||t()},children:e.jsx(na,{})}),["low","medium","high"].map((a,L)=>e.jsx("button",{type:"button",className:`lay-bpe-energy-btn energy-cell${!c&&u===a?" on lit":""}`,"aria-pressed":!c&&u===a,"aria-label":`${a[0].toUpperCase()}${a.slice(1)} energy`,onClick:()=>x==null?void 0:x(a),title:`${a[0].toUpperCase()}${a.slice(1)} energy — the day's five are chosen against it`,children:e.jsx(ia,{n:L+1})},a))]}),c&&e.jsx("p",{className:"lay-bpe-open lay-bpe-camp",children:ra}),e.jsx(oa,{night:g,level:c?"camp":u,today:j(),answered:v,onAnswer:E,onSetEnergy:x,className:"sleep-phone"}),($||T)&&e.jsxs("div",{className:"lay-bpe-acts",children:[$&&e.jsx("button",{type:"button",className:"lay-bpe-allquests",onClick:$,title:ce.title,children:ce.word}),T&&e.jsx("button",{type:"button",className:"lay-bpe-register-door",onClick:()=>ae(!0),title:C.title,children:C.door})]}),Pe?e.jsx(da,{children:be.empty}):e.jsxs(e.Fragment,{children:[B("wake"),B("breakfast"),Ie.map((a,L)=>e.jsxs(d.Fragment,{children:[e.jsxs("section",{className:`lay-bpe-field${le===a.id?" is-now":""}`,children:[e.jsxs("header",{className:"lay-bpe-field-head",children:[e.jsx("span",{className:"lay-bpe-field-name",children:a.label}),e.jsxs("span",{className:"lay-bpe-field-hours",children:[he(a.from)," – ",he(a.to)]}),le===a.id&&e.jsx("span",{className:"lay-bpe-here",children:"you are here"})]}),se[a.id].length===0?e.jsx("p",{className:"lay-bpe-open",children:"Open ground."}):e.jsx("ul",{className:"lay-bpe-list",children:se[a.id].map(R=>e.jsx(_a,{entry:R,lit:pe(o,"task",R.task.id),dodges:A,onSelectQuest:h,onCompleteTask:b,onVerdictMenu:I,onHoldMenu:P,onOpenRite:s,twin:_.get(R.task.id)??null,campDays:z,onOpenGatehouse:O,stepsLine:p&&p.taskId===R.task.id?p.line:null},R.task.id))})]}),L<2&&B(L===0?"lunch":"supper")]},a.id)),B("bed")]}),V.length>0&&e.jsxs("section",{className:"lay-bpe-field lay-bpe-noday lay-bpe-held","aria-label":D.head,children:[e.jsx("header",{className:"lay-bpe-field-head",children:e.jsx("span",{className:"lay-bpe-field-name",children:D.head})}),e.jsx("ul",{className:"lay-bpe-list",children:V.map(a=>e.jsxs("li",{className:`lay-bpe-row${F(a)?" is-done":""}`,children:[J&&e.jsx("button",{type:"button",className:"lay-bpe-sign","aria-pressed":F(a),title:F(a)?D.untick:D.tick,"aria-label":F(a)?`${a.step.title}: ${D.untick}`:`${a.step.title}: ${D.tick}`,onClick:()=>J(a.id),children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}),e.jsxs("button",{type:"button",className:"lay-bpe-main",onClick:()=>O==null?void 0:O(),disabled:!O,title:D.press,children:[e.jsx("span",{className:"lay-bpe-title",children:a.step.title}),e.jsx("span",{className:"lay-bpe-meta",children:pa(a)})]})]},a.id))}),e.jsx("p",{className:"lay-bpe-open",children:D.why})]}),k.length>0&&e.jsxs("section",{className:"lay-bpe-field lay-bpe-noday","aria-label":q.head,children:[e.jsx("header",{className:"lay-bpe-field-head",children:e.jsx("span",{className:"lay-bpe-field-name",children:q.head})}),e.jsx("ul",{className:"lay-bpe-list",children:k.map(a=>e.jsxs("li",{className:"lay-bpe-row",children:[e.jsxs("button",{type:"button",className:"lay-bpe-main",onClick:()=>s?s(a.task.id):h==null?void 0:h(a.quest.id),title:s?q.press:`Open ${a.quest.title}`,children:[e.jsx("span",{className:"lay-bpe-title",children:a.task.title}),e.jsxs("span",{className:`lay-bpe-meta${_.has(a.task.id)?" has-twin":""}`,title:_.has(a.task.id)?U.hover(_.get(a.task.id)):void 0,children:[e.jsx("i",{className:"lay-bpe-accent",style:{background:a.epic.accent},"aria-hidden":"true"}),fe[a.task.effort]??"Medium"," · ",ca(a.task,j()),_.has(a.task.id)&&e.jsx("span",{className:"twin-quest",children:` · ${U.line(_.get(a.task.id))}`})]})]}),K&&e.jsx(ba,{dress:"lay-bpe",short:!0,onName:L=>K(a.quest.id,a.task.id,L)})]},a.task.id))}),e.jsx("p",{className:"lay-bpe-open",children:q.why})]}),De&&e.jsx("p",{className:"lay-bpe-placeholder",children:be.placeholder})]}),ee&&T&&e.jsx(me,{name:C.sheet,badge:de.battleplan,kind:"dark",onSetDown:()=>ae(!1),escapes:!$e,className:"lay-bpe-register",ariaLabel:C.title,children:e.jsx(ha,{epics:T,statuses:Z,orders:r,today:j(),onSelectQuest:h,onOpenRoadInShelf:ke,onCompleteTask:b,onAheadOpen:Le})})]})}function _a({entry:m,dodges:o,onSelectQuest:r,onCompleteTask:u,onVerdictMenu:x,onHoldMenu:c=null,onOpenRite:t=null,onOpenGatehouse:g=null,lit:v=!1,stepsLine:E=null,campDays:z=[],twin:f=null}){const{epic:h,quest:b,task:n}=m,$=Y(n)?ya(n,{today:j(),campDays:z}):null,A=o.get(n.id)??0,N=ja({task:n,dodged:A}),[I,P]=d.useState(!1),s=!!t&&Y(n),l=d.useRef(null);l.current=c?p=>c(Ea(p),b.id,n.id):null;const y=d.useRef(null);y.current||(y.current=$a(p=>{var k;return(k=l.current)==null?void 0:k.call(l,p)}));const i=c?y.current:null;return e.jsxs("li",{className:`lay-bpe-row${N?" is-asked":""}${v?` ${ge}`:""}`,children:[H(n,j())==="none"?e.jsx("span",{className:"lay-bpe-sign is-kept",role:"img","aria-label":ye(n,j()),title:ye(n,j()),children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}):e.jsx("button",{type:"button",className:"lay-bpe-sign",title:"Sign it off","aria-label":`Sign off ${n.title}`,onClick:()=>{H(n,j())!=="none"&&(u==null||u(b.id,n.id))},children:e.jsx("span",{className:"lay-bpe-ring","aria-hidden":"true"})}),N&&e.jsx(Na,{title:n.title,open:I,onToggle:()=>P(p=>!p),className:"lay-bpe-bell"}),e.jsxs("button",{type:"button",className:"lay-bpe-main","data-holdable":i?"":void 0,onClick:()=>{i!=null&&i.takeClick()||(s?t(n.id):r==null||r(b.id))},onPointerDown:i==null?void 0:i.onPointerDown,onPointerMove:i==null?void 0:i.onPointerMove,onPointerUp:i==null?void 0:i.onPointerUp,onPointerCancel:i==null?void 0:i.onPointerCancel,onTouchEnd:i==null?void 0:i.onTouchEnd,onContextMenu:x?p=>x(p,b.id,n.id):c?p=>c(p,b.id,n.id):void 0,title:s?wa(n.id):`Open ${b.title}`,children:[e.jsx("span",{className:"lay-bpe-title",children:n.title}),e.jsxs("span",{className:`lay-bpe-meta${f?" has-twin":""}`,title:f?U.hover(f):void 0,children:[e.jsx("i",{className:"lay-bpe-accent",style:{background:h.accent},"aria-hidden":"true"}),fe[n.effort]??"Medium",Y(n)?` · ${ma(n)}`:n.due?` · ${n.hardDue?"⚑ ":""}due ${ua(n.due)}`:"",e.jsx(xa,{task:n}),e.jsx(ga,{task:n}),f&&e.jsx("span",{className:"twin-quest",children:` · ${U.line(f)}`})]}),$&&e.jsx("span",{className:"lay-bpe-bonus",children:$}),fa(n)&&e.jsx("span",{className:"lay-bpe-realm-mark",children:ka}),E&&e.jsx("span",{className:"lay-bpe-steps",children:E})]}),x&&e.jsx("button",{type:"button",className:"lay-bpe-more",onClick:p=>x(p,b.id,n.id),title:"Give this step a verdict — not today, out of my hands, needs more context…","aria-label":`Verdicts for ${n.title}`,children:"⋯"}),N&&I&&e.jsx(va,{taskId:n.id,dodged:A,onOpenGatehouse:g,onDone:()=>P(!1),className:"lay-bpe-ask"})]})}const ue=`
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
`;export{Ba as default};
