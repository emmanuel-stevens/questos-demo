import{a as p,j as a}from"./styles-e--O-Odg.js";import{hg as V,fM as c,g0 as U,hr as Y,hh as Z,h1 as P,g1 as K,W as J,i as X,hp as q,cc as Q,g4 as aa,fV as ea,hs as ta,fU as la}from"./index-Brzo-frb.js";import{g as $,a as f,B as ia}from"./WiltBell-CIdyf2vU.js";const na=new Map,sa={light:"Light",medium:"Medium",deep:"Deep"},ra=["low","medium","high"];function H(y){const r=ta[y];if(!r)return null;const o=[];return r.deep&&o.push(`${r.deep} deep`),r.medium&&o.push(`${r.medium} medium`),r.light&&o.push(`${r.light} light`),o.join(" · ")}function ha({orders:y=[],energy:r="high",onSetEnergy:o,today:O,onSelectQuest:N,onCompleteTask:E,onOpenWarTable:u,onReoptimize:w,dodges:I=na,onVerdictMenu:S,onClose:C,ownRealm:G=!1,onOpenGatehouse:T=null}){var R;const[l,x]=p.useState(null),[L,D]=p.useState(null),g=p.useRef(null),v=e=>{D(e),g.current&&clearTimeout(g.current),g.current=setTimeout(()=>D(null),2600)};p.useEffect(()=>()=>g.current&&clearTimeout(g.current),[]);const[k,W]=p.useState(()=>new Map),h=p.useMemo(()=>{if(k.size===0)return y;const e=y.slice(),i=[...k.values()].sort((t,s)=>t.at-s.at);for(const{at:t,entry:s}of i)e.some(d=>d.task.id===s.task.id)||e.splice(Math.min(t,e.length),0,s);return e},[y,k]),n=p.useMemo(()=>(l==null?void 0:l.kind)!=="step"?null:h.find(e=>e.task.id===l.id)??null,[l,h]),M=()=>x(null);p.useEffect(()=>{if(!l)return;const e=i=>{i.key==="Escape"&&(i.stopPropagation(),x(null))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[l]);const _=V(h),B=e=>{var i,t;(t=(i=e.target)==null?void 0:i.closest)!=null&&t.call(i,"button")||l&&x(null)},A=e=>k.has(e),F=()=>{if(!n)return;const{id:e}=n.task;E==null||E(n.quest.id,n.task.id);const i=la(e);if(i){v(ea(i,{ownRealm:G}).say);return}const t=A(e),s=h.findIndex(d=>d.task.id===e);W(d=>{const m=new Map(d);return t?m.delete(e):m.set(e,{at:s<0?d.size:s,entry:n}),m}),v(t?"Seal lifted — it stands open again.":"Sealed. Lift the seal to undo it.")};let b,j;if((l==null?void 0:l.kind)==="energy")b=ra.map(e=>a.jsx(c,{tone:r===e?"primary":"plain",note:H(e),title:`Declare today's energy as ${e}`,onPress:()=>{o==null||o(e),v(`Today's energy is ${e}.`)},children:e},e)),j=L??"The day's shape follows what you declare here.";else if(n){const e=A(n.task.id),i=I.get(n.task.id)??0,t=$({task:n.task,dodged:i});b=[a.jsx(c,{tone:"primary",note:e?"takes the wax back off":"marks it done in the ledger",title:e?"Lift the seal on this step":"Sign this step off",onPress:F,children:e?"Lift the seal":"Sign it off"},"sign"),a.jsx(c,{note:"walk to the road it belongs to",title:`Open ${n.quest.title}`,onPress:()=>N==null?void 0:N(n.quest.id),children:"The road"},"road")],S&&b.push(a.jsx(c,{note:"not today · out of my hands · I don't understand it",title:"Give this step a verdict",onPress:s=>S(s,n.quest.id,n.task.id),children:"Verdicts"},"verdict")),t&&T&&b.push(a.jsx(c,{note:"decide there what to do with it",title:f.press,onPress:()=>T(n.task.id),children:f.press},"gatehouse")),j=L??(t?`${f.line(i)}${T?"":` ${f.where}`}`:"Reading is above; every hand this step has is down here.")}else b=[a.jsx(c,{note:"the whole day on one page, hours drawn in",title:"Open the War Table",onPress:()=>u==null?void 0:u(),disabled:!u,children:"The War Table"},"wartable"),a.jsx(c,{note:"re-plan every open step into winnable days",title:"Reoptimize",onPress:()=>{var e;v(((e=w==null?void 0:w())==null?void 0:e.line)??"Re-planned. The day above is the new one.")},disabled:!w,children:"⟳ Reoptimize"},"reoptimize")],j=L??"Tap a step above to aim it — then act from down here.";let z=null;return(l==null?void 0:l.kind)==="energy"?z=a.jsxs("div",{className:"lay-battleplan-aimed",children:[a.jsx("span",{className:"lay-battleplan-aimed-label",children:"Today's energy"}),a.jsx("span",{className:"lay-battleplan-aimed-title",children:r}),a.jsx("button",{type:"button",className:"lay-battleplan-release",onClick:M,"aria-label":"Leave the energy alone",title:"Leave the energy alone",children:"×"})]}):n&&(z=a.jsxs("div",{className:"lay-battleplan-aimed",children:[a.jsx("span",{className:"lay-battleplan-aimed-dot",style:{background:((R=n.epic)==null?void 0:R.accent)??"var(--gold)"},"aria-hidden":"true"}),a.jsx("span",{className:"lay-battleplan-aimed-title",children:n.task.title}),a.jsx("button",{type:"button",className:"lay-battleplan-release",onClick:M,"aria-label":`Let ${n.task.title} go`,title:"Let this step go",children:"×"})]})),a.jsxs("div",{className:"lay-battleplan-c",children:[a.jsx("style",{children:oa}),a.jsx(U,{onClose:C,name:"the battle plan"}),a.jsx(Y,{rail:a.jsxs(a.Fragment,{children:[z,a.jsx(aa,{note:j,children:b})]}),children:a.jsxs("div",{className:"lay-battleplan-page",onClick:B,children:[a.jsxs("header",{className:"lay-battleplan-head",children:[a.jsx("h2",{className:"lay-battleplan-date",children:O}),a.jsxs("p",{className:"lay-battleplan-claim",children:["A winnable day, nothing more.",a.jsxs("span",{className:"lay-battleplan-load",title:Z,children:["~",P(_)," planned"]})]})]}),a.jsxs("button",{type:"button",className:"lay-battleplan-aim lay-battleplan-energy-aim","aria-pressed":(l==null?void 0:l.kind)==="energy",title:"Choose today's energy: the three levels stand in the row of presses below.",onClick:()=>x({kind:"energy"}),children:[a.jsxs("span",{className:"lay-battleplan-aim-body",children:[a.jsx("span",{className:"lay-battleplan-aim-title",children:"Today’s energy"}),a.jsxs("span",{className:"lay-battleplan-aim-meta",children:[r," · ",H(r)]})]}),a.jsx("span",{className:"lay-battleplan-chev","aria-hidden":"true",children:"›"})]}),h.length===0?a.jsx(K,{children:"Nothing stands on today’s plan yet. Reoptimize, in the rail below, fills it from the open roads."}):a.jsx("ul",{className:"lay-battleplan-steps",children:h.map(({epic:e,quest:i,task:t})=>{const s=A(t.id),d=$({task:t,dodged:I.get(t.id)??0}),m=(l==null?void 0:l.kind)==="step"&&l.id===t.id;return a.jsx("li",{className:"lay-battleplan-step",children:a.jsxs("button",{type:"button",className:"lay-battleplan-aim","aria-pressed":m,"data-sealed":s?"true":"false",title:`Aim at ${t.title} — its hands appear in the rail`,onClick:()=>x({kind:"step",id:t.id}),children:[a.jsx("span",{className:"lay-battleplan-ring","data-sealed":s?"true":"false","aria-hidden":"true"}),a.jsxs("span",{className:"lay-battleplan-aim-body",children:[a.jsxs("span",{className:"lay-battleplan-aim-title",children:[s&&a.jsx("span",{className:"lay-battleplan-sr",children:"Sealed. "}),d&&a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"lay-battleplan-sr",children:[f.chip,". "]}),a.jsx(ia,{className:"lay-battleplan-bellmark"})," "]}),t.title]}),a.jsxs("span",{className:"lay-battleplan-aim-meta",children:[a.jsx("span",{className:"lay-battleplan-dot",style:{background:(e==null?void 0:e.accent)??"var(--gold)"},"aria-hidden":"true"}),i!=null&&i.title?`${i.title} · `:"",sa[t.effort]??"Medium"," · ",P(J(t)),X(t)?a.jsxs("span",{children:[" · ",q(t)]}):t.due?a.jsxs("span",{className:t.hardDue?"lay-battleplan-hard":void 0,children:[" · ",t.hardDue?"⚑ ":"","due ",Q(t.due)]}):null]})]}),a.jsx("span",{className:"lay-battleplan-chev","aria-hidden":"true",children:"›"})]})},t.id)})})]})})]})}const oa=`
.lay-battleplan-c {
  position: relative;
  display: flex;
  flex-direction: column;
  /* IT IS SIZED TO THE SLOT IT IS ACTUALLY GIVEN, NOT TO THE VIEWPORT. This
     renders in the .study-right slot — a flex child of .study-wrap, which is
     inset 0 with padding 5rem 2rem 2rem and align-items center. A 100dvh child
     of a box that tall overflows by its parent's own padding, and centring
     splits the overflow evenly: the close and the sticky rail — the entire
     acting half of a layout whose whole thesis is "acting is below" — each land
     outside the visible box. The 7.5rem is the shipped .study-card's own
     number, so this card is bounded exactly as the one it replaces.
     dvh AND NEVER vh — the first adversarial finding. Inside the box nothing is
     measured against the screen at all: the rail sizes itself and the page takes
     what is left, so nothing is re-derived when Safari's toolbars move. */
  height: 100%;
  max-height: calc(100dvh - 7.5rem);
  /* the Zone Contract's rail width, the same clamp .study-right carries —
     without it the card is shrink-to-fit against whatever the flex row leaves */
  width: clamp(300px, 23vw, 420px);
  overflow: hidden;
  background: var(--parchment, #1c1710);
  color: var(--ink, #e9dcc0);
}
/* Under 1100px .study-wrap becomes a column and hands its cards
   min(640px, 94vw). This card takes the same width there, so replacing
   .study-right never narrows the day to a desktop rail on a phone. */
@media (max-width: 1100px) {
  .lay-battleplan-c {
    width: min(640px, 94vw);
  }
}
.lay-battleplan-c .lay-close {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 6px);
  right: 6px;
  z-index: 4;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border, #3d3320);
  background: rgba(28, 23, 16, 0.85);
  color: var(--ink, #e9dcc0);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}
.lay-battleplan-c .lay-waterline {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
}
/* THE PAGE ABOVE THE WATERLINE — the surface's ONE scroller. Nothing is fixed
   over it, so nothing can be trapped beneath anything. */
.lay-battleplan-c .lay-above {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
.lay-battleplan-c .lay-battleplan-page {
  padding-bottom: 12px;
}
.lay-battleplan-c .lay-battleplan-head {
  padding: calc(env(safe-area-inset-top, 0px) + 14px) 58px 12px 14px;
}
.lay-battleplan-c .lay-battleplan-date {
  margin: 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 24px;
  line-height: 1.15;
  color: var(--gold-bright, #f4c95d);
}
.lay-battleplan-c .lay-battleplan-claim {
  margin: 6px 0 0;
  font-family: 'IM Fell English', Georgia, serif;
  font-style: italic;
  font-size: 16px;
  color: var(--ink, #e9dcc0);
}
.lay-battleplan-c .lay-battleplan-load {
  display: inline-block;
  margin-left: 8px;
  font-style: normal;
  font-family: inherit;
  font-size: 13px;
  color: var(--ink-dim, #a8987a);
}
/* THE AIM — one shape for a step and for the energy line, because they do the
   same thing: they point, and the rail acts. 56px of row so the target clears
   44pt with room for the finger's own slop. */
.lay-battleplan-c .lay-battleplan-aim {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 56px;
  padding: 10px 12px;
  text-align: left;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
  border-top: 1px solid var(--border, #3d3320);
  cursor: pointer;
}
.lay-battleplan-c .lay-battleplan-aim[aria-pressed='true'] {
  background: rgba(217, 164, 65, 0.16);
  box-shadow: inset 3px 0 0 var(--gold-bright, #f4c95d);
}
.lay-battleplan-c .lay-battleplan-aim[data-sealed='true'] .lay-battleplan-aim-title {
  color: var(--ink-dim, #a8987a);
  text-decoration: line-through;
  text-decoration-color: rgba(168, 152, 122, 0.6);
}
.lay-battleplan-c .lay-battleplan-aim-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1 1 auto;
  min-width: 0;
}
/* D497 = B: the drawn bell before a title the Gatehouse asks about */
.lay-battleplan-c .lay-battleplan-bellmark { vertical-align: -2px; font-size: 15px; color: var(--ink, #e9dcc0); }
.lay-battleplan-c .lay-battleplan-aim-title {
  font-size: 16px;
  line-height: 1.25;
  color: var(--ink, #e9dcc0);
}
/* Wrapping, never truncating: a step's title is the one thing on this surface
   the knight cannot look up somewhere else. */
.lay-battleplan-c .lay-battleplan-aim-meta {
  font-size: 13px;
  line-height: 1.3;
  color: var(--ink-dim, #a8987a);
}
.lay-battleplan-c .lay-battleplan-hard {
  color: var(--gold-bright, #f4c95d);
}
.lay-battleplan-c .lay-battleplan-dot,
.lay-battleplan-c .lay-battleplan-aimed-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
}
.lay-battleplan-c .lay-battleplan-ring {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--ink-dim, #a8987a);
  align-self: flex-start;
  margin-top: 3px;
}
.lay-battleplan-c .lay-battleplan-ring[data-sealed='true'] {
  background: var(--gold, #d9a441);
  border-color: var(--gold-bright, #f4c95d);
}
.lay-battleplan-c .lay-battleplan-chev {
  flex: 0 0 auto;
  color: var(--ink-dim, #a8987a);
  font-size: 20px;
  line-height: 1;
}
.lay-battleplan-c .lay-battleplan-steps {
  margin: 0;
  padding: 0;
  list-style: none;
}
.lay-battleplan-c .lay-battleplan-step {
  list-style: none;
}
.lay-battleplan-c .lay-nothing {
  margin: 0;
  padding: 22px 16px 26px;
  font-size: 16px;
  line-height: 1.45;
  color: var(--ink-dim, #a8987a);
  border-top: 1px solid var(--border, #3d3320);
}
.lay-battleplan-c .lay-battleplan-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
/* BELOW THE WATERLINE. The aimed head and the rail are one block and both are
   in normal flow at the end of the flex column — this is the repair for the two
   findings about trapped content, and the reason there is no z-index war. */
.lay-battleplan-c .lay-battleplan-aimed {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 6px 8px 14px;
  background: rgba(217, 164, 65, 0.16);
  border-top: 1px solid var(--gold, #d9a441);
}
.lay-battleplan-c .lay-battleplan-aimed-label {
  font-size: 13px;
  color: var(--ink-dim, #a8987a);
}
.lay-battleplan-c .lay-battleplan-aimed-title {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 16px;
  line-height: 1.25;
  color: var(--gold-bright, #f4c95d);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.lay-battleplan-c .lay-battleplan-release {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border, #3d3320);
  background: transparent;
  color: var(--ink, #e9dcc0);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}
.lay-battleplan-c .lay-rail {
  flex: 0 0 auto;
  position: sticky;
  bottom: 0;
  z-index: 2;
  background: var(--parchment-raised, #241d13);
  border-top: 1px solid var(--border, #3d3320);
  box-shadow: 0 -10px 24px rgba(0, 0, 0, 0.45);
  padding: 8px 10px calc(8px + env(safe-area-inset-bottom, 0px));
}
.lay-battleplan-c .lay-rail-acts {
  display: flex;
  gap: 8px;
}
.lay-battleplan-c .lay-act {
  flex: 1 1 0;
  min-width: 44px;
  min-height: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 8px 6px;
  border-radius: 12px;
  border: 1px solid var(--border, #3d3320);
  background: rgba(233, 220, 192, 0.06);
  color: var(--ink, #e9dcc0);
  font: inherit;
  cursor: pointer;
}
.lay-battleplan-c .lay-act[disabled] {
  opacity: 0.45;
  cursor: default;
}
.lay-battleplan-c .lay-act-word {
  font-size: 15px;
  font-weight: 600;
  text-align: center;
}
/* THE TOOLTIP LAW'S TOUCH HOME — the plain meaning rides permanently under the
   verb, because touch has no hover and iOS steals the long press. */
.lay-battleplan-c .lay-act-note {
  font-size: 12px;
  line-height: 1.2;
  text-align: center;
  color: var(--ink-dim, #a8987a);
}
/* The primary act is the rail's first and widest cell — it carries half again
   the width of its neighbours, which is what "widest" has to mean on 393pt. */
.lay-battleplan-c .lay-act-primary {
  flex: 1.6 1 0;
  background: linear-gradient(180deg, var(--gold-bright, #f4c95d), var(--gold, #d9a441));
  border-color: var(--gold-bright, #f4c95d);
  color: #241a06;
}
/* Solid, never an alpha — opacity is part of contrast, and this realm has
   already shipped a 5.56:1 colour that measured 3.69:1 once its own alpha
   applied. */
.lay-battleplan-c .lay-act-primary .lay-act-note {
  color: #33260c;
}
.lay-battleplan-c .lay-rail-note {
  margin: 8px 2px 0;
  font-size: 13px;
  line-height: 1.35;
  text-align: center;
  color: var(--ink-dim, #a8987a);
}
@media (prefers-reduced-motion: reduce) {
  .lay-battleplan-c * { transition: none !important; animation: none !important; }
}
`;export{ha as default};
