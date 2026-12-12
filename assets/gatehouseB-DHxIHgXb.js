import{r as g,j as e}from"./styles-DZxd1L5p.js";import{bv as Te,c0 as ze,c1 as Fe,c2 as fe,c3 as Ae,bP as $e,bQ as Le,bR as _e,bS as qe,bT as Ge,aF as Ie,bU as Ce,bL as be,bM as C,c4 as je,bX as He,bW as x,by as l,bA as De,bx as re,bB as Re,bE as Me,bO as We,bF as H,bG as D,bI as Ke,bK as Se,bN as Xe,b_ as Ye,b$ as Je,bY as Ze}from"./index-DOXPhGzF.js";const ve=300,ke=[{kind:"courier",icon:"🕊",name:"The Courier",gloss:"word from the road, awaiting triage"},{kind:"unsorted",icon:"📥",name:"Unsorted Demands",gloss:"accepted, unrouted; the Compost burns the stale"},{kind:"verdict",icon:"📜",name:"The Founder's Scroll",gloss:"decisions only you can make"},{kind:"dodged",icon:"🥀",name:"Dodged",gloss:`planned ${Ie} times or more, and not done`},{kind:"waiting",icon:"⏳",name:"Waiting too long",gloss:"out of your hands, and it has been a while"},{kind:"cadence",icon:"↻",name:"Cadences proposed",gloss:"a step the squire heard repeat, not yet standing"},{kind:"tome",icon:"📚",name:"Skills proposed",gloss:"the squire's suggestion, yours to rule"}],Ve={propose_step:"A step, proposed",propose_quest:"A road, proposed",report_done:"A step reported finished"};function Be(n){if(!n)return"";const u=new Date(n);return Number.isNaN(u.getTime())?"":u.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}function y({label:n,children:u}){return e.jsxs("div",{className:"lay-gatehouse-draft-field",children:[e.jsx("span",{className:"lay-gatehouse-draft-label",children:n}),e.jsx("span",{className:"lay-gatehouse-draft-value",children:u})]})}function Ue({draft:n,kind:u}){return e.jsxs("div",{className:"lay-gatehouse-draft",children:[e.jsxs("div",{className:"lay-gatehouse-draft-head",children:[Ve[u]??"A draft"," — nothing has entered your realm"]}),u==="propose_quest"?e.jsxs(e.Fragment,{children:[n.title&&e.jsx(y,{label:"Road",children:n.title}),n.epic&&e.jsx(y,{label:"Under",children:n.epic}),n.why&&e.jsx(y,{label:"True when walked",children:n.why}),Array.isArray(n.steps)&&n.steps.length>0&&e.jsx(y,{label:`Steps (${n.steps.length})`,children:e.jsx("ol",{className:"lay-gatehouse-draft-steps",children:n.steps.map((d,h)=>e.jsx("li",{children:String(d)},h))})})]}):u==="report_done"?e.jsxs(e.Fragment,{children:[n.step&&e.jsx(y,{label:"Step",children:n.step}),n.note&&e.jsx(y,{label:"Note",children:n.note})]}):u==="propose_dated"?(Array.isArray(n.posts)?n.posts:[]).map(d=>{const h=Ye(d);return e.jsx(y,{label:h.byline,children:h.why?`${h.text} — ${h.why}`:h.text},d.id)}):u==="propose_gem"?Je(n).map(([d,h])=>e.jsx(y,{label:d,children:h},d)):u==="propose_step"?e.jsxs(e.Fragment,{children:[n.title&&e.jsx(y,{label:"Step",children:n.title}),n.quest&&e.jsx(y,{label:"For the road",children:n.quest}),n.effort&&e.jsx(y,{label:"Effort",children:n.effort})]}):Object.entries(n??{}).filter(([,d])=>d!=null&&d!=="").map(([d,h])=>e.jsx(y,{label:d,children:Array.isArray(h)?h.join(" · "):String(h)},d)),n.displaces&&e.jsxs("div",{className:"lay-gatehouse-draft-displaces",children:[e.jsx("strong",{children:"Displaces:"})," ",n.displaces]})]})}function sa({sheetYields:n=!1,items:u,arrivals:d=[],onDismissArrival:h,onRouteArrival:R,onPileArrival:M,courierUnread:W=null,unsorted:O=[],onRouteUnsorted:K,onBurnUnsorted:E,routableQuests:we=[],routableEpics:oe=[],onRaiseRoad:S,cadences:$=[],onRuleCadence:X,onStrikeCadence:Y,skillProposals:L=[],onBindSkills:J,onStrikeSkills:Z,onClose:j,onDoNow:P,onSnooze:V,onKill:B,onReturnToTodo:U,onSelectQuest:m,onVerdictMenu:Q}){var xe,me,ye;const{dodged:_,waiting:q,verdicts:G}=Te({items:u}),T=u.length===0&&d.length===0&&O.length===0,I=He(W),z=g.useMemo(()=>{const s=[];return d.forEach(a=>s.push({kind:"courier",id:a.id,title:a.text,arrival:a})),O.forEach(a=>s.push({kind:"unsorted",id:a.id,title:a.text,demand:a})),G.forEach(a=>s.push({kind:"verdict",id:a.task.id,title:a.task.title,item:a})),_.forEach(a=>s.push({kind:"dodged",id:a.task.id,title:a.task.title,item:a})),q.forEach(a=>s.push({kind:"waiting",id:a.task.id,title:a.task.title,item:a})),$.forEach(a=>s.push({kind:"cadence",id:a.task.id,title:a.task.title,item:a})),L.forEach(a=>s.push({kind:"tome",id:a.task.id,title:a.task.title,item:a})),s},[d,O,G,_,q,$,L]),ee=(s,a)=>`${s}-${a}`,[v,ne]=g.useState(null),r=g.useMemo(()=>z.find(s=>ee(s.kind,s.id)===v)??null,[z,v]),[Ne,F]=g.useState(!1),[Ee,ae]=g.useState(!1),[f,k]=g.useState(""),[se,le]=g.useState("rest"),[w]=ze(),de=Fe.find(s=>w.height-fe(s,w)>=ve)??"full",he=g.useRef(null);g.useEffect(()=>{const s=`${w.width}x${w.height}:${T?"clear":"waiting"}`;he.current!==s&&(he.current=s,!T&&w.height-fe(se,w)<ve&&le(de))},[w,T,se,de]),g.useEffect(()=>{const s=a=>{a.key==="Escape"&&(j==null||j())};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[j]);const te=g.useRef(new Map);g.useEffect(()=>{var s;v&&((s=te.current.get(v))==null||s.scrollIntoView({block:"nearest"}))},[v]);const ce=s=>{ne(s),F(!1),k("")},[ie,pe]=g.useState(null);g.useEffect(()=>{if(!ie)return;const s=setTimeout(()=>pe(null),4e3);return()=>clearTimeout(s)},[ie]);const c=()=>{ne(null),F(!1),k("")},N=(s,a,t,i={},o=null)=>{const p=ee(s,a);return e.jsxs("li",{ref:b=>{b?te.current.set(p,b):te.current.delete(p)},className:"lay-gatehouse-row","data-aimed":v===p?"yes":void 0,...i,children:[e.jsx("button",{type:"button",className:"lay-gatehouse-aim",onClick:()=>ce(p),"aria-pressed":v===p,children:t}),o]},p)},ue={courier:d.length,unsorted:O.length,verdict:G.length,dodged:_.length,waiting:q.length,cadence:$.length,tome:L.length},Pe=s=>e.jsxs("div",{className:"lay-gatehouse-head",children:[e.jsxs("span",{className:"lay-gatehouse-head-name",children:[s.icon," ",s.name]}),e.jsx("span",{className:"lay-gatehouse-head-count",children:ue[s.kind]}),e.jsx("span",{className:"lay-gatehouse-head-gloss",children:s.gloss})]}),Oe=()=>{if(T)return e.jsx(x,{note:`${I?`${I.aim} `:""}Lower the portcullis and the Study is behind it.`,children:e.jsx(l,{tone:"primary",onPress:j,note:"back to the room",children:"Close the Gatehouse"})});if(!r)return e.jsxs(x,{dense:!0,note:ie??"Tap anything in the queue and its verdicts appear here — nothing above this line changes your realm.",children:[e.jsx(l,{tone:"primary",onPress:()=>ce(z[0]?ee(z[0].kind,z[0].id):null),note:"aims the floor; decides nothing",children:"Start at the top"}),e.jsx(l,{onPress:j,note:"back to the room",children:"Close the Gatehouse"})]});if(Ee&&(r==null?void 0:r.kind)==="courier"){const t=r.arrival,i=()=>{f&&(S==null||S(r.id,f),ae(!1),c())};return e.jsxs(x,{note:De(t)??"Raising builds every step it proposed, in the volume you choose.",children:[e.jsxs("select",{className:"lay-gatehouse-picker",value:f,onChange:o=>k(o.target.value),"aria-label":"Choose the volume",children:[e.jsx("option",{value:"",children:"Choose the volume…"}),oe.map(o=>e.jsx("option",{value:o.id,children:o.title},o.id))]}),e.jsx(l,{tone:"primary",onPress:i,disabled:!f,note:"raise it there",children:"Raise it"}),e.jsx(l,{onPress:()=>{ae(!1),k("")},note:"pick nothing",children:"Cancel"})]})}if(Ne){const t=new Map;we.forEach(o=>{t.has(o.epicTitle)||t.set(o.epicTitle,[]),t.get(o.epicTitle).push(o)});const i=()=>{if(!f)return;const o=r.kind==="courier"?R==null?void 0:R(r.id,f):K==null?void 0:K(r.id,f);c(),pe(Ze(o,null))};return e.jsxs(x,{note:"Routing files it as a real step on that road. Nothing moves until you press Route.",children:[e.jsxs("select",{className:"lay-gatehouse-picker",value:f,onChange:o=>k(o.target.value),"aria-label":"Choose the road",children:[e.jsx("option",{value:"",children:"Choose the road…"}),[...t.entries()].map(([o,p])=>e.jsx("optgroup",{label:o,children:p.map(b=>e.jsx("option",{value:b.id,children:b.title},b.id))},o))]}),e.jsx(l,{tone:"primary",onPress:i,disabled:!f,note:"file it there",children:"Route"}),e.jsx(l,{onPress:()=>{F(!1),k("")},note:"pick nothing",children:"Cancel"})]})}if(r.kind==="courier"){const t=re(r.arrival).raiseRoad;return e.jsxs(x,{note:t?"Still three verbs — Route comes in two sizes here, the whole road or one step of it.":"Three verbs, and only these three (Hold was struck 08-01 — an arrival at the gate already is held).",children:[t&&e.jsx(l,{tone:"primary",onPress:()=>{var o;const i=(o=Re(r.arrival))==null?void 0:o.epicHint;k(oe.some(p=>p.id===i)?i:""),ae(!0)},note:"all of its steps",children:"Raise the road"}),re(r.arrival).route&&e.jsx(l,{tone:t?"plain":"primary",onPress:()=>F(!0),note:t?"the title alone":"into a road",children:t?"Take one step":"Route"}),re(r.arrival).stow&&e.jsx(l,{onPress:()=>{M==null||M(r.id),c()},note:"save it for later",children:"Stow"}),e.jsx(l,{tone:"danger",onPress:()=>{h==null||h(r.id),c()},note:"say no, for good",children:"Dismiss"})]})}if(r.kind==="unsorted"&&Me(r.demand))return e.jsx(x,{note:We(r.demand,{refuse:"Burn"}),children:e.jsx(l,{tone:"danger",onPress:()=>{E==null||E(r.id),c()},note:"let it go",children:"🔥 Burn"})});if(r.kind==="unsorted")return e.jsxs(x,{note:"It was accepted once and never given a road. Either it gets one now, or it goes.",children:[e.jsx(l,{tone:"primary",onPress:()=>F(!0),note:"into a road",children:"Route"}),e.jsx(l,{tone:"danger",onPress:()=>{E==null||E(r.id),c()},note:"let it go",children:"🔥 Burn"})]});if(r.kind==="verdict")return e.jsx(x,{note:"This one is parked on a decision only you can make. Open the road and make it.",children:e.jsx(l,{tone:"primary",onPress:()=>m==null?void 0:m(r.item.quest.id),note:"see it in its road",children:"Open the road"})});if(r.kind==="dodged"){const{quest:t,task:i}=r.item;return i.hardDue?e.jsxs(x,{note:"A real-world deadline rides on this one, so it cannot be moved or struck from the gate.",children:[e.jsx(l,{tone:"primary",onPress:()=>{P==null||P(t.id,i.id),c()},note:H(D(i.id)).note,title:H(D(i.id)).hover,children:"Do it"}),e.jsx(l,{onPress:()=>m==null?void 0:m(t.id),note:"see it in its road",children:"Open the road"})]}):e.jsxs(x,{note:"The questions above the list are the ones worth asking before you answer this.",children:[e.jsx(l,{tone:"primary",onPress:()=>{P==null||P(t.id,i.id),c()},note:H(D(i.id)).note,title:H(D(i.id)).hover,children:"Do it"}),e.jsx(l,{onPress:()=>{V==null||V(t.id,i.id),c()},note:"not today",children:"Reschedule"}),Ke(i)&&e.jsx(l,{tone:"danger",onPress:()=>{B==null||B(t.id,i.id),c()},note:"off the road",children:"Kill"}),e.jsx(l,{onPress:()=>m==null?void 0:m(t.id),note:"see it in its road",children:"Open"})]})}if(r.kind==="cadence"){const{quest:t,task:i,proposal:o}=r.item;return e.jsxs(x,{note:`${be(o)} · ${C(o.proposedAt)} — nothing standing is saved until you say so.`,children:[!Se(i,o.recurring)&&e.jsx(l,{tone:"primary",onPress:()=>{X==null||X(t.id,i.id),c()},note:"it comes back",children:"Make it a rite"}),e.jsx(l,{onPress:()=>{Y==null||Y(t.id,i.id),c()},note:"the step stays",children:"Leave it once"})]})}if(r.kind==="tome"){const{epic:t,quest:i,task:o,proposal:p}=r.item,{home:b}=je(o,t);return e.jsxs(x,{note:`${C(p.proposedAt)} — it already trains ${b?b.name:"no skill"}. Nothing is saved until you say so.`,children:[Xe(p).map(A=>e.jsxs(l,{tone:"primary",onPress:()=>{J==null||J(i.id,o.id,[A.id]),c()},note:A.blurb,children:[A.icon," ",A.name]},A.id)),e.jsx(l,{onPress:()=>{Z==null||Z(i.id,o.id),c()},note:"the step is untouched",children:"None of these"})]})}const{quest:s,task:a}=r.item;return e.jsxs(x,{note:"It left your hands a while ago. Either it is back with you, or it is still theirs.",children:[e.jsx(l,{tone:"primary",onPress:()=>{U==null||U(s.id,a.id),c()},note:"it is yours again",children:"Back to todo"}),e.jsx(l,{onPress:()=>m==null?void 0:m(s.id),note:"see it in its road",children:"Open the road"})]})},ge=((me=(xe=r==null?void 0:r.arrival)==null?void 0:xe.draft)==null?void 0:me.displaces)??null;return e.jsxs("div",{className:"lay-gatehouse-portcullis",children:[e.jsx("style",{children:Qe}),e.jsx("div",{className:"lay-gatehouse-scrim",onClick:j,"aria-hidden":"true"}),e.jsxs(Ae,{stop:se,onStop:le,yielded:n,label:"The Gatehouse",children:[e.jsxs("div",{className:"lay-gatehouse-lintel",children:[e.jsxs("div",{children:[e.jsx("div",{className:"lay-gatehouse-kicker",title:$e("gatehouse"),children:"The Gatehouse"}),e.jsx("h2",{className:"lay-gatehouse-title",children:Le(W)}),e.jsx(_e,{term:"gatehouse"})]}),e.jsx(qe,{onClose:j,name:"the Gatehouse"})]}),e.jsx("div",{className:"lay-gatehouse-queue",children:T?e.jsx(Ge,{children:I?I.all:W}):ke.map(s=>ue[s.kind]===0?null:e.jsxs("section",{className:"lay-gatehouse-section",children:[Pe(s),s.kind==="dodged"&&e.jsx("ul",{className:"lay-gatehouse-questions",children:Ce.map(a=>e.jsx("li",{children:a},a))}),e.jsxs("ul",{className:"lay-gatehouse-list",children:[s.kind==="courier"&&d.map(a=>{var t,i;return N("courier",a.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-text",children:a.text}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[((t=a.provenance)==null?void 0:t.by)==="mcp"&&e.jsx("span",{className:"lay-gatehouse-prov",children:"⌁ by machine — an AI proposed it; nothing has entered your realm"}),e.jsx("span",{children:Be(a.receivedAt)})]})]}),{},a.draft?e.jsx(Ue,{draft:a.draft,kind:(i=a.provenance)==null?void 0:i.kind}):null)}),s.kind==="unsorted"&&O.map(a=>{var t;return N("unsorted",a.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-text",children:a.text}),e.jsx("span",{className:"lay-gatehouse-meta",children:e.jsxs("span",{children:["piled ",((t=a.piledAt)==null?void 0:t.slice(5))??""]})})]}))}),s.kind==="verdict"&&G.map(({epic:a,task:t})=>N("verdict",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title})]}))),s.kind==="dodged"&&_.map(({epic:a,quest:t,task:i,dodged:o})=>N("dodged",i.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:i.title}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[o!=null&&e.jsxs("span",{children:["planned ",o," times, not done"]}),i.hardDue&&e.jsx("span",{className:"lay-gatehouse-hard",children:"⚑ hard deadline"})]})]}),{onContextMenu:p=>Q==null?void 0:Q(p,t.id,i.id)})),s.kind==="waiting"&&q.map(({epic:a,task:t,days:i})=>N("waiting",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title}),e.jsx("span",{className:"lay-gatehouse-meta",children:e.jsxs("span",{children:[i,"d out of your hands"]})})]}))),s.kind==="cadence"&&$.map(({epic:a,task:t,proposal:i})=>N("cadence",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[e.jsx("span",{children:be(i)}),e.jsx("span",{children:C(i.proposedAt)})]})]}))),s.kind==="tome"&&L.map(({epic:a,task:t,proposal:i})=>{const{home:o}=je(t,a);return N("tome",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[e.jsxs("span",{children:["trains ",o?o.name:"no skill"]}),e.jsx("span",{children:C(i.proposedAt)})]})]}))})]})]},s.kind))}),e.jsxs("div",{className:"lay-gatehouse-floor",children:[r&&e.jsxs("div",{className:"lay-gatehouse-aimed",children:[e.jsx("span",{className:"lay-gatehouse-aimed-kind",children:(ye=ke.find(s=>s.kind===r.kind))==null?void 0:ye.icon}),e.jsx("span",{className:"lay-gatehouse-aimed-title",children:r.title})]}),ge&&e.jsxs("p",{className:"lay-gatehouse-displaces",children:[e.jsx("strong",{children:"Displaces:"})," ",ge]}),Oe()]})]})]})}const Qe=`
/* THE ROOT LETS THE ROOM THROUGH, and not only visually. A transparent fixed
   div still EATS every tap inside its box, so an inset scrim under a root at
   inset:0 leaves the room switcher (z-index 12) and the bell (15) painted and
   dead beneath z-index 40 — and the root carries no onClick, so the tap does
   literally nothing. pointer-events none here, and auto on the two things that
   are actually surfaces, is what makes FINDING 3 true rather than drawn. */
.lay-gatehouse-portcullis { position: fixed; inset: 0; z-index: 40; pointer-events: none; }

/* the room shows through, and the top chrome is left alone (safe areas + the
   ~70px the bell-clearance arithmetic assumes) */
.lay-gatehouse-portcullis .lay-gatehouse-scrim {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 70px);
  left: 0; right: 0; bottom: 0;
  background: transparent;
  pointer-events: auto;
}

.lay-gatehouse-portcullis .lay-sheet {
  pointer-events: auto;
  position: fixed; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column;
  background: var(--parchment);
  border-top: 1px solid var(--gold);
  border-radius: 14px 14px 0 0;
  box-shadow: 0 -14px 34px var(--shadow);
  transition: top 180ms ease;
  max-height: 100dvh;
}
.lay-gatehouse-portcullis .lay-grip {
  width: 100%; min-height: 44px; border: 0; background: none;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  flex: 0 0 auto;
}
.lay-gatehouse-portcullis .lay-grip-bar {
  width: 46px; height: 5px; border-radius: 3px; background: var(--border);
}
.lay-gatehouse-portcullis .lay-sheet-body {
  display: flex; flex-direction: column; min-height: 0; overflow: hidden; flex: 1 1 auto;
}

.lay-gatehouse-lintel {
  flex: 0 0 auto;
  display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
  padding: 0 12px 8px;
  border-bottom: 1px solid var(--border);
}
.lay-gatehouse-kicker {
  font-family: 'Cinzel', Georgia, serif; font-size: 12px; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--gold-bright);
}
.lay-gatehouse-title { margin: 2px 0 0; font-size: 17px; color: var(--ink); font-weight: 400; }
.lay-gatehouse-portcullis .lay-close {
  min-width: 44px; min-height: 44px; font-size: 22px; line-height: 1;
  background: none; border: 1px solid var(--border); border-radius: 10px; color: var(--ink);
  flex: 0 0 auto;
}

/* THE ONE SCROLLER */
.lay-gatehouse-queue {
  flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;
  padding: 8px 12px 12px;
  overscroll-behavior: contain;
}
.lay-gatehouse-section { margin-bottom: 14px; }
.lay-gatehouse-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; padding: 4px 0; }
.lay-gatehouse-head-name {
  font-family: 'Cinzel', Georgia, serif; font-size: 14px; color: var(--gold-bright);
}
.lay-gatehouse-head-count {
  font-size: 13px; color: var(--ink); border: 1px solid var(--border);
  border-radius: 999px; padding: 1px 8px;
}
.lay-gatehouse-head-gloss { flex: 1 1 100%; font-size: 13px; color: var(--ink-dim); line-height: 1.35; }

.lay-gatehouse-questions {
  margin: 4px 0 8px; padding: 8px 10px 8px 26px;
  border-left: 2px solid var(--border); color: var(--ink-dim); font-size: 13px; line-height: 1.5;
}

.lay-gatehouse-list { list-style: none; margin: 0; padding: 0; }
.lay-gatehouse-row { margin: 0 0 8px; }
.lay-gatehouse-row[data-aimed='yes'] .lay-gatehouse-aim {
  border-color: var(--gold-bright); background: var(--parchment-raised);
}
.lay-gatehouse-aim {
  display: block; width: 100%; min-height: 48px; text-align: left;
  padding: 10px 12px; border: 1px solid var(--border); border-radius: 10px;
  background: none; color: var(--ink); font: inherit; font-size: 15px; line-height: 1.4;
}
.lay-gatehouse-dot {
  display: inline-block; width: 8px; height: 8px; border-radius: 50%;
  margin-right: 8px; vertical-align: middle;
}
.lay-gatehouse-text { color: var(--ink); }
.lay-gatehouse-meta {
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px;
  font-size: 13px; color: var(--ink-dim);
}
.lay-gatehouse-prov { color: var(--gold); }
.lay-gatehouse-hard { color: var(--gold-bright); }

.lay-gatehouse-draft {
  margin-top: 8px; padding: 8px 10px; border: 1px dashed var(--border); border-radius: 8px;
  font-size: 14px;
}
.lay-gatehouse-draft-head { color: var(--gold); font-size: 13px; margin-bottom: 6px; }
.lay-gatehouse-draft-field { display: flex; gap: 8px; margin-bottom: 4px; }
.lay-gatehouse-draft-label { flex: 0 0 34%; color: var(--ink-dim); font-size: 13px; }
.lay-gatehouse-draft-value { flex: 1 1 auto; color: var(--ink); }
.lay-gatehouse-draft-steps { margin: 0; padding-left: 18px; }
.lay-gatehouse-draft-displaces {
  margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border); color: var(--ink);
}

/* THE VERDICT FLOOR — pinned inside the sheet at every detent */
.lay-gatehouse-floor {
  flex: 0 0 auto;
  border-top: 1px solid var(--gold);
  background: var(--parchment-raised);
  padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
}
.lay-gatehouse-aimed {
  display: flex; gap: 8px; align-items: baseline; margin-bottom: 6px;
  font-size: 14px; color: var(--ink);
}
.lay-gatehouse-aimed-title {
  flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.lay-gatehouse-displaces {
  margin: 0 0 6px; font-size: 13px; color: var(--ink); line-height: 1.4;
}

.lay-gatehouse-portcullis .lay-rail-acts {
  display: flex; flex-wrap: wrap; gap: 8px; align-items: stretch;
}
.lay-gatehouse-portcullis .lay-act {
  flex: 1 1 0; min-width: 84px; min-height: 52px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  padding: 6px 8px; border: 1px solid var(--border); border-radius: 10px;
  background: var(--parchment); color: var(--ink); font: inherit;
}
.lay-gatehouse-portcullis .lay-rail-dense .lay-act { min-height: 48px; }
.lay-gatehouse-portcullis .lay-act-word { font-size: 15px; }
.lay-gatehouse-portcullis .lay-act-note { font-size: 11px; color: var(--ink-dim); line-height: 1.2; }
.lay-gatehouse-portcullis .lay-act-primary { border-color: var(--gold); color: var(--gold-bright); }
.lay-gatehouse-portcullis .lay-act-danger { border-color: #6b3a2c; color: #e0a08c; }
.lay-gatehouse-portcullis .lay-act:disabled { opacity: 0.45; }
.lay-gatehouse-portcullis .lay-rail-note {
  margin: 6px 0 0; font-size: 12px; color: var(--ink-dim); line-height: 1.35;
}

/* 16px, and not one pixel less — below it iOS zooms the surface and never
   zooms back, which is how a phone loses the floor it was standing on */
.lay-gatehouse-picker {
  flex: 1 1 100%; min-height: 48px; font-size: 16px;
  padding: 8px 10px; border-radius: 10px;
  border: 1px solid var(--gold); background: var(--parchment); color: var(--ink);
}

.lay-gatehouse-portcullis .lay-nothing {
  margin: 24px 8px; color: var(--ink-dim); font-size: 15px; line-height: 1.5; text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .lay-gatehouse-portcullis .lay-sheet { transition: none; }
}
`;export{sa as default};
