import{r as o,j as e}from"./styles-DZxd1L5p.js";import{ew as ae,ex as te,ey as ne,aE as w,bS as k,bT as j,bW as p,by as s,bV as le,ez as oe,eA as re,eB as ie,eC as se}from"./index-DOXPhGzF.js";const ce=["The phone rests in another room.","No games — not on phone, console, or this machine.","Notifications are silenced.","One task. This one."],M=["The road","Beside the work"];function pe({entry:l,onSnuff:m,onForged:g}){const[E,F]=o.useState(null),[,G]=o.useState(0),[f,x]=o.useState("vow"),[T,B]=o.useState(0),[S,I]=o.useState([]),[K,$]=o.useState(()=>new Set),[z,V]=o.useState(null),[R,W]=o.useState(null),O=o.useRef(!1),{focusUrl:U,focusSet:q,setFocus:Q,release:C}=ae(),A=a=>{C(),m==null||m(a)},X=a=>{C(),g==null||g(a)},c=(l==null?void 0:l.task)??null,r=(l==null?void 0:l.quest)??null,i=(l==null?void 0:l.epic)??null,n=E!==null;o.useEffect(()=>{if(!n)return;const a=setInterval(()=>G(t=>t+1),1e3);return()=>clearInterval(a)},[n]);const H=n||f==="map";o.useEffect(()=>{!H||!(l!=null&&l.task)||O.current||(O.current=!0,te("/api/commonplace").then(a=>a.json()).then(a=>I(ne((a==null?void 0:a.captures)??[],l))).catch(()=>{}))},[H,l]);const y=n?Math.floor((Date.now()-E)/1e3):0,P=String(Math.floor(y/60)).padStart(2,"0"),L=String(y%60).padStart(2,"0"),h=ie(y),_=a=>se(a,r.id,{setKept:$,say:V,busy:W}),J=()=>{F(Date.now()),x("flame")},u=()=>A(h),Y=()=>X(h),d=()=>A(0),v=()=>x(n?"flame":"vow");o.useEffect(()=>{const a=t=>{t.key==="Escape"&&(f==="map"?v():n?u():d())};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)});const D=(c==null?void 0:c.title)??"",Z=D.length>60,ee=o.useMemo(()=>[i==null?void 0:i.title,r==null?void 0:r.title].filter(Boolean).join(" · "),[i,r]);if(!c||!r||!i)return e.jsxs("div",{className:"lay-candle-a",role:"dialog","aria-modal":"true","aria-label":w.focusSession,children:[e.jsx("style",{children:N}),e.jsx(k,{onClose:d,name:"the candle"}),e.jsxs("div",{className:"lay-candle-a-face",children:[e.jsx("div",{className:"lay-candle-a-light","aria-hidden":"true",children:"🕯️"}),e.jsxs(j,{children:["There is no step under this flame. Pick a step from the day's board and light the candle from there — ",e.jsx("b",{children:"nothing has been recorded"}),"."]}),e.jsx("div",{className:"lay-candle-a-dark"})]}),e.jsx(p,{children:e.jsx(s,{tone:"primary",onPress:d,note:"nothing is recorded",children:"Back to the day"})})]});if(f==="map"){const a=r.tasks??[];return e.jsxs("div",{className:"lay-candle-a lay-candle-a-mapface",style:{"--accent":i.accent},role:"dialog","aria-modal":"true","aria-label":"The road",children:[e.jsx("style",{children:N}),e.jsx(k,{onClose:v,name:"the road",kind:"panel"}),e.jsxs("header",{className:"lay-candle-a-maphead",children:[e.jsx("div",{className:"lay-candle-a-map-epic",children:i.title}),e.jsx("h2",{className:"lay-candle-a-map-quest",children:r.title}),n&&e.jsxs("p",{className:"lay-candle-a-still",children:["The candle is still lit — ",P,":",L," so far."]})]}),e.jsx(le,{index:T,total:M.length,onGo:B,labels:M}),e.jsxs("div",{className:"lay-candle-a-face",children:[T===0?a.length===0?e.jsx(j,{children:"This step stands alone on its road — there is nothing else on it yet."}):e.jsx("ul",{className:"lay-candle-a-steps",children:a.map(t=>{const b=t.id===c.id;return e.jsxs("li",{className:`lay-candle-a-step${t.status==="done"?" done":""}${b?" here":""}`,"aria-current":b?"step":void 0,children:[e.jsx("span",{className:"lay-candle-a-step-mark","aria-hidden":"true",children:t.status==="done"?"✓":b?"▶":"○"}),e.jsx("span",{className:"lay-candle-a-step-title",children:t.title})]},t.id)})}):S.length===0?e.jsx(j,{children:"Nothing in your Bookmarks touches this step yet. Scraps land here on their own once they share words with the work."}):e.jsxs("div",{className:"lay-candle-a-scraps",children:[e.jsx("p",{className:"lay-candle-a-scraps-note",children:"Keeping one inks it onto this road — that is a real use event, and it is how a scrap earns its patina."}),z&&e.jsx("p",{className:"lay-candle-a-scraps-note",role:"alert",children:z}),S.map(t=>e.jsxs("div",{className:"lay-candle-a-scrap",children:[e.jsx("p",{children:t.text.length>140?t.text.slice(0,138)+"…":t.text}),K.has(t.id)||oe(t,r.id)?e.jsx("span",{className:"lay-candle-a-scrap-kept",children:"✒ kept beside the work"}):e.jsx("button",{type:"button",className:"lay-candle-a-scrap-keep",disabled:R===t.id,onClick:()=>_(t.id),children:R===t.id?"Keeping…":"Keep beside the work"})]},t.id))]}),e.jsx("div",{className:"lay-candle-a-dark"})]}),e.jsx(p,{children:e.jsx(s,{tone:"primary",onPress:v,note:n?"the minutes kept counting":"nothing has started yet",children:n?"Back to the flame":"Back to the vow"})})]})}return e.jsxs("div",{className:`lay-candle-a${n?" lit":""}`,style:{"--accent":i.accent},role:"dialog","aria-modal":"true","aria-label":n?w.focusRunning:w.beforeFocus,children:[e.jsx("style",{children:N}),e.jsx(k,{onClose:n?u:d,name:"the candle"}),e.jsxs("div",{className:"lay-candle-a-face",children:[e.jsx("div",{className:"lay-candle-a-light","aria-hidden":"true",children:"🕯️"}),e.jsx("div",{className:"lay-candle-a-kicker",children:n?"The candle is lit":"Before you light it"}),e.jsx("h2",{className:`lay-candle-a-subject${Z?" long":""}`,children:D}),n?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lay-candle-a-count",role:"timer","aria-live":"off","aria-label":`${h} ${h===1?"minute":"minutes"} on this step`,children:[P,":",L]}),e.jsx("p",{className:"lay-candle-a-since",children:"since you lit it"})]}):e.jsx("ul",{className:"lay-candle-a-vows",children:ce.map(a=>e.jsx("li",{children:a},a))}),e.jsx(re,{focusUrl:U,focusSet:q,onSet:Q,place:"rail"}),e.jsx("div",{className:"lay-candle-a-dark"})]}),e.jsxs("button",{type:"button",className:"lay-candle-a-road",onClick:()=>x("map"),children:[e.jsx("span",{className:"lay-candle-a-road-name",children:ee}),e.jsx("span",{className:"lay-candle-a-road-chev","aria-hidden":"true",children:"›"})]}),n?e.jsxs(p,{children:[e.jsx(s,{tone:"primary",onPress:Y,note:"keeps the minutes and finishes the step",children:"Forged — mark it done"}),e.jsx(s,{onPress:u,note:"keeps the minutes, leaves the step open",children:"Snuff the candle"})]}):e.jsxs(p,{note:"Nothing is recorded until you light it.",children:[e.jsx(s,{tone:"primary",onPress:J,note:"the minutes start now",children:"Light the candle"}),e.jsx(s,{onPress:d,note:"nothing is recorded",children:"Not now"})]})]})}const N=`
.lay-candle-a, .lay-candle-a * { box-sizing: border-box; }

/* dvh AND NEVER vh: a moving Safari toolbar must not push the act rail — which
   holds the primary act — under the bottom of the glass. */
.lay-candle-a {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  height: 100dvh;
  z-index: 120;
  display: flex;
  flex-direction: column;
  /* the glow comes FROM the flame: the focal point sits on the light's own row */
  background: radial-gradient(ellipse at 50% 22%, rgba(58, 42, 18, 0.98), rgba(8, 6, 3, 0.995) 70%);
  color: var(--ink);
  font-family: Georgia, 'Times New Roman', serif;
  padding: max(0.75rem, env(safe-area-inset-top)) 1rem max(0.75rem, env(safe-area-inset-bottom));
  overflow: hidden;
}

.lay-candle-a .lay-close {
  position: absolute;
  top: max(0.25rem, env(safe-area-inset-top));
  right: 0.25rem;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  line-height: 1;
  background: none;
  border: none;
  color: var(--ink-dim);
  cursor: pointer;
}
.lay-candle-a .lay-close:hover { color: var(--gold-bright); }
/* X640: ON THE PHONE THE × CLEARS THE ROOM BAR. The thin bar (the room
   switcher, flush to the top, mobile book §13) paints over this surface's top,
   because this z-index lives inside the Study's stacking context and the bar's
   does not, so a × at the top stood under the Quarters' door and a press there
   opened the Quarters. It sits where the alarm mark does, under the bar
   (--room-top + the bar's 45px, as styles.css .alarm-mark). */
@media (max-width: 640px) {
  .lay-candle-a .lay-close { top: calc(var(--room-top, 0px) + 45px + 0.25rem); }
}

/* THE ONE SCROLLER. Every child inside it holds its natural height except the
   dark room, so nothing here is a percentage of anything. */
.lay-candle-a-face {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  /* clear of the 44px close */
  padding: 44px 0 0.5rem;
}

.lay-candle-a-light {
  flex: 0 0 auto;
  font-size: 40px;
  line-height: 1.1;
  text-shadow: 0 0 24px rgba(244, 201, 93, 0.55);
  animation: lay-candle-a-flicker 4s ease-in-out infinite;
}
@keyframes lay-candle-a-flicker {
  0%, 100% { opacity: 1; }
  45% { opacity: 0.86; }
  70% { opacity: 0.97; }
}
@media (prefers-reduced-motion: reduce) {
  .lay-candle-a-light { animation: none; }
}

.lay-candle-a-kicker {
  flex: 0 0 auto;
  margin-top: 0.35rem;
  font-size: 13px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
}

.lay-candle-a-subject {
  flex: 0 0 auto;
  margin: 0.6rem 0 0;
  max-width: 34ch;
  font-family: 'Cinzel', Georgia, serif;
  font-weight: 700;
  font-size: 22px;
  line-height: 1.25;
  color: var(--ink);
  overflow-wrap: anywhere;
  /* five lines, then an ellipsis — the map holds the rest of the road */
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.lay-candle-a-subject.long { font-size: 18px; }

.lay-candle-a-count {
  flex: 0 0 auto;
  margin-top: 0.9rem;
  font-family: 'Cinzel', Georgia, serif;
  font-weight: 700;
  font-size: min(56px, 14vw);
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}
.lay-candle-a-since {
  flex: 0 0 auto;
  margin: 0.35rem 0 0;
  font-size: 13px;
  color: var(--ink-dim);
}

.lay-candle-a-vows {
  flex: 0 0 auto;
  list-style: none;
  margin: 0.9rem 0 0;
  padding: 0;
  max-width: 34ch;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.lay-candle-a-vows li {
  font-size: 16px;
  line-height: 1.45;
  color: var(--ink);
  overflow-wrap: anywhere;
}

/* THE DARK ROOM — nothing, on purpose, and the only thing that collapses. */
.lay-candle-a-dark { flex: 1 1 0; min-height: 0; }

/* THE ROAD — one full-width door, lit at rest. Never a hover: touch has no
   hover, and this is chrome rather than a painted object. */
.lay-candle-a-road {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 56px;
  margin-bottom: 0.55rem;
  padding: 0.5rem 0.75rem;
  text-align: left;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 15px;
  line-height: 1.3;
  color: var(--ink);
  background: rgba(28, 23, 16, 0.72);
  border: 1px solid var(--gold);
  border-left: 4px solid var(--accent, var(--gold));
  border-radius: 10px;
  cursor: pointer;
}
.lay-candle-a-road-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lay-candle-a-road-chev { flex: 0 0 auto; color: var(--gold); font-size: 20px; }

/* THE RETURN. Stacked rather than side by side: two full sentences in one row
   on a 393pt phone arrive as three wrapped lines each. The act is FIRST and is
   the only filled control on the screen; the way out sits under it.
   THE PADDING SHORTHAND IS RESET, NOT PATCHED ON ONE EDGE. The shared .lay-rail
   ships padding 0.4rem 0.5rem calc(0.4rem + env(safe-area-inset-bottom, 0px)),
   plus a bar background and a gold top border. Overriding padding-top alone left
   the home-indicator inset applied TWICE — once at the root, once here, ~74px of
   dead glass under the primary act on a 393x852 phone — and inset the acts 8px
   per side from .lay-candle-a-road directly above them. The root owns the safe
   area; the rail sits flush on the flame's own ground. */
.lay-candle-a .lay-rail {
  flex: 0 0 auto;
  position: sticky;
  bottom: 0;
  padding: 0.15rem 0 0;
  background: none;
  border-top: none;
}
.lay-candle-a .lay-rail-acts {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.lay-candle-a .lay-act {
  width: 100%;
  min-height: 52px;
  padding: 0.45rem 0.6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-family: Georgia, 'Times New Roman', serif;
  color: var(--ink);
  background: rgba(28, 23, 16, 0.72);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
}
/* THE ONE FILLED CONTROL. The tone the rail actually passes is primary — the
   only gold tone styles.css defines — so this rule wears that name; written as
   .lay-act-primary it styled nothing and finding 4's "the only filled control on
   the screen" was false on the glass. */
.lay-candle-a .lay-act-primary {
  min-height: 60px;
  background: var(--gold);
  border-color: var(--gold-bright);
  color: #26200f;
}
.lay-candle-a .lay-act:disabled { opacity: 0.4; cursor: default; }
.lay-candle-a .lay-act-word {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.15;
  text-align: center;
  overflow-wrap: anywhere;
}
/* THE TOOLTIP LAW'S TOUCH HOME: the plain meaning is a permanent second line
   under the verb, because touch has no hover to hide it behind. */
.lay-candle-a .lay-act-note {
  font-size: 12px;
  line-height: 1.2;
  text-align: center;
  color: var(--ink-dim);
  overflow-wrap: anywhere;
}
.lay-candle-a .lay-act-primary .lay-act-note { color: #4a3a15; }
.lay-candle-a .lay-rail-note {
  margin: 0.4rem 0 0;
  font-size: 12px;
  line-height: 1.3;
  text-align: center;
  color: var(--ink-dim);
}

/* ——— the map ——— */
.lay-candle-a-maphead {
  flex: 0 0 auto;
  padding: 44px 0 0.25rem;
  border-bottom: 1px solid var(--border);
}
.lay-candle-a-map-epic {
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent, var(--gold));
  overflow-wrap: anywhere;
}
.lay-candle-a-map-quest {
  margin: 0.2rem 0 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 20px;
  line-height: 1.25;
  color: var(--ink);
  overflow-wrap: anywhere;
}
.lay-candle-a-still {
  margin: 0.35rem 0 0.4rem;
  font-size: 14px;
  color: var(--gold);
}

.lay-candle-a-mapface .lay-candle-a-face {
  align-items: stretch;
  text-align: left;
  padding-top: 0.5rem;
}

.lay-candle-a .lay-pager {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0;
}
.lay-candle-a .lay-pager button {
  width: 56px;
  min-height: 44px;
  flex: 0 0 auto;
  font-size: 22px;
  line-height: 1;
  color: var(--ink);
  background: rgba(28, 23, 16, 0.72);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
}
.lay-candle-a .lay-pager button:disabled { opacity: 0.35; cursor: default; }
.lay-candle-a .lay-pager-here {
  flex: 1 1 auto;
  min-width: 0;
  text-align: center;
  font-size: 14px;
  color: var(--ink-dim);
  overflow-wrap: anywhere;
}

.lay-candle-a-steps { list-style: none; margin: 0; padding: 0; }
.lay-candle-a-step {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  min-height: 44px;
  padding: 0.55rem 0.5rem;
  font-size: 15px;
  line-height: 1.35;
  color: var(--ink);
  border-bottom: 1px solid var(--border);
  overflow-wrap: anywhere;
}
.lay-candle-a-step-mark { flex: 0 0 auto; color: var(--ink-dim); }
.lay-candle-a-step.done { color: var(--ink-dim); }
.lay-candle-a-step.done .lay-candle-a-step-title { text-decoration: line-through; }
.lay-candle-a-step.here { color: var(--gold-bright); }
.lay-candle-a-step.here .lay-candle-a-step-mark { color: var(--gold-bright); }

.lay-candle-a-scraps { display: flex; flex-direction: column; gap: 0.6rem; }
.lay-candle-a-scraps-note {
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
  color: var(--ink-dim);
}
.lay-candle-a-scrap {
  padding: 0.6rem 0.65rem;
  background: rgba(28, 23, 16, 0.72);
  border: 1px solid var(--border);
  border-left: 3px solid var(--gold);
  border-radius: 8px;
}
.lay-candle-a-scrap p {
  margin: 0 0 0.45rem;
  font-size: 15px;
  line-height: 1.45;
  color: var(--ink);
  overflow-wrap: anywhere;
}
.lay-candle-a-scrap-keep {
  width: 100%;
  min-height: 44px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 15px;
  color: var(--ink);
  background: var(--parchment);
  border: 1px solid var(--gold);
  border-radius: 8px;
  cursor: pointer;
}
/* a keep that is out: the press is held and says so (candle B's rule) */
.lay-candle-a-scrap-keep:disabled { opacity: 1; color: var(--ink-dim); border-color: var(--border); cursor: default; }
.lay-candle-a-scrap-kept { font-size: 14px; color: var(--green-bright); }

.lay-candle-a .lay-nothing {
  margin: 1rem 0;
  font-size: 16px;
  line-height: 1.5;
  color: var(--ink-dim);
  overflow-wrap: anywhere;
}
.lay-candle-a .lay-nothing b { color: var(--gold); font-weight: 600; }

/* LANDSCAPE, and any short viewport. Nothing here moves a target: the type
   shrinks, the dark room is already gone (it collapses first by construction),
   and the face scrolls if the two together are still not enough. */
@media (max-height: 480px) {
  .lay-candle-a-light { font-size: 28px; }
  .lay-candle-a-count { margin-top: 0.4rem; font-size: 40px; }
  .lay-candle-a-subject { margin-top: 0.35rem; font-size: 19px; -webkit-line-clamp: 3; }
  .lay-candle-a-subject.long { font-size: 17px; }
  .lay-candle-a-vows { margin-top: 0.5rem; gap: 0.3rem; }
  .lay-candle-a-face { padding-top: 44px; }
  .lay-candle-a-road { min-height: 48px; margin-bottom: 0.4rem; }
}
`;export{pe as default};
