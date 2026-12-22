import{a as u,j as e}from"./styles-BzWZimto.js";import{fL as _e,ge as Ie,gf as Le,gg as je,gh as $e,bS as qe,g1 as He,b$ as De,g2 as Ge,g3 as Ce,aH as Re,g4 as Me,cs as be,ct as H,gi as ve,g7 as We,gj as Ke,g6 as m,fO as l,gc as ke,gb as we,fQ as Ve,gd as Ne,fN as ie,fR as Ze,fU as Je,g0 as Se,fV as D,fW as G,fZ as Xe,cw as Ye,f$ as Be,g9 as Ue,ga as Qe,g8 as ea}from"./index-DG_MR3vf.js";const Ee=300,Oe=[{kind:"courier",icon:"🕊",name:"The Courier",gloss:"word from the road, awaiting triage"},{kind:"unsorted",icon:"📥",name:"Unsorted Demands",gloss:"accepted, unrouted; the Compost burns the stale"},{kind:"verdict",icon:"📜",name:"The Founder's Scroll",gloss:"decisions only you can make"},{kind:"dodged",icon:"🥀",name:"Dodged",gloss:`planned ${Re} times or more, and not done`},{kind:"waiting",icon:"⏳",name:"Waiting too long",gloss:"out of your hands, and it has been a while"},{kind:"cadence",icon:"↻",name:"Cadences proposed",gloss:"a step the squire heard repeat, not yet standing"},{kind:"tome",icon:"📚",name:"Skills proposed",gloss:"the squire's suggestion, yours to rule"}],aa={propose_step:"A step, proposed",propose_quest:"A road, proposed",report_done:"A step reported finished"};function sa(o){if(!o)return"";const g=new Date(o);return Number.isNaN(g.getTime())?"":g.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}function y({label:o,children:g}){return e.jsxs("div",{className:"lay-gatehouse-draft-field",children:[e.jsx("span",{className:"lay-gatehouse-draft-label",children:o}),e.jsx("span",{className:"lay-gatehouse-draft-value",children:g})]})}function ta({draft:o,kind:g}){return e.jsxs("div",{className:"lay-gatehouse-draft",children:[e.jsxs("div",{className:"lay-gatehouse-draft-head",children:[aa[g]??"A draft"," — nothing has entered your realm"]}),g==="propose_quest"?e.jsxs(e.Fragment,{children:[o.title&&e.jsx(y,{label:"Road",children:o.title}),o.epic&&e.jsx(y,{label:"Under",children:o.epic}),o.why&&e.jsx(y,{label:"True when walked",children:o.why}),Array.isArray(o.steps)&&o.steps.length>0&&e.jsx(y,{label:`Steps (${o.steps.length})`,children:e.jsx("ol",{className:"lay-gatehouse-draft-steps",children:o.steps.map((d,h)=>e.jsx("li",{children:String(d)},h))})})]}):g==="report_done"?e.jsxs(e.Fragment,{children:[o.step&&e.jsx(y,{label:"Step",children:o.step}),o.note&&e.jsx(y,{label:"Note",children:o.note})]}):g==="propose_dated"?(Array.isArray(o.posts)?o.posts:[]).map(d=>{const h=Ue(d);return e.jsx(y,{label:h.byline,children:h.why?`${h.text} — ${h.why}`:h.text},d.id)}):g==="propose_gem"?Qe(o).map(([d,h])=>e.jsx(y,{label:d,children:h},d)):g==="propose_step"?e.jsxs(e.Fragment,{children:[o.title&&e.jsx(y,{label:"Step",children:o.title}),o.quest&&e.jsx(y,{label:"For the road",children:o.quest}),o.effort&&e.jsx(y,{label:"Effort",children:o.effort})]}):Object.entries(o??{}).filter(([,d])=>d!=null&&d!=="").map(([d,h])=>e.jsx(y,{label:d,children:Array.isArray(h)?h.join(" · "):String(h)},d)),o.displaces&&e.jsxs("div",{className:"lay-gatehouse-draft-displaces",children:[e.jsx("strong",{children:"Displaces:"})," ",o.displaces]})]})}function oa({sheetYields:o=!1,items:g,arrivals:d=[],onDismissArrival:h,onRouteArrival:C,onPileArrival:R,courierUnread:M=null,clearRefused:re=null,unsorted:P=[],onRouteUnsorted:W,onBurnUnsorted:N,routableQuests:Pe=[],routableEpics:ne=[],onRaiseRoad:K,cadences:_=[],onRuleCadence:V,onStrikeCadence:Z,skillProposals:I=[],onBindSkills:J,onStrikeSkills:S,onClose:E,onDoNow:O,onSnooze:X,onKill:Y,onReturnToTodo:B,onSelectQuest:x,onVerdictMenu:U}){var me,ye,fe;const{dodged:L,waiting:$,verdicts:q}=_e({items:g}),T=g.length===0&&d.length===0&&P.length===0,oe=We(M),z=u.useMemo(()=>{const s=[];return d.forEach(a=>s.push({kind:"courier",id:a.id,title:a.text,arrival:a})),P.forEach(a=>s.push({kind:"unsorted",id:a.id,title:a.text,demand:a})),q.forEach(a=>s.push({kind:"verdict",id:a.task.id,title:a.task.title,item:a})),L.forEach(a=>s.push({kind:"dodged",id:a.task.id,title:a.task.title,item:a})),$.forEach(a=>s.push({kind:"waiting",id:a.task.id,title:a.task.title,item:a})),_.forEach(a=>s.push({kind:"cadence",id:a.task.id,title:a.task.title,item:a})),I.forEach(a=>s.push({kind:"tome",id:a.task.id,title:a.task.title,item:a})),s},[d,P,q,L,$,_,I]),Q=(s,a)=>`${s}-${a}`,[b,le]=u.useState(null),r=u.useMemo(()=>z.find(s=>Q(s.kind,s.id)===b)??null,[z,b]),[Te,F]=u.useState(!1),[ze,ee]=u.useState(!1),[f,v]=u.useState(""),[ae,de]=u.useState("rest"),[k]=Ie(),he=Le.find(s=>k.height-je(s,k)>=Ee)??"full",ce=u.useRef(null);u.useEffect(()=>{const s=`${k.width}x${k.height}:${T?"clear":"waiting"}`;ce.current!==s&&(ce.current=s,!T&&k.height-je(ae,k)<Ee&&de(he))},[k,T,ae,he]),u.useEffect(()=>{const s=a=>{a.key==="Escape"&&(E==null||E())};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[E]);const se=u.useRef(new Map);u.useEffect(()=>{var s;b&&((s=se.current.get(b))==null||s.scrollIntoView({block:"nearest"}))},[b]);const pe=s=>{le(s),F(!1),v("")},[te,ge]=u.useState(null);u.useEffect(()=>{if(!te)return;const s=setTimeout(()=>ge(null),4e3);return()=>clearTimeout(s)},[te]);const c=()=>{le(null),F(!1),v("")},w=(s,a,t,i={},n=null)=>{const p=Q(s,a);return e.jsxs("li",{ref:j=>{j?se.current.set(p,j):se.current.delete(p)},className:"lay-gatehouse-row","data-aimed":b===p?"yes":void 0,...i,children:[e.jsx("button",{type:"button",className:"lay-gatehouse-aim",onClick:()=>pe(p),"aria-pressed":b===p,children:t}),n]},p)},ue={courier:d.length,unsorted:P.length,verdict:q.length,dodged:L.length,waiting:$.length,cadence:_.length,tome:I.length},Fe=s=>e.jsxs("div",{className:"lay-gatehouse-head",children:[e.jsxs("span",{className:"lay-gatehouse-head-name",children:[s.icon," ",s.name]}),e.jsx("span",{className:"lay-gatehouse-head-count",children:ue[s.kind]}),e.jsx("span",{className:"lay-gatehouse-head-gloss",children:s.gloss})]}),Ae=()=>{if(!Ke({waiting:T?0:1}).drawn)return null;if(!r)return e.jsx(m,{dense:!0,note:te??"Tap anything in the queue and its verdicts appear here — nothing above this line changes your realm.",children:e.jsx(l,{tone:"primary",onPress:()=>pe(z[0]?Q(z[0].kind,z[0].id):null),note:"aims the floor; decides nothing",children:"Start at the top"})});if(ze&&(r==null?void 0:r.kind)==="courier"){const t=r.arrival,i=()=>{f&&(K==null||K(r.id,f),ee(!1),c())};return e.jsxs(m,{note:Ve(t)??"Raising builds every step it proposed, in the volume you choose.",children:[e.jsxs("select",{className:"lay-gatehouse-picker",value:f,onChange:n=>v(n.target.value),"aria-label":ke,children:[e.jsx("option",{value:"",children:we(ke)}),ne.map(n=>e.jsx("option",{value:n.id,children:n.title},n.id))]}),e.jsx(l,{tone:"primary",onPress:i,disabled:!f,note:"raise it there",children:"Raise it"}),e.jsx(l,{onPress:()=>{ee(!1),v("")},note:"pick nothing",children:"Cancel"})]})}if(Te){const t=new Map;Pe.forEach(n=>{t.has(n.epicTitle)||t.set(n.epicTitle,[]),t.get(n.epicTitle).push(n)});const i=()=>{if(!f)return;const n=r.kind==="courier"?C==null?void 0:C(r.id,f):W==null?void 0:W(r.id,f);c(),ge(ea(n,null))};return e.jsxs(m,{note:"Routing files it as a real step on that road. Nothing moves until you press Route.",children:[e.jsxs("select",{className:"lay-gatehouse-picker",value:f,onChange:n=>v(n.target.value),"aria-label":Ne,children:[e.jsx("option",{value:"",children:we(Ne)}),[...t.entries()].map(([n,p])=>e.jsx("optgroup",{label:n,children:p.map(j=>e.jsx("option",{value:j.id,children:j.title},j.id))},n))]}),e.jsx(l,{tone:"primary",onPress:i,disabled:!f,note:"file it there",children:"Route"}),e.jsx(l,{onPress:()=>{F(!1),v("")},note:"pick nothing",children:"Cancel"})]})}if(r.kind==="courier"){const t=ie(r.arrival).raiseRoad;return e.jsxs(m,{note:t?"Still three verbs — Route comes in two sizes here, the whole road or one step of it.":"Three verbs, and only these three (Hold was struck 08-01 — an arrival at the gate already is held).",children:[t&&e.jsx(l,{tone:"primary",onPress:()=>{var n;const i=(n=Ze(r.arrival))==null?void 0:n.epicHint;v(ne.some(p=>p.id===i)?i:""),ee(!0)},note:"all of its steps",children:"Raise the road"}),ie(r.arrival).route&&e.jsx(l,{tone:t?"plain":"primary",onPress:()=>F(!0),note:t?"the title alone":"into a road",children:t?"Take one step":"Route"}),ie(r.arrival).stow&&e.jsx(l,{onPress:()=>{R==null||R(r.id),c()},note:"save it for later",children:"Stow"}),e.jsx(l,{tone:"danger",onPress:()=>{h==null||h(r.id),c()},note:"say no, for good",children:"Dismiss"})]})}if(r.kind==="unsorted"&&Je(r.demand))return e.jsx(m,{note:Se(r.demand,{refuse:"Burn"}),children:e.jsx(l,{tone:"danger",onPress:()=>{N==null||N(r.id),c()},note:"let it go",children:"🔥 Burn"})});if(r.kind==="unsorted")return e.jsxs(m,{note:"It was accepted once and never given a road. Either it gets one now, or it goes.",children:[e.jsx(l,{tone:"primary",onPress:()=>F(!0),note:"into a road",children:"Route"}),e.jsx(l,{tone:"danger",onPress:()=>{N==null||N(r.id),c()},note:"let it go",children:"🔥 Burn"})]});if(r.kind==="verdict")return e.jsx(m,{note:"This one is parked on a decision only you can make. Open the road and make it.",children:e.jsx(l,{tone:"primary",onPress:()=>x==null?void 0:x(r.item.quest.id),note:"see it in its road",children:"Open the road"})});if(r.kind==="dodged"){const{quest:t,task:i}=r.item;return i.hardDue?e.jsxs(m,{note:"A real-world deadline rides on this one, so it cannot be moved or struck from the gate.",children:[e.jsx(l,{tone:"primary",onPress:()=>{O==null||O(t.id,i.id),c()},note:D(G(i.id)).note,title:D(G(i.id)).hover,children:"Do it"}),e.jsx(l,{onPress:()=>x==null?void 0:x(t.id),note:"see it in its road",children:"Open the road"})]}):e.jsxs(m,{note:"The questions above the list are the ones worth asking before you answer this.",children:[e.jsx(l,{tone:"primary",onPress:()=>{O==null||O(t.id,i.id),c()},note:D(G(i.id)).note,title:D(G(i.id)).hover,children:"Do it"}),e.jsx(l,{onPress:()=>{X==null||X(t.id,i.id),c()},note:"not today",children:"Reschedule"}),Xe(i)&&e.jsx(l,{tone:"danger",onPress:()=>{Y==null||Y(t.id,i.id),c()},note:"off the road",children:"Kill"}),e.jsx(l,{onPress:()=>x==null?void 0:x(t.id),note:"see it in its road",children:"Open"})]})}if(r.kind==="cadence"){const{quest:t,task:i,proposal:n}=r.item;return e.jsxs(m,{note:`${be(n)} · ${H(n.proposedAt)} — nothing standing is saved until you say so.`,children:[!Ye(i,n.recurring)&&e.jsx(l,{tone:"primary",onPress:()=>{V==null||V(t.id,i.id),c()},note:"it comes back",children:"Make it a habit"}),e.jsx(l,{onPress:()=>{Z==null||Z(t.id,i.id),c()},note:"the step stays",children:"Leave it once"})]})}if(r.kind==="tome"){const{epic:t,quest:i,task:n,proposal:p}=r.item,{home:j}=ve(n,t);return e.jsxs(m,{note:`${H(p.proposedAt)} — it already trains ${j?j.name:"no skill"}. Nothing is saved until you say so.`,children:[Be(p).map(A=>e.jsxs(l,{tone:"primary",onPress:()=>{J==null||J(i.id,n.id,[A.id]),c()},note:A.blurb,children:[A.icon," ",A.name]},A.id)),e.jsx(l,{onPress:()=>{S==null||S(i.id,n.id),c()},note:"the step is untouched",children:"None of these"})]})}const{quest:s,task:a}=r.item;return e.jsxs(m,{note:"It left your hands a while ago. Either it is back with you, or it is still theirs.",children:[e.jsx(l,{tone:"primary",onPress:()=>{B==null||B(s.id,a.id),c()},note:"it is yours again",children:"Back to todo"}),e.jsx(l,{onPress:()=>x==null?void 0:x(s.id),note:"see it in its road",children:"Open the road"})]})},xe=((ye=(me=r==null?void 0:r.arrival)==null?void 0:me.draft)==null?void 0:ye.displaces)??null;return e.jsxs("div",{className:"lay-gatehouse-portcullis",children:[e.jsx("style",{children:ia}),e.jsx("div",{className:"lay-gatehouse-scrim",onClick:E,"aria-hidden":"true"}),e.jsxs($e,{stop:ae,onStop:de,yielded:o,label:"The Gatehouse",children:[e.jsxs("div",{className:"lay-gatehouse-lintel",children:[e.jsxs("div",{children:[e.jsx("div",{className:"lay-gatehouse-kicker",title:qe("gatehouse"),children:"The Gatehouse"}),e.jsx("h2",{className:"lay-gatehouse-title",children:He(M)}),e.jsx(De,{term:"gatehouse"})]}),e.jsx(Ge,{onClose:E,name:"the Gatehouse"})]}),re&&e.jsx("p",{className:"lay-gatehouse-refused",role:"alert",children:re}),e.jsx("div",{className:"lay-gatehouse-queue",children:T?e.jsx(Ce,{children:oe?oe.all:M}):Oe.map(s=>ue[s.kind]===0?null:e.jsxs("section",{className:"lay-gatehouse-section",children:[Fe(s),s.kind==="dodged"&&e.jsx("ul",{className:"lay-gatehouse-questions",children:Me.map(a=>e.jsx("li",{children:a},a))}),e.jsxs("ul",{className:"lay-gatehouse-list",children:[s.kind==="courier"&&d.map(a=>{var t,i;return w("courier",a.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-text",children:a.text}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[((t=a.provenance)==null?void 0:t.by)==="mcp"&&e.jsx("span",{className:"lay-gatehouse-prov",children:"⌁ by machine — an AI proposed it; nothing has entered your realm"}),e.jsx("span",{children:sa(a.receivedAt)})]})]}),{},a.draft?e.jsx(ta,{draft:a.draft,kind:(i=a.provenance)==null?void 0:i.kind}):null)}),s.kind==="unsorted"&&P.map(a=>{var t;return w("unsorted",a.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-text",children:a.text}),e.jsx("span",{className:"lay-gatehouse-meta",children:e.jsxs("span",{children:["piled ",((t=a.piledAt)==null?void 0:t.slice(5))??""]})})]}))}),s.kind==="verdict"&&q.map(({epic:a,task:t})=>w("verdict",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title})]}))),s.kind==="dodged"&&L.map(({epic:a,quest:t,task:i,dodged:n})=>w("dodged",i.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:i.title}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[n!=null&&e.jsxs("span",{children:["planned ",n," times, not done"]}),i.hardDue&&e.jsx("span",{className:"lay-gatehouse-hard",children:"⚑ hard deadline"})]})]}),{onContextMenu:p=>U==null?void 0:U(p,t.id,i.id)})),s.kind==="waiting"&&$.map(({epic:a,task:t,days:i})=>w("waiting",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title}),e.jsx("span",{className:"lay-gatehouse-meta",children:e.jsxs("span",{children:[i,"d out of your hands"]})})]}))),s.kind==="cadence"&&_.map(({epic:a,task:t,proposal:i})=>w("cadence",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[e.jsx("span",{children:be(i)}),e.jsx("span",{children:H(i.proposedAt)})]})]}))),s.kind==="tome"&&I.map(({epic:a,task:t,proposal:i})=>{const{home:n}=ve(t,a);return w("tome",t.id,e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"lay-gatehouse-dot",style:{background:a.accent}}),e.jsx("span",{className:"lay-gatehouse-text",children:t.title}),e.jsxs("span",{className:"lay-gatehouse-meta",children:[e.jsxs("span",{children:["trains ",n?n.name:"no skill"]}),e.jsx("span",{children:H(i.proposedAt)})]})]}))})]})]},s.kind))}),e.jsxs("div",{className:"lay-gatehouse-floor",children:[r&&e.jsxs("div",{className:"lay-gatehouse-aimed",children:[e.jsx("span",{className:"lay-gatehouse-aimed-kind",children:(fe=Oe.find(s=>s.kind===r.kind))==null?void 0:fe.icon}),e.jsx("span",{className:"lay-gatehouse-aimed-title",children:r.title})]}),xe&&e.jsxs("p",{className:"lay-gatehouse-displaces",children:[e.jsx("strong",{children:"Displaces:"})," ",xe]}),Ae()]})]})]})}const ia=`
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
`;export{oa as default};
