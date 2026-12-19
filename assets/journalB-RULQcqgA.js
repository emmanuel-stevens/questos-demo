import{j as a,a as t}from"./styles-e--O-Odg.js";import{M as Ge,F as ie}from"./journalWords-CcAXIpLt.js";import{ht as $e,hu as Ke,hv as se,O as de,hx as E,hy as qe,hz as C,hA as De,a as We,g1 as ce,hC as Be,hD as L,hE as F,gc as Ce,g0 as Pe,g4 as Me,fM as P,aG as _e,hF as Ue,hK as Je}from"./index-Brzo-frb.js";function he(u,p){const d=t.useRef(null);return t.useEffect(()=>{const r=d.current;r&&(r.style.height="auto",r.style.height=`${Math.min(r.scrollHeight,p)}px`)},[u,p]),d}function ue({open:u,onToggle:p,label:d,children:r}){return a.jsxs("section",{className:`lay-journal-fold ${u?"is-open":""}`,children:[a.jsxs("button",{type:"button",className:"lay-journal-fold-head","aria-expanded":u,onClick:p,children:[a.jsx("span",{className:"lay-journal-fold-label",children:d}),a.jsx("span",{className:"lay-journal-fold-chev","aria-hidden":"true",children:u?"⌄":"›"})]}),u&&a.jsx("div",{className:"lay-journal-fold-body",children:r})]})}function Ye({sheetYields:u=!1,epics:p=[],meta:d={},today:r,face:v,onSave:H,onSaveJournal:A,onSaveMorning:j,onClose:m}){const i=t.useRef(typeof localStorage>"u"?null:Ke(localStorage,r,{meta:d,face:(v??(se()?"evening":"day"))==="morning"?"morning":"day"})).current,s=(i==null?void 0:i.carried)??null,[y,ge]=t.useState(()=>v??(se()?"evening":"day"));t.useEffect(()=>{v&&ge(v)},[v]);const x=y==="evening",[pe,fe]=t.useState("rest"),g=de(d.reckonings).find(e=>e.date===r),[k,ye]=t.useState((i==null?void 0:i.line)??(g==null?void 0:g.line)??""),[w,xe]=t.useState(!1),M=de(d.journal),n=M.find(e=>e.date===r),[c,G]=t.useState((i==null?void 0:i.page)??E(n==null?void 0:n.text,s,"page")),[_,U]=t.useState(!1),$=t.useRef((i==null?void 0:i.page)!=null),[h,K]=t.useState((i==null?void 0:i.morning)??E(n==null?void 0:n.morning,s,"morning")),[je,J]=t.useState(!1),q=t.useRef((i==null?void 0:i.morning)!=null),[z,we]=t.useState(!0),[be,ve]=t.useState(!1),[ke,Ne]=t.useState(!1);t.useEffect(()=>{!$.current&&n&&G(E(n.text,s,"page")),!q.current&&(n!=null&&n.morning)&&K(E(n.morning,s,"morning"))},[n,s]),t.useEffect(()=>{const e=o=>o.key==="Escape"&&!w&&(m==null?void 0:m());return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[m,w]);const[D,Te]=t.useState(0);t.useEffect(()=>{const e=typeof window>"u"?null:window.visualViewport;if(!e)return;const o=()=>{const f=Math.max(0,window.innerHeight-e.height-e.offsetTop);Te(f>120?Math.round(f):0)};return o(),e.addEventListener("resize",o),e.addEventListener("scroll",o),()=>{e.removeEventListener("resize",o),e.removeEventListener("scroll",o)}},[]);const Y=(g==null?void 0:g.line)??"";t.useEffect(()=>{if(w)return;const e=qe({page:c,morning:h,line:k},{page:n==null?void 0:n.text,morning:n==null?void 0:n.morning,line:Y});try{e?localStorage.setItem(C,JSON.stringify({date:r,line:k,page:c,morning:h,carried:De(s,{page:c,morning:h})})):localStorage.removeItem(C)}catch{}},[c,h,k,w,r,n,Y,s]);const{planned:N,sealed:R,missed:Q,beyond:b}=t.useMemo(()=>{var te;const e=new Map;p.forEach(l=>l.quests.forEach(re=>re.tasks.forEach(oe=>e.set(oe.id,{epic:l,quest:re,task:oe}))));const o=((te=d.dayPlan)==null?void 0:te.date)===r?d.dayPlan.taskIds.filter(l=>e.has(l)):[...e.values()].filter(({task:l})=>l.status!=="done"&&(l.scheduled??l.due)===r).map(({task:l})=>l.id),f=[...e.values()].filter(({task:l})=>l.completedAt&&We(l.completedAt)===r),I=new Set(f.map(({task:l})=>l.id));return{planned:o.map(l=>e.get(l)),sealed:o.filter(l=>I.has(l)).map(l=>e.get(l)),missed:o.filter(l=>!I.has(l)).map(l=>e.get(l)),beyond:f.filter(({task:l})=>!o.includes(l.id))}},[p,d,r]),ze=R.length+b.length,V=e=>Ue(e),X=M.filter(e=>e.date!==r&&((e.text??"").trim()||(e.morning??"").trim())).sort((e,o)=>e.date<o.date?1:-1).slice(0,14),Re=()=>{const e=c.trim();return e!==""||n?e:void 0},Oe=()=>{H==null||H({date:r,plannedIds:N.map(({task:e})=>e.id),sealedIds:R.map(({task:e})=>e.id),missedIds:Q.map(({task:e})=>e.id),beyondIds:b.map(({task:e})=>e.id),energy:Je(d),line:k.trim()},Re());try{localStorage.removeItem(C)}catch{}xe(!0),setTimeout(()=>m==null?void 0:m(),2200)},Z=((n==null?void 0:n.text)??"").trim(),O=c.trim()!==Z,ee=!O&&Z!=="",Se=()=>{O&&(A==null||A(r,c.trim()),U(!0),setTimeout(()=>U(!1),1400))},T=((n==null?void 0:n.morning)??"").trim(),S=h.trim()!==T,ae=!S&&T!=="",Ie=()=>{S&&(j==null||j(r,h.trim()),J(!0),setTimeout(()=>J(!1),1400))},Ee=D>0?150:240,ne=he(c,Ee),Le=he(h,D>0?170:260),Fe=y==="morning"?Ge:x?"The Evening Reflection":"The Journal",He=y==="morning"?"Empty the head before the day begins. Tonight’s Reflection quotes your words into the chronicle exactly as written — your voice, untouched.":x?"One minute of truth, then the lamp goes out. What remains is not debt — it is tomorrow’s road.":"The day in your own hand — what happened, what it meant, what tomorrow should know.",Ae=N.length===0&&b.length===0,W=({epic:e,task:o},f,I)=>a.jsxs("li",{className:`lay-journal-row ${f==="✓"?"is-sealed":""}`,children:[a.jsx("span",{className:"lay-journal-mark","aria-hidden":"true",children:f}),a.jsx("i",{className:"lay-journal-accent",style:{background:e.accent},"aria-hidden":"true"}),a.jsxs("span",{className:"lay-journal-row-text",children:[a.jsx("span",{className:"lay-journal-row-title",children:o.title}),a.jsx("span",{className:"lay-journal-row-word",children:I})]})]},o.id),le=T!==""&&y!=="morning"&&a.jsx(ue,{open:be,onToggle:()=>ve(e=>!e),label:"The morning’s words",children:a.jsx("blockquote",{className:"lay-journal-quote",children:T})}),B=a.jsx(ue,{open:ke,onToggle:()=>Ne(e=>!e),label:"Earlier pages",children:X.length===0?a.jsx(ce,{children:"No earlier pages yet. Today’s is the first — and every one after it is kept here."}):X.map(e=>a.jsxs("div",{className:"lay-journal-past",children:[a.jsx("div",{className:"lay-journal-past-date",children:V(e.date)}),(e.morning??"").trim()!==""&&a.jsxs("p",{className:"lay-journal-past-text is-morning",children:["☀ ",e.morning]}),(e.text??"").trim()!==""&&a.jsx("p",{className:"lay-journal-past-text",children:e.text})]},e.date))});return y==="morning"&&!w?a.jsx(Be,{phone:!0,epics:p,meta:d,today:r,morning:h,onMorning:e=>{q.current=!0,K(e)},savedMorning:T,onKeep:(e,o)=>j==null?void 0:j(e,o),onClose:m,fieldId:"lay-jnb-morning",mark:L(h,n==null?void 0:n.morning,s,"morning")?a.jsx(F,{carried:s}):null}):w?a.jsxs("div",{className:"lay-journal lay-journal-ember",children:[a.jsx("style",{children:me}),a.jsxs("div",{className:"lay-journal-ember-inner",children:[a.jsx("div",{className:"lay-journal-ember-flame",children:"🌙"}),a.jsx("div",{className:"lay-journal-ember-line",children:"The lamp is out. The day is closed."})]})]}):a.jsxs("div",{className:"lay-journal",role:"dialog","aria-modal":"true","aria-label":"The Journal",style:{"--lay-journal-keyboard":`${D}px`},children:[a.jsx("style",{children:me}),a.jsxs(Ce,{stop:pe,onStop:fe,yielded:u,label:"The Journal",children:[a.jsxs("div",{className:"lay-journal-lip",children:[a.jsxs("div",{className:"lay-journal-head",children:[a.jsxs("div",{className:"lay-journal-names",children:[a.jsx("div",{className:"lay-journal-kicker",children:Fe}),a.jsx("h2",{className:"lay-journal-date",children:V(r)})]}),a.jsx(Pe,{onClose:m,name:"the journal"})]}),a.jsx("p",{className:"lay-journal-framing",children:He}),x&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"lay-journal-tally",children:[a.jsxs("span",{className:"lay-journal-tally-count",children:[ze," sealed today"]}),a.jsxs("span",{className:"lay-journal-tally-say",children:[N.length===0?"no orders were posted this morning":`${R.length} of the morning’s ${N.length}`,N.length>0&&b.length>0?`, ${b.length} beyond the plan`:""]})]}),a.jsxs("button",{type:"button",className:"lay-journal-list-toggle","aria-expanded":z,onClick:()=>we(e=>!e),children:[a.jsx("span",{children:z?"Hide the day’s work":"Show the day’s work"}),a.jsx("span",{"aria-hidden":"true",children:z?"⌄":"›"})]})]})]}),a.jsx("div",{className:"lay-journal-page",children:x?a.jsxs(a.Fragment,{children:[z&&(Ae?a.jsx(ce,{children:"Nothing was posted this morning and nothing has been sealed yet today. The honest line below is still worth writing."}):a.jsxs("ul",{className:"lay-journal-list",children:[R.map(e=>W(e,"✓","sealed")),Q.map(e=>W(e,"○","still open")),b.map(e=>W(e,"＋","beyond the plan"))]})),a.jsx("label",{className:"lay-journal-label",htmlFor:"lay-journal-line",children:"One honest line"}),a.jsx("input",{id:"lay-journal-line",className:"lay-journal-line",value:k,onChange:e=>ye(e.target.value),placeholder:"Why the day went as it did…",maxLength:200}),a.jsx("label",{className:"lay-journal-label",htmlFor:"lay-journal-page",children:"Anything else on your mind?"}),L(c,n==null?void 0:n.text,s,"page")&&a.jsx(F,{carried:s}),a.jsx("textarea",{id:"lay-journal-page",ref:ne,className:`lay-journal-text${_?" is-glowing":""}`,value:c,onChange:e=>{$.current=!0,G(e.target.value)},placeholder:ie,rows:3}),le,B]}):y==="morning"?a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"lay-journal-label",htmlFor:"lay-journal-morning",children:"What’s in there this morning?"}),L(h,n==null?void 0:n.morning,s,"morning")&&a.jsx(F,{carried:s}),a.jsx("textarea",{id:"lay-journal-morning",ref:Le,className:`lay-journal-text${je?" is-glowing":""}`,value:h,onChange:e=>{q.current=!0,K(e.target.value)},placeholder:"Everything, in any order — worries, plans, fragments. Nobody grades a brain dump.",rows:5}),a.jsx("p",{className:"lay-journal-hint",children:"Writing this pays Discipline and Communication once for the day. There is no streak — a quiet morning costs nothing."}),B]}):a.jsxs(a.Fragment,{children:[le,a.jsx("label",{className:"lay-journal-label",htmlFor:"lay-journal-day",children:"Anything on your mind?"}),L(c,n==null?void 0:n.text,s,"page")&&a.jsx(F,{carried:s}),a.jsx("textarea",{id:"lay-journal-day",ref:ne,className:`lay-journal-text${_?" is-glowing":""}`,value:c,onChange:e=>{$.current=!0,G(e.target.value)},placeholder:ie,rows:5}),a.jsx("p",{className:"lay-journal-hint",children:"The evening reflection — the look back at what you planned against what you finished — opens here once evening comes."}),B]})}),a.jsx(Me,{note:x&&g?`You reflected earlier tonight${g.line?` — “${g.line}”`:""}. Snuffing again rewrites the record.`:null,children:y==="morning"?a.jsx(P,{tone:"primary",onPress:Ie,disabled:!S,title:"Keep the morning page — tonight's Reflection quotes it verbatim",note:ae?"on the desk — tonight’s Reflection will quote it":S?"keep these words for tonight’s Reflection":"write a word first",children:ae?"✒ Kept — the morning is on the page":"Keep the morning page"}):a.jsxs(a.Fragment,{children:[a.jsx(P,{tone:x?"plain":"primary",onPress:Se,disabled:!O,title:_e.keepPage,note:ee?"on the desk — the day is still open":O?"keep the words, the day stays open":"nothing new to keep yet",children:ee?"✒ Inked — the page is on the desk":"Ink the page"}),x&&a.jsx(P,{tone:"primary",onPress:Oe,title:"Save the reflection and the page together, and close the day",note:"seals the record and the page, and closes the day",children:"🪔 Snuff the lamp"})]})})]})]})}const me=`
/* THE THESIS, IN THREE RULES. The wrapper covers the screen so the sheet can be
   positioned against it, and takes NO presses — the painted doors above the
   drawer's edge stay live, which is the whole of variant B's claim. Only the
   sheet itself is pressable. */
.lay-journal {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: none;
  --lay-journal-foot: 0px;
  --lay-journal-clear: calc(
    var(--lay-journal-foot) + var(--lay-journal-keyboard, 0px) + env(safe-area-inset-bottom, 0px)
  );
}
.lay-journal .lay-sheet { pointer-events: auto; }
/* THE SCROLLER IS THE SHEET'S BODY, and it is a COLUMN so the act bar actually
   lands on the drawer's floor. "position: sticky" only lifts a box that would
   otherwise fall BELOW the bottom line; on the day and morning faces the whole
   page is shorter than the scrollport, so a plain block body left the rail
   sitting wherever the text ended — roughly 110px of empty drawer beneath the
   one act that closes the day. As a flex column the page grows to fill
   (flex: 1 0 auto) and pushes the rail down; a long page still overflows and
   the rail sticks. The lip and the rail are pinned "0 0 auto" because a
   scrolling flex column with negative free space would otherwise SHRINK them
   and clip their own contents. */
.lay-journal .lay-sheet-body {
  display: flex;
  flex-direction: column;
  padding-bottom: calc(var(--lay-journal-clear) + 8px);
}
.lay-journal .lay-rail { flex: 0 0 auto; bottom: var(--lay-journal-clear); }

/* ---- the lip: fixed within the sheet, hideable by nothing ---- */
.lay-journal-lip {
  flex: 0 0 auto;
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 0.3rem 0.9rem 0.5rem;
  background: var(--parchment-raised);
  border-bottom: 1px solid var(--border);
}
.lay-journal-head {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  min-height: 44px;
}
.lay-journal-names { flex: 1; min-width: 0; }
.lay-journal-kicker {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
}
.lay-journal-date {
  margin: 0.1rem 0 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 19px;
  line-height: 1.2;
  color: var(--gold-bright);
  overflow-wrap: anywhere;
}
.lay-journal-framing {
  margin: 0.35rem 0 0;
  font-size: 13px;
  line-height: 1.35;
  font-style: italic;
  color: var(--ink-dim);
}

.lay-journal-tally {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.5rem;
}
.lay-journal-tally-count {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 19px;
  color: var(--gold-bright);
}
.lay-journal-tally-say {
  font-size: 15px;
  line-height: 1.3;
  color: var(--ink);
}
.lay-journal-list-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 44px;
  margin-top: 0.15rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink-dim);
  font-family: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

/* ---- the page: the scroller's growing middle ---- */
/* "1 0 auto" and not "1 1 auto": it must GROW to push the rail onto the floor
   when the words are few, and it must never shrink below its own text when
   they are many. */
.lay-journal-page { flex: 1 0 auto; padding: 0.6rem 0.9rem 0; }

.lay-journal-list { margin: 0 0 0.7rem; padding: 0; list-style: none; }
.lay-journal-row {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--border);
}
.lay-journal-mark {
  flex: 0 0 auto;
  width: 18px;
  font-size: 15px;
  line-height: 1.3;
  color: var(--ink-dim);
}
.lay-journal-row.is-sealed .lay-journal-mark { color: var(--green-bright); }
.lay-journal-accent {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  margin-top: 0.45rem;
  border-radius: 50%;
}
.lay-journal-row-text { flex: 1 1 auto; min-width: 0; }
/* 16px and it WRAPS. A clipped title is a step the knight cannot identify. */
.lay-journal-row-title {
  display: block;
  font-size: 16px;
  line-height: 1.25;
  color: var(--ink);
  overflow-wrap: anywhere;
}
.lay-journal-row-word {
  display: block;
  margin-top: 0.1rem;
  font-size: 13px;
  color: var(--ink-dim);
}

.lay-journal-label {
  display: block;
  margin: 0.7rem 0 0.25rem;
  font-size: 13px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-dim);
}
/* 16px on everything that takes typed text — below it iOS zooms the page and
   never zooms back, which would break the drawer's measured edge outright. */
.lay-journal-line,
.lay-journal-text {
  width: 100%;
  font-family: inherit;
  font-size: 16px;
  color: var(--ink);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--border);
  border-radius: 6px;
}
.lay-journal-line { min-height: 44px; padding: 0.5rem 0.65rem; }
.lay-journal-text {
  padding: 0.5rem 0.65rem;
  line-height: 1.4;
  resize: none;
  overflow-y: auto;
  max-height: 45dvh;
}
.lay-journal-line:focus,
.lay-journal-text:focus {
  outline: 2px solid var(--gold);
  outline-offset: 1px;
}
.lay-journal-text.is-glowing {
  border-color: var(--gold);
  box-shadow: 0 0 12px rgba(217, 164, 65, 0.45);
}
.lay-journal-hint {
  margin: 0.4rem 0 0.2rem;
  font-size: 13px;
  line-height: 1.35;
  font-style: italic;
  color: var(--ink-dim);
}

/* ---- the folds: disclosure, never concealment ---- */
.lay-journal-fold { border-top: 1px solid var(--border); }
.lay-journal-fold:first-of-type { margin-top: 0.8rem; }
.lay-journal-fold-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  min-height: 48px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  font-family: inherit;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
}
.lay-journal-fold.is-open .lay-journal-fold-label { color: var(--gold-bright); }
.lay-journal-fold-chev { color: var(--ink-dim); font-size: 18px; }
.lay-journal-fold-body { padding-bottom: 0.7rem; }

.lay-journal-quote {
  margin: 0;
  padding-left: 0.7rem;
  border-left: 2px solid var(--border);
  font-size: 15px;
  line-height: 1.45;
  color: var(--ink-dim);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.lay-journal-past { padding: 0.4rem 0; border-bottom: 1px solid var(--border); }
.lay-journal-past-date {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--gold);
}
.lay-journal-past-text {
  margin: 0.2rem 0 0;
  font-size: 15px;
  line-height: 1.4;
  color: var(--ink-dim);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.lay-journal-past-text.is-morning { color: var(--ink); }

/* ---- the ember ---- */
.lay-journal-ember {
  pointer-events: auto;
  display: grid;
  place-items: center;
  background: rgba(6, 5, 3, 0.94);
}
.lay-journal-ember-inner { text-align: center; padding: 0 1.5rem; }
.lay-journal-ember-flame { font-size: 48px; }
.lay-journal-ember-line {
  margin-top: 0.8rem;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 17px;
  line-height: 1.4;
  color: var(--gold);
}

@media (prefers-reduced-motion: reduce) {
  .lay-journal-text.is-glowing { box-shadow: none; }
}
`;function Ze(u){return a.jsx($e,{children:a.jsx(Ye,{...u})})}export{Ze as default};
