import{r as t,j as e}from"./styles-DZxd1L5p.js";import{ew as oe,ex as re,ey as ce,aE as D,bS as P,dp as B,bT as O,bW as f,by as r,eA as de,eB as he,ez as pe,eC as me}from"./index-DOXPhGzF.js";const fe=["The phone rests in another room.","No games — not on phone, console, or this machine.","Notifications are silenced.","One task. This one."];function ue({entry:o,onSnuff:v,onForged:w}){var M;const{focusUrl:$,focusSet:W,setFocus:G,release:C}=oe(),I=a=>{C(),v==null||v(a)},L=a=>{C(),w==null||w(a)},x=(o==null?void 0:o.task)??null,i=(o==null?void 0:o.quest)??null,c=(o==null?void 0:o.epic)??null,[U]=t.useState(()=>Date.now()),[,X]=t.useState(0),[s,Q]=t.useState([]),[j,R]=t.useState("asking"),[V,Y]=t.useState(()=>new Set),[l,y]=t.useState(null),[h,H]=t.useState(0),[g,S]=t.useState(null),[b,k]=t.useState(null),z=t.useRef(!1),F=t.useRef(null);t.useEffect(()=>{const a=setInterval(()=>X(n=>n+1),1e3);return()=>clearInterval(a)},[]),t.useEffect(()=>{z.current||!x||!i||!c||(z.current=!0,re("/api/commonplace").then(a=>a.json()).then(a=>{Q(ce((a==null?void 0:a.captures)??[],o)),R("ready")}).catch(()=>{R("unreachable")}))},[o,x,i,c]),t.useEffect(()=>{if(!g)return;const a=setTimeout(()=>S(null),6e3);return()=>clearTimeout(a)},[g]),t.useEffect(()=>{var a;l==="scraps"&&((a=F.current)==null||a.scrollIntoView({block:"nearest"}))},[h,l]);const T=Math.floor((Date.now()-U)/1e3),q=String(Math.floor(T/60)).padStart(2,"0"),J=String(T%60).padStart(2,"0"),p=he(T),Z=t.useMemo(()=>[c==null?void 0:c.title,i==null?void 0:i.title].filter(Boolean).join(" · "),[c,i]),u=a=>V.has(a.id)||pe(a,i==null?void 0:i.id),d=l==="scraps"&&s.length?s[Math.min(h,s.length-1)]:null,_=()=>{const a=d;!a||!i||u(a)||me(a.id,i.id,{setKept:Y,say:n=>n&&S({text:n,tone:"bad"})}).then(n=>{n.ok&&S({text:"Kept beside the work — the scrap is inked onto this road.",tone:"good"})})},ee=()=>H(a=>s.length?(a+1)%s.length:0),ae=()=>{p<1?k("forge"):L(p)},E=()=>{p<1?k("snuff"):I(p)},N=()=>I(0),te=()=>L(0);if(t.useEffect(()=>{const a=n=>{n.key==="Escape"&&(b?k(null):l?y(null):E())};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)}),!x||!i||!c)return e.jsxs("div",{className:"lay-candle-c",role:"dialog","aria-modal":"true","aria-label":D.focusSession,children:[e.jsx("style",{children:K}),e.jsxs("header",{className:"lay-candle-c-well is-short",children:[e.jsx("span",{className:"lay-candle-c-flame","aria-hidden":"true",children:"🕯️"}),e.jsx(P,{onClose:N,name:"the candle"})]}),e.jsx(B,{rail:e.jsx("div",{className:"lay-candle-c-rail",children:e.jsxs("div",{className:"lay-candle-c-mouth",children:[e.jsx("p",{className:"lay-candle-c-line",children:"Nothing is on the board to burn a candle for."}),e.jsx(f,{dense:!0,children:e.jsx(r,{tone:"plain",onPress:N,title:"Back to the Study",children:"Back to the room"})})]})}),children:e.jsx(O,{children:"There is no step at this flame. Choose a step in the day’s orders and light the candle from there — nothing is recorded for a candle that had nothing to burn."})})]});const ne=()=>{if(b){const m=b==="forge";return e.jsxs("div",{className:"lay-candle-c-mouth","data-tenant":"asked",children:[e.jsx("p",{className:"lay-candle-c-line is-ask",children:m?"Under a minute — it is marked done, no minutes recorded.":"Under a minute at the flame — nothing will be recorded."}),e.jsxs(f,{dense:!0,children:[e.jsx(r,{tone:"plain",onPress:m?te:N,title:m?"Mark the step done and record no minutes":"End the focus session without recording it",children:m?"Mark it done anyway":"Leave it unwritten"}),e.jsx(r,{tone:"primary",onPress:()=>k(null),title:"Go back to the focus session and keep working",children:"Stay at the flame"})]})]})}const a=j==="asking"?"Looking in the book for scraps beside this work…":j==="unreachable"?"The Bookmarks could not be reached.":s.length===0?"Nothing in the book mentions this work.":null,n=l==="scraps"?"Close the scraps":a?"Scraps":`Scraps · ${s.length}`,se=j!=="ready"||s.length===0,ie=e.jsxs(f,{dense:!0,children:[e.jsx(r,{tone:"plain",onPress:()=>y(l==="road"?null:"road"),title:"Show the whole road this step sits on",children:l==="road"?"Close the road":"The road"}),e.jsx(r,{tone:"plain",disabled:se,onPress:()=>{H(0),y("scraps")},title:"Scraps from the Bookmarks that mention this work",children:n})]}),le=e.jsxs(f,{dense:!0,children:[e.jsx(r,{tone:"primary",disabled:!d||u(d),onPress:_,title:"Keep it beside the work — a use event, which inks the scrap onto this road",children:d&&u(d)?"Kept":"Keep it"}),e.jsx(r,{tone:"plain",onPress:ee,disabled:s.length<2,title:"Aim at the next scrap",children:"Next scrap"}),e.jsx(r,{tone:"plain",onPress:()=>y(null),title:"Close the scraps and go back to the vows",children:"Close"})]}),A=l==="scraps"?le:ie;if(g)return e.jsxs("div",{className:"lay-candle-c-mouth","data-tenant":"said",children:[e.jsx("p",{className:`lay-candle-c-line ${g.tone==="bad"?"is-bad":"is-good"}`,children:g.text}),A]});if(l==="scraps"){const m=d?u(d)?`Scrap ${h+1} of ${s.length} — already inked onto this road.`:`Keep it — inks scrap ${h+1} of ${s.length} onto this road.`:"Nothing in the book mentions this work.";return e.jsxs("div",{className:"lay-candle-c-mouth","data-tenant":"aimed",children:[e.jsx("p",{className:"lay-candle-c-line",children:m}),A]})}return e.jsxs("div",{className:"lay-candle-c-mouth","data-tenant":"idle",children:[e.jsx("p",{className:"lay-candle-c-line",children:l==="road"?"The road this step sits on is open above.":a??"Open the road, or the scraps kept beside it."}),A]})};return e.jsxs("div",{className:"lay-candle-c",role:"dialog","aria-modal":"true","aria-label":D.focusSession,children:[e.jsx("style",{children:K}),e.jsxs("header",{className:"lay-candle-c-well",children:[e.jsx("span",{className:"lay-candle-c-flame","aria-hidden":"true",children:"🕯️"}),e.jsxs("div",{className:"lay-candle-c-clock",role:"timer","aria-label":"Time in the focus session",children:[q,":",J]}),e.jsx(P,{onClose:E,name:"the candle"})]}),e.jsxs(B,{rail:e.jsxs("div",{className:"lay-candle-c-rail",children:[ne(),!b&&e.jsxs(e.Fragment,{children:[e.jsx(f,{children:e.jsx(r,{tone:"primary",onPress:ae,note:p<1?"marks it done — under a minute it asks first":`marks it done and records ${p} min`,title:"Forged — record the focus and mark this step done",children:"Forged — mark it done"})}),e.jsx(f,{dense:!0,children:e.jsx(r,{tone:"plain",onPress:E,note:"keeps the minutes, leaves the step open",title:"End the focus session — keeps the minutes, leaves the step open",children:"Snuff the candle"})}),e.jsx(de,{focusUrl:$,focusSet:W,onSet:G,place:"rail"})]})]}),children:[e.jsx("h2",{className:"lay-candle-c-task",children:x.title}),e.jsx("p",{className:"lay-candle-c-road",children:Z}),e.jsx("ul",{className:"lay-candle-c-vows",children:fe.map(a=>e.jsx("li",{children:a},a))}),l==="road"&&e.jsxs("section",{className:"lay-candle-c-panel","aria-label":"The road",children:[e.jsx("h3",{className:"lay-candle-c-panelhead",children:"The road"}),(M=i.tasks)!=null&&M.length?e.jsx("ul",{className:"lay-candle-c-steps",children:i.tasks.map(a=>{const n=a.id===x.id;return e.jsxs("li",{className:`lay-candle-c-step${a.status==="done"?" is-done":""}${n?" is-current":""}`,children:[e.jsx("span",{className:"lay-candle-c-mark","aria-hidden":"true",children:a.status==="done"?"✓":n?"▶":"○"}),e.jsx("span",{children:a.title})]},a.id)})}):e.jsx(O,{children:"This road carries no other steps."})]}),l==="scraps"&&e.jsxs("section",{className:"lay-candle-c-panel","aria-label":"Beside the work",children:[e.jsx("h3",{className:"lay-candle-c-panelhead",children:"From your Bookmarks"}),s.length?s.map((a,n)=>e.jsxs("article",{ref:n===Math.min(h,s.length-1)?F:null,className:`lay-candle-c-scrap${n===Math.min(h,s.length-1)?" is-aimed":""}`,children:[e.jsx("p",{children:a.text.length>240?a.text.slice(0,238)+"…":a.text}),u(a)&&e.jsx("span",{className:"lay-candle-c-inked",children:"✒ kept beside the work"})]},a.id)):e.jsx(O,{children:"Nothing in the book mentions this work."})]})]})]})}const K=`
.lay-candle-c {
  position: fixed; inset: 0; z-index: 60;
  display: flex; flex-direction: column;
  height: 100dvh; max-height: 100dvh;
  background: var(--parchment, #1c1710); color: var(--ink, #e9dcc0);
  font-size: 15px;
}

/* THE FLAME WELL. Fixed sky: it never scrolls, so the clock is readable from
   across a desk at any moment of the session without touching the phone. */
.lay-candle-c-well {
  flex: none; position: relative;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  min-height: 150px;
  padding: calc(env(safe-area-inset-top, 0px) + 12px) 12px 10px;
  border-bottom: 1px solid var(--border, #3d3320);
}
.lay-candle-c-well.is-short { min-height: 96px; }
.lay-candle-c-flame { font-size: 38px; line-height: 1; }
@media (prefers-reduced-motion: no-preference) {
  .lay-candle-c-flame { animation: lay-candle-c-flicker 3.2s ease-in-out infinite; }
}
@keyframes lay-candle-c-flicker {
  0%, 100% { opacity: 1; transform: scale(1); }
  45% { opacity: .86; transform: scale(.97); }
}
.lay-candle-c-clock {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 54px; line-height: 1.05; font-weight: 600;
  font-variant-numeric: tabular-nums; font-feature-settings: 'tnum' 1;
  color: var(--gold-bright, #f4c95d);
}
/* The ruled close, 44x44, top-right, and far enough from the clock that the
   two never share a seam — the clock is not a target at all. */
.lay-candle-c .lay-close {
  position: absolute; top: calc(env(safe-area-inset-top, 0px) + 6px); right: 8px;
  width: 44px; height: 44px; min-width: 44px; min-height: 44px;
  font: inherit; font-size: 22px; line-height: 1;
  background: none; border: 1px solid var(--border, #3d3320); border-radius: 8px;
  color: var(--ink-dim, #a8987a);
}
/* X640: ON THE PHONE THE × CLEARS THE ROOM BAR. The thin bar (the room
   switcher, flush to the top, mobile book §13) paints over this surface's top,
   because this z-index lives inside the Study's stacking context and the bar's
   does not, so a × at the top stood under the Quarters' door and a press there
   opened the Quarters. It sits where the alarm mark does, under the bar
   (--room-top + the bar's 45px, as styles.css .alarm-mark). */
@media (max-width: 640px) {
  .lay-candle-c .lay-close { top: calc(var(--room-top, 0px) + 45px + 6px); }
}

.lay-candle-c .lay-waterline { flex: 1; min-height: 0; display: flex; flex-direction: column; }

/* THE ONE SCROLLER. Everything else on this surface is flex:none, so nothing
   but this column can ever move under a thumb. */
.lay-candle-c .lay-above {
  flex: 1; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;
  padding: 16px calc(env(safe-area-inset-right, 0px) + 16px) 18px calc(env(safe-area-inset-left, 0px) + 16px);
}
.lay-candle-c .lay-nothing { color: var(--ink-dim, #a8987a); font-size: 15px; padding: 12px 2px; line-height: 1.5; }

.lay-candle-c-task {
  margin: 0; font-family: 'Cinzel', Georgia, serif; font-size: 20px; font-weight: 700;
  line-height: 1.3; overflow-wrap: anywhere; color: var(--ink, #e9dcc0);
}
.lay-candle-c-road { margin: 6px 0 0; font-size: 13px; color: var(--ink-dim, #a8987a); line-height: 1.4; overflow-wrap: anywhere; }
.lay-candle-c-vows { margin: 16px 0 0; padding-left: 20px; font-size: 15px; line-height: 1.65; color: var(--ink-dim, #a8987a); }
.lay-candle-c-vows li + li { margin-top: 4px; }

.lay-candle-c-panel { margin-top: 18px; border-top: 1px solid var(--border, #3d3320); padding-top: 14px; }
.lay-candle-c-panelhead {
  margin: 0 0 10px; font-size: 12px; letter-spacing: .14em; text-transform: uppercase;
  color: var(--gold-bright, #f4c95d); font-weight: 600;
}
.lay-candle-c-steps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.lay-candle-c-step { display: flex; gap: 10px; align-items: flex-start; font-size: 15px; line-height: 1.4; overflow-wrap: anywhere; }
.lay-candle-c-mark { flex: none; width: 16px; color: var(--ink-dim, #a8987a); }
.lay-candle-c-step.is-done { color: var(--ink-dim, #a8987a); text-decoration: line-through; }
.lay-candle-c-step.is-current { color: var(--gold-bright, #f4c95d); }
.lay-candle-c-step.is-current .lay-candle-c-mark { color: var(--gold-bright, #f4c95d); }

.lay-candle-c-scrap {
  border: 1px solid var(--border, #3d3320); border-radius: 10px;
  padding: 12px; margin-bottom: 10px;
  background: var(--parchment-raised, #241d13);
}
.lay-candle-c-scrap p { margin: 0; font-size: 15px; line-height: 1.5; overflow-wrap: anywhere; }
/* The aim is drawn, never tapped: this is what the mouth is pointing at. */
.lay-candle-c-scrap.is-aimed { border-color: var(--gold-bright, #f4c95d); box-shadow: 0 0 0 1px var(--gold-bright, #f4c95d) inset; }
.lay-candle-c-inked { display: inline-block; margin-top: 8px; font-size: 13px; color: var(--gold, #d9a441); }

/* THE WATERLINE ITSELF — a 15pt gradient fall-off plus the rail's 1px
   hairline, drawn over the scroller's bottom edge and unpressable, so the eye
   is told where the hands begin before the thumb finds out. */
.lay-candle-c-rail {
  position: relative; flex: none;
  margin-bottom: var(--bar-clearance, 0px);
  border-top: 1px solid var(--border, #3d3320);
  background: var(--parchment-raised, #241d13);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 12px);
}
.lay-candle-c-rail::before {
  content: ''; position: absolute; left: 0; right: 0; top: -15px; height: 15px;
  pointer-events: none;
  background: linear-gradient(to bottom, rgba(28, 23, 16, 0), var(--parchment, #1c1710));
}

/* THE MOUTH. 62pt as a FLOOR — an 18pt line over a 44pt act row — never as a
   ceiling. A fixed height with overflow hidden clipped its own words at a
   large system text size (mobile book §8: capacity in type, containers that
   grow), which cut the second line off "Next scrap" and left a half-word on the
   control that moves the aim. The rail is flex:none and the reading column
   is the flexible sibling, so a taller mouth costs reading room, never acts. */
.lay-candle-c-mouth {
  min-height: 62px;
  padding: 0 calc(env(safe-area-inset-right, 0px) + 12px) 0 calc(env(safe-area-inset-left, 0px) + 12px);
}
.lay-candle-c-line {
  margin: 0; height: 18px; font-size: 13px; line-height: 18px;
  color: var(--ink-dim, #a8987a);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.lay-candle-c-line.is-good { color: var(--gold-bright, #f4c95d); }
.lay-candle-c-line.is-bad { color: #d99177; }
/* THE QUESTION IS THE ONE LINE THAT MAY NOT BE ELLIPSISED — a half-read
   question is not a question. It is also the one tenant that owns the whole
   rail, so there is room: the mouth's height is a floor now, not a ceiling. */
.lay-candle-c-line.is-ask {
  color: var(--ink, #e9dcc0);
  white-space: normal; height: auto; min-height: 18px; padding: 4px 0;
}

/* The primitives keep their own class names; only this design's arithmetic is
   set here. Every act clears 44pt, the forge clears 64. */
/* THE FLOOR IS CLAIMED ONCE, AT THE FOOT (X636). X48 gives every rail the
   bar's height as its bottom margin; this rail holds three of them and the
   Focus link, so it paid the bar three times (658px of foot with the bar up)
   and the link stood off a 667pt glass. The candle's own rail claims it, once,
   above; the bands inside claim none. tests/candlecrail.test.js */
.lay-candle-c .lay-rail { padding: 0; margin-bottom: 0; }
/* The Focus link stands inside the rail's sides, as the bands above it do; a
   bare inline-block took none and stood flush with the glass's edge. */
.lay-candle-c-rail > .candle-focus-link {
  margin-left: calc(env(safe-area-inset-left, 0px) + 12px);
  margin-right: calc(env(safe-area-inset-right, 0px) + 12px);
}
.lay-candle-c .lay-rail-acts { display: flex; gap: 10px; align-items: stretch; }
.lay-candle-c .lay-act {
  flex: 1 1 0; min-width: 44px; min-height: 44px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  padding: 6px 8px; font: inherit; border-radius: 10px;
  border: 1px solid var(--border, #3d3320);
  background: var(--parchment, #1c1710); color: var(--ink, #e9dcc0);
}
.lay-candle-c .lay-act-word { font-size: 14px; line-height: 1.15; text-align: center; }
.lay-candle-c .lay-act-note { font-size: 11px; line-height: 1.15; color: var(--ink-dim, #a8987a); text-align: center; }
/* A DISABLED ACT IS STILL READ, so opacity is part of its contrast. At .45 the
   ink composites to ~#786F5F over the parchment — 3.63:1, under the 4.5 a
   readable line needs (the .cite-open finding: 5.56:1 as a colour, 3.69:1
   once its own alpha applied). .55 measures 4.83:1. */
.lay-candle-c .lay-act[disabled] { opacity: .55; }
.lay-candle-c .lay-rail-note { display: none; }
.lay-candle-c .lay-rail-dense .lay-act { min-height: 44px; }

/* THE FORGE. Filled gold with parchment text — 7.99:1, and the only filled
   control on the glass. The 10px band above it and 10px below are the §5 seam:
   no two adjacent hit areas on this surface touch. */
.lay-candle-c .lay-rail:not(.lay-rail-dense) {
  padding: 10px calc(env(safe-area-inset-right, 0px) + 12px) 0 calc(env(safe-area-inset-left, 0px) + 12px);
}
.lay-candle-c .lay-rail:not(.lay-rail-dense) .lay-act-primary {
  min-height: 64px;
  background: var(--gold, #d9a441); border-color: var(--gold, #d9a441);
  color: var(--parchment, #1c1710);
}
.lay-candle-c .lay-rail:not(.lay-rail-dense) .lay-act-primary .lay-act-word { font-size: 17px; font-weight: 600; }
.lay-candle-c .lay-rail:not(.lay-rail-dense) .lay-act-primary .lay-act-note { color: rgba(28, 23, 16, .78); }

/* THE EXITS. 48pt, plain, and beneath the forge — the way out is never offered
   ahead of the act.

   NO last-child SELECTOR, AND THE REASON IS A REGRESSION THIS FILE SHIPPED
   WITH ON 2026-08-27. These two rules used to end in a last-child pseudo-class
   and the snuff rail was the last child — until the Focus link was added after
   it. That link renders ONLY on Apple platforms (see canRunShortcuts), so on
   every other device CandleFocusLink returns null, emits no DOM node, and the
   selector still matched. The exits therefore lost their 10px seam, their
   safe-area side padding and their 48px act height on iPhone AND NOWHERE ELSE
   — invisible on the desk it was written at, broken on the one platform the
   feature exists for.

   The child combinator alone is sufficient and always was: all four mouth()
   branches wrap their dense rail in a lay-candle-c-mouth div, as does the
   no-task state, so this is still the only dense rail that is a DIRECT child
   of the rail. The pseudo-class was buying nothing and encoding an assumption
   about sibling order that the next addition was always going to break.

   AND NO BACKTICKS IN THIS COMMENT, which is not a style rule. It sits inside
   a CSS template literal, so a backtick in prose ENDS THE STRING — the trap
   this repo has now paid for five times, and the first draft of this very
   comment was the fifth. The build caught it because it happened to produce a
   syntax error; the dangerous variant does not, and yields a truncated
   stylesheet that still looks like one. */
.lay-candle-c-rail > .lay-rail-dense {
  padding: 10px calc(env(safe-area-inset-right, 0px) + 12px) 0 calc(env(safe-area-inset-left, 0px) + 12px);
}
.lay-candle-c-rail > .lay-rail-dense .lay-act { min-height: 48px; }

/* The mouth's gold act is a dense 44pt control, not the forge — a second
   filled button beside the primary one is two primaries. */
.lay-candle-c .lay-rail-dense .lay-act-primary {
  background: var(--parchment, #1c1710);
  border-color: var(--gold-bright, #f4c95d); color: var(--gold-bright, #f4c95d);
}

/* LANDSCAPE AND SHORT GLASS. The rail's three bands keep every point of their
   height; the flame and the clock give theirs up. Type, never targets — an
   act that shrinks below 44pt on a rotated phone is an act that fails on a
   rotated phone. */
@media (max-height: 620px) {
  .lay-candle-c-well { min-height: 0; padding-top: calc(env(safe-area-inset-top, 0px) + 6px); padding-bottom: 6px; }
  .lay-candle-c-flame { font-size: 22px; }
  .lay-candle-c-clock { font-size: 30px; }
  .lay-candle-c-vows { margin-top: 12px; }
}
`;export{ue as default};
