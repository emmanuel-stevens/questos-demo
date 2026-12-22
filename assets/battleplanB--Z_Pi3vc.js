import{a as s,j as e}from"./styles-BzWZimto.js";import{h5 as wa,r as g,h7 as va,h8 as Na,h9 as ja,ha as Ea,hb as Ta,hc as Q,b$ as Aa,hd as Sa,he as za,hf as Ra,g3 as aa,hg as Ia,hh as Da,ey as Oa,hi as Ca,hj as La,hk as $a,hl as Ha,gh as Wa,g2 as _a,hm as Ba,h6 as Ma,c9 as ia,cy as D,hn as ea,ho as O,hp as Pa,hq as Fa,hr as qa,g6 as Ga,fO as ta,hs as _,i as C,ht as Ka,ca as la,cb as na,hu as Ya,ce as Ua,cf as Xa,cg as Za,hv as Ja}from"./index-DG_MR3vf.js";import{g as Va,W as Qa,b as ae}from"./WiltBell-CLudyRdv.js";const ee=new Map,ra={light:"Light",medium:"Medium",deep:"Deep"};function te(c){let n=c==null?void 0:c.parentElement;for(;n;){const i=getComputedStyle(n).overflowY;if(i==="auto"||i==="scroll")return n;n=n.parentElement}return null}function re({sheetYields:c=!1,guide:n=null,dueByDate:i=null,orders:o=[],energy:h="high",onSetEnergy:b,today:L,onSelectQuest:y,onCompleteTask:m,onOpenWarTable:A,onReoptimize:u,dodges:S=ee,anchors:f,onVerdictMenu:p,onOpenRite:l=null,onClose:z,stepsMark:k=null,noDay:w=[],onNameRiteDay:E=null,onOpenGatehouse:T=null,campDays:x=[]}){var J;const[$,oa]=s.useState("peek"),[v,da]=wa(),B=(n==null?void 0:n.target)==="task"?o.find(a=>a.task.id===n.taskId):null,M=(n==null?void 0:n.target)==="energy"?"Next: tell the realm today's energy":B?`Next: ${B.task.title}`:null,[R,pa]=s.useState(()=>{try{return localStorage.getItem("questos-war-horizon")==="week"?"week":"day"}catch{return"day"}}),ca=a=>{pa(a);try{localStorage.setItem("questos-war-horizon",a)}catch{}},[N,ha]=s.useState("date"),j=g(),d=s.useMemo(()=>{if(!i)return null;const a=va(j),t=Na(ja(i,a),N);return{span:a,groups:Ta(t,N,j),carried:Ea(i,a,j)}},[i,j,N]),P=(a,t)=>e.jsx(sa,{entry:a,lit:D(n,"task",a.task.id),dodges:S,onSelectQuest:y,onCompleteTask:m,onVerdictMenu:p,onOpenRite:l,onOpenGatehouse:T,signed:a.task.status==="done",meta:t},a.task.id),ba=i?e.jsx("div",{className:"lay-battleplan-horizon",role:"group","aria-label":"Today, or the whole week",children:[["day","Today"],["week","This week"]].map(([a,t])=>e.jsx("button",{type:"button",className:R===a?"on":"","aria-pressed":R===a,onClick:()=>ca(a),children:t},a))}):null,ya=d?e.jsxs("div",{className:"lay-battleplan-week",children:[e.jsxs("p",{className:"lay-battleplan-week-span",children:["This week · ",d.span.from.slice(5)," – ",d.span.to.slice(5)]}),d.carried.length>0&&e.jsxs("section",{className:"lay-battleplan-field",children:[e.jsxs("header",{className:"lay-battleplan-field-head",children:[e.jsx("span",{className:"lay-battleplan-field-name",title:Q,children:"Carried from before this week"}),e.jsx("span",{className:"lay-battleplan-field-hours",children:d.carried.length})]}),e.jsx(Aa,{text:Q}),e.jsx("ul",{className:"lay-battleplan-list",children:d.carried.map(a=>P(a,Sa(a.day,j)))})]}),e.jsx("div",{className:"lay-battleplan-order",role:"group","aria-label":"Order the week by",children:za.map(a=>e.jsx("button",{type:"button",className:N===a?"on":"","aria-pressed":N===a,onClick:()=>ha(a),children:Ra[a]},a))}),d.groups.length===0?e.jsx(aa,{children:"Nothing dated this week."}):d.groups.map(a=>e.jsxs("section",{className:"lay-battleplan-field",children:[e.jsx("header",{className:"lay-battleplan-field-head",children:e.jsx("span",{className:"lay-battleplan-field-name",children:a.label})}),e.jsx("ul",{className:"lay-battleplan-list",children:a.rows.map(t=>P(t,`${N==="date"?t.quest.title:Ia(t.day,j)}${t.task.hardDue?" · ⚑":""}`))})]},a.key))]}):null,[,F]=s.useState(0);s.useEffect(()=>{const a=setInterval(()=>F(t=>t+1),6e4);return()=>clearInterval(a)},[]),Da(()=>F(a=>a+1));const[ma,xa]=s.useState(0);s.useEffect(()=>{const a=typeof window>"u"?null:window.visualViewport;if(!a)return;const t=()=>{const r=Math.max(0,window.innerHeight-a.height-a.offsetTop);xa(r>120?Math.round(r):0)};return t(),a.addEventListener("resize",t),a.addEventListener("scroll",t),()=>{a.removeEventListener("resize",t),a.removeEventListener("scroll",t)}},[]);const{hours:H,placeholder:ga}=s.useMemo(()=>Oa({anchors:f}),[f]),q=s.useMemo(()=>Ca(H),[H]),W=s.useMemo(()=>La(o,a=>a.task.effort,a=>a.task.title,a=>a.urgent===!0),[o]),G=new Date,I=$a(G.getHours()*60+G.getMinutes(),H),ua=Ha(o),K=(n==null?void 0:n.target)==="task"?n.taskId:null,Y=K?((J=q.find(a=>{var t;return(t=W[a.id])==null?void 0:t.some(r=>r.task.id===K)}))==null?void 0:J.id)??null:null,U=s.useRef({}),X=s.useRef(null);s.useEffect(()=>{var V;const a=Y??I;if(!a)return;const t=U.current[a],r=te(t);if(!t||!r)return;const fa=((V=X.current)==null?void 0:V.getBoundingClientRect().height)??0,ka=t.getBoundingClientRect().top-r.getBoundingClientRect().top+r.scrollTop-fa-8;r.scrollTo({top:Math.max(0,ka)})},[I,$,Y]);const Z=o.length===0;return e.jsxs("div",{className:"lay-battleplan",style:{"--lay-bp-keyboard":`${ma}px`},children:[e.jsx("style",{children:le}),e.jsxs(Wa,{stop:$,onStop:oa,yielded:c,label:"The Battle Plan",hint:M,lit:!!M&&$==="peek",children:[e.jsxs("div",{className:"lay-battleplan-lip",ref:X,"data-sheet-lip":"",children:[e.jsxs("div",{className:"lay-battleplan-head",children:[e.jsx("h2",{className:"lay-battleplan-date",children:L}),e.jsx(_a,{onClose:z,name:"the battle plan"})]}),e.jsxs("p",{className:"lay-battleplan-claim",children:[e.jsx("span",{children:"A winnable day, nothing more."}),e.jsxs("span",{className:"lay-battleplan-load",title:Ba,children:["~",Ma(ua)," planned"]})]}),e.jsxs("div",{className:`lay-battleplan-energy${D(n,"energy")?` ${ia}`:""}`,role:"group","aria-label":"Today's energy",children:[e.jsx("span",{className:"lay-battleplan-energy-label",children:"Today's energy"}),["low","medium","high"].map(a=>e.jsx("button",{type:"button",className:`lay-battleplan-energy-btn ${h===a?"on":""}`,"aria-pressed":h===a,onClick:()=>b==null?void 0:b(a),title:`Declare ${a} energy — the day's five are chosen against it`,children:a},a))]})]}),e.jsxs("div",{className:"lay-battleplan-day",children:[ba,R==="week"&&d?ya:Z?e.jsx(aa,{children:"No orders on the board today. Reoptimize packs the open work into winnable days, and Settings holds the hours the day is built on — either door is below."}):q.map(a=>e.jsxs("section",{className:`lay-battleplan-field ${I===a.id?"is-now":""}`,ref:t=>{U.current[a.id]=t},children:[e.jsxs("header",{className:"lay-battleplan-field-head",children:[e.jsx("span",{className:"lay-battleplan-field-name",children:a.label}),e.jsxs("span",{className:"lay-battleplan-field-hours",children:[ea(a.from)," – ",ea(a.to)]}),I===a.id&&e.jsx("span",{className:"lay-battleplan-here",children:"you are here"})]}),W[a.id].length===0?e.jsx("p",{className:"lay-battleplan-open",children:"Open ground."}):e.jsx("ul",{className:"lay-battleplan-list",children:W[a.id].map(t=>e.jsx(sa,{entry:t,lit:D(n,"task",t.task.id),dodges:S,onSelectQuest:y,onCompleteTask:m,onVerdictMenu:p,onOpenRite:l,campDays:x,onOpenGatehouse:T,stepsLine:k&&k.taskId===t.task.id?k.line:null},t.task.id))})]},a.id)),R!=="week"&&w.length>0&&e.jsxs("section",{className:"lay-battleplan-field lay-battleplan-noday","aria-label":O.head,children:[e.jsx("header",{className:"lay-battleplan-field-head",children:e.jsx("span",{className:"lay-battleplan-field-name",children:O.head})}),e.jsx("ul",{className:"lay-battleplan-list",children:w.map(a=>{var t;return e.jsxs("li",{className:"lay-battleplan-row",children:[e.jsxs("button",{type:"button",className:"lay-battleplan-main",onClick:()=>l?l(a.task.id):y==null?void 0:y(a.quest.id),title:l?O.press:`Open ${a.quest.title}`,children:[e.jsx("span",{className:"lay-battleplan-title",children:a.task.title}),e.jsxs("span",{className:"lay-battleplan-meta",children:[e.jsx("i",{className:"lay-battleplan-accent",style:{background:(t=a.epic)==null?void 0:t.accent},"aria-hidden":"true"}),ra[a.task.effort]??"Medium"," · ",Pa(a.task,g())]})]}),E&&e.jsx(Fa,{dress:"lay-battleplan",short:!0,onName:r=>E(a.quest.id,a.task.id,r)})]},a.task.id)})}),e.jsx("p",{className:"lay-battleplan-open",children:O.why})]}),ga&&!Z&&e.jsx("p",{className:"lay-battleplan-placeholder",children:qa.placeholder})]}),e.jsxs(Ga,{live:!0,note:v==null?void 0:v.line,noteKey:v==null?void 0:v.n,children:[e.jsx(ta,{tone:"primary",onPress:A,title:_.doorTitle,note:_.phoneNote,lit:D(n,"wartable"),children:_.door}),e.jsx(ta,{onPress:()=>{var a;return da(((a=u==null?void 0:u())==null?void 0:a.line)??null)},title:"Re-plan every open task into winnable days",note:"re-plan the open work",children:"⟳ Reoptimize"})]})]})]})}function sa({entry:c,dodges:n,onSelectQuest:i,onCompleteTask:o,onVerdictMenu:h,onOpenRite:b=null,onOpenGatehouse:L=null,lit:y=!1,signed:m=!1,meta:A=null,stepsLine:u=null,campDays:S=[]}){const{epic:f,quest:p,task:l}=c,z=A==null&&C(l)?Ka(l,{today:g(),campDays:S}):null,k=(n==null?void 0:n.get(l.id))??0,w=Va({task:l,dodged:k}),[E,T]=s.useState(!1);return e.jsxs("li",{className:`lay-battleplan-row${w?" is-asked":""}${y?` ${ia}`:""}${m?" is-signed":""}`,children:[la(l,g())==="none"?e.jsx("span",{className:"lay-battleplan-sign is-kept",role:"img","aria-label":na(l,g()),title:na(l,g()),children:e.jsx("span",{className:"lay-battleplan-ring","aria-hidden":"true"})}):e.jsx("button",{type:"button",className:"lay-battleplan-sign",title:m?"Sealed today — tap to unseal":"Sign it off","aria-label":`${m?"Unseal":"Sign off"} ${l.title}`,"aria-pressed":m,onClick:()=>{la(l,g())!=="none"&&(o==null||o(p.id,l.id))},children:e.jsx("span",{className:"lay-battleplan-ring","aria-hidden":"true"})}),w&&e.jsx(Qa,{title:l.title,open:E,onToggle:()=>T(x=>!x),className:"lay-battleplan-bell"}),e.jsxs("button",{type:"button",className:"lay-battleplan-main",onClick:()=>b&&C(l)?b(l.id):i==null?void 0:i(p.id),onContextMenu:h?x=>h(x,p.id,l.id):void 0,title:b&&C(l)?Ja(l.id):`Open ${p.title}`,children:[e.jsx("span",{className:"lay-battleplan-title",children:l.title}),e.jsxs("span",{className:"lay-battleplan-meta",children:[e.jsx("i",{className:"lay-battleplan-accent",style:{background:f==null?void 0:f.accent},"aria-hidden":"true"}),A??e.jsxs(e.Fragment,{children:[ra[l.effort]??"Medium",C(l)?` · ${Ya(l)}`:l.due?` · ${l.hardDue?"⚑ ":""}due ${Ua(l.due)}`:""]}),e.jsx(Xa,{task:l}),e.jsx(Za,{task:l})]}),z&&e.jsx("span",{className:"lay-battleplan-bonus",children:z}),u&&e.jsx("span",{className:"lay-battleplan-steps",children:u})]}),h&&e.jsx("button",{type:"button",className:"lay-battleplan-more",onClick:x=>h(x,p.id,l.id),title:"Give this step a verdict — not today, out of my hands, needs more context…","aria-label":`Verdicts for ${l.title}`,children:"⋯"}),w&&E&&e.jsx(ae,{taskId:l.id,dodged:k,onOpenGatehouse:L,onDone:()=>T(!1),className:"lay-battleplan-ask"})]})}const le=`
/* The foot the shared rail cannot know about: the squire's bar is a fixture of
   THIS room, and the measured keyboard rides on top of it (finding 2). Scoped
   under .lay-battleplan so it reaches only this layout's own sheet. */
.lay-battleplan {
  /* THE FOOT IS MEASURED WHERE IT CAN BE (the stranger's walk, 2026-09-02,
     finding #4). 86px was a guess at the bar's height, and at rest on a
     393x852 phone the bar sat on both rail acts: a tap on "The War Table"
     landed in the bar's text field. --bar-clearance is the bar's measured top
     edge, written on the root by SquireBar and 0 where no bar mounts, so the
     guess stays as the floor and the measurement wins whenever it is larger.
     IT GOES HERE AND NOT ON THE RAIL'S OWN PADDING: the rail was sticky at the
     foot of the scrollport then, so a taller rail covered the rows under it, and the
     first repair did exactly that - the phone walk's tap on the guided row
     landed on the rail and nothing lit. The foot moves the rail and the body's
     clearance together, which is what the variable exists for. */
  --lay-bp-foot: max(86px, var(--bar-clearance, 0px));
  --lay-bp-clear: calc(var(--lay-bp-foot) + var(--lay-bp-keyboard, 0px) + env(safe-area-inset-bottom, 0px));
}
.lay-battleplan .lay-sheet-body { padding-bottom: var(--lay-bp-clear); }
/* NOT STICKY ON THIS LAYOUT (2026-09-16, the founder on his phone). The shared
   rail sticks at the scrollport's foot; here it stood mid-list at rest and the
   rows scrolled beneath it, so it takes its place at the end of the day and
   scrolls with it. The body's padding above is what keeps it clear of the bar. */
.lay-battleplan .lay-rail { position: static; }
/* THE SAFE AREA WAS COUNTED TWICE, and no instrument in this realm can see it
   (2026-08-21). The --lay-bp-clear above already adds env(safe-area-inset-bottom),
   and the SHARED .lay-rail adds it a second time in its own padding-bottom — a
   rule that is correct for a rail sitting ON the viewport edge, which every
   other layout's is and this one's is not. On a 393x852 iPhone the inset is
   34px, so the rail floats 120px above the scrollport bottom while still
   padding 34 against a home indicator that is 120px away: 34px of dead rail,
   every render.

   HEADLESS CHROME REPORTS THE INSET AS ZERO, so the phone walk measured the 0px
   version and will keep reporting this repair as a no-op. It is arithmetic, and
   it wants the founder's own phone to confirm it.

   SCOPED, NOT SHARED. The shared rule stays exactly as it is, because it is
   right for every rail that does sit at bottom: 0. This is (0,2,0) against its
   (0,1,0), so it wins here and nowhere else. The invariant it rests on:
   --lay-bp-foot is 86px, comfortably more than any inset, so the offset alone
   already clears the indicator.

   AND THERE ARE NO BACKTICKS IN THIS COMMENT ON PURPOSE. It lives inside
   BATTLEPLAN_B_CSS, a template literal, and a stray backtick there has taken
   the whole app down three times — an escaped one is legal and is still the
   shape of the trap. Prose costs nothing. */
.lay-battleplan .lay-rail { padding-bottom: 0.4rem; }

.lay-battleplan-lip {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 0.35rem 0.9rem 0.55rem;
  background: var(--parchment-raised);
  border-bottom: 1px solid var(--border);
}
.lay-battleplan-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
.lay-battleplan-date {
  flex: 1;
  margin: 0;
  min-width: 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 20px;
  line-height: 1.2;
  color: var(--gold-bright);
}
.lay-battleplan-claim {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.6rem;
  margin: 0.1rem 0 0.5rem;
  font-size: 14px;
  font-style: italic;
  color: var(--ink-dim);
}
.lay-battleplan-load { font-style: normal; color: var(--gold); white-space: nowrap; }
.lay-battleplan-energy { display: flex; align-items: center; gap: 0.3rem; }
.lay-battleplan-energy-label {
  margin-right: auto;
  font-size: 13px;
  font-style: italic;
  color: var(--ink-dim);
}
.lay-battleplan-energy-btn {
  min-height: 44px;
  min-width: 68px;
  padding: 0 0.5rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: transparent;
  color: var(--ink-dim);
  font-family: inherit;
  font-size: 15px;
  text-transform: capitalize;
}
.lay-battleplan-energy-btn.on {
  border-color: var(--gold);
  background: rgba(217, 164, 65, 0.16);
  color: var(--gold-bright);
}

.lay-battleplan-day { padding: 0.5rem 0.9rem 0; }
.lay-battleplan-field { margin-bottom: 0.9rem; }
.lay-battleplan-field-head {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  padding-bottom: 0.2rem;
  border-bottom: 1px solid var(--border);
}
.lay-battleplan-field-name {
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-dim);
}
.lay-battleplan-field-hours { font-size: 12px; color: var(--ink-dim); opacity: 0.85; }
.lay-battleplan-field.is-now .lay-battleplan-field-name { color: var(--gold-bright); }
.lay-battleplan-here {
  margin-left: auto;
  font-size: 12px;
  font-style: italic;
  color: var(--gold);
}
.lay-battleplan-open {
  margin: 0.4rem 0 0;
  font-size: 14px;
  font-style: italic;
  color: var(--ink-dim);
}
.lay-battleplan-list { margin: 0; padding: 0; list-style: none; }
.lay-battleplan-row {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 56px;
  border-bottom: 1px solid var(--border);
}
.lay-battleplan-sign {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.lay-battleplan-ring {
  width: 22px;
  height: 22px;
  border: 2px solid var(--gold);
  border-radius: 50%;
}
.lay-battleplan-main {
  flex: 1 1 auto;
  min-width: 0;
  display: block;
  padding: 0.35rem 0.2rem;
  min-height: 44px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}
/* 16px, and it wraps. Nothing on a phone may be nowrap: a clipped title is a
   task the knight cannot identify, and a clipped row is horizontal overflow. */
.lay-battleplan-title {
  display: block;
  font-size: 16px;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.lay-battleplan-meta {
  display: block;
  margin-top: 0.15rem;
  font-size: 13px;
  color: var(--ink-dim);
}
.lay-battleplan-bonus {
  display: block;
  margin-top: 0.1rem;
  font-size: 13px;
  font-weight: 700;
  color: #7a4b00;
}
.lay-battleplan-steps {
  display: block;
  margin-top: 0.15rem;
  font-size: 13px;
  color: var(--ink-dim);
  font-variant-numeric: tabular-nums;
}
.lay-battleplan-accent {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 0.35rem;
  border-radius: 50%;
  vertical-align: middle;
}
.lay-battleplan-more {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  color: var(--ink-dim);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}
.lay-battleplan-placeholder {
  margin: 0 0 0.6rem;
  font-size: 12px;
  font-style: italic;
  color: var(--ink-dim);
}
/* THE WEEK FACE (2026-09-03). Two toggles in the day's own idiom — 44pt pills,
   the lit one gold — and a signed row the day face cannot have: a step sealed
   today stays on the week under today's key (X44), struck through, its ring
   filled, and the same ring unseals it. */
.lay-battleplan-horizon { display: flex; gap: 6px; margin: 0 0 10px; }
.lay-battleplan-horizon button,
.lay-battleplan-order button {
  min-height: 44px; flex: 1 1 0; padding: 0 12px;
  border: 1px solid var(--border); border-radius: 999px;
  background: transparent; color: var(--ink-dim);
  font: inherit; font-size: 14px; cursor: pointer;
}
.lay-battleplan-horizon button.on,
.lay-battleplan-order button.on { border-color: var(--gold); color: var(--gold); }
.lay-battleplan-order { display: flex; gap: 6px; margin: 8px 0 12px; }
.lay-battleplan-week-span { margin: 0 0 6px; font-size: 13px; color: var(--ink-dim); }
.lay-battleplan-row.is-signed .lay-battleplan-ring { background: var(--gold); }
.lay-battleplan-sign.is-kept { cursor: default; }
.lay-battleplan-sign.is-kept .lay-battleplan-ring { background: var(--gold); }
.lay-battleplan-noday { margin-top: 1rem; }
.lay-battleplan-noday .lay-battleplan-field-head { border-bottom-style: dashed; }
/* B231 (D364 = A): the weekday choice on a no-day row — a 44pt press at the
   row's end in the trial's own pill idiom (the horizon toggles'), lit gold
   while open; the seven stand inline under the row, 44pt each, one ink, none
   pressed for him. The row wraps so the list takes the whole width. */
.lay-battleplan-noday .lay-battleplan-row { flex-wrap: wrap; }
.lay-battleplan-nameday { display: contents; }
.lay-battleplan-nameday-press {
  flex: 0 0 auto; min-height: 44px; min-width: 44px; padding: 0 12px;
  border: 1px solid var(--border); border-radius: 8px; background: transparent;
  color: var(--ink-dim); font: inherit; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer;
}
.lay-battleplan-nameday.is-open .lay-battleplan-nameday-press { border-color: var(--gold); color: var(--gold-bright); }
.lay-battleplan-nameday-caret { margin-left: 6px; font-size: 11px; }
.lay-battleplan-nameday-days { flex-basis: 100%; display: flex; flex-direction: column; padding: 0 0 6px; }
.lay-battleplan-nameday-head { padding: 6px 0 2px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-dim); }
.lay-battleplan-nameday-day {
  min-height: 44px; display: flex; align-items: center; gap: 8px; padding: 0 4px;
  border: 0; border-top: 1px solid var(--border); background: transparent;
  color: var(--ink); font: inherit; font-size: 16px; text-align: left; cursor: pointer;
}
.lay-battleplan-nameday-day:hover { color: var(--gold-bright); }
.lay-battleplan-nameday-today { font-size: 12px; font-style: italic; color: var(--ink-dim); }
.lay-battleplan-row.is-signed .lay-battleplan-title { text-decoration: line-through; opacity: 0.72; }
/* D497 = B: the Gatehouse's bell before the title (a 44pt press, its box
   reaching 12px under the title so the title stands close, as the rose did),
   and its answer under the row across the title's column, in flow. */
.lay-battleplan-row.is-asked { flex-wrap: wrap; }
.lay-battleplan-bell {
  position: relative; z-index: 1; flex: 0 0 auto; align-self: flex-start; width: 44px; height: 44px; margin: -3px -12px 0 -6px;
  display: grid; place-items: center; padding: 0; border: 0; background: transparent; color: var(--ink); font-size: 15px; cursor: pointer;
}
.lay-battleplan-bell[aria-expanded="true"] { color: var(--gold); }
.lay-battleplan-ask {
  flex: 0 0 calc(100% - 88px); box-sizing: border-box; margin: 0 44px 0.5rem 44px; padding: 0.6rem 0.7rem;
  border: 1px solid var(--border); border-radius: 8px;
}
.lay-battleplan-ask p { margin: 0 0 0.5rem; font-size: 14px; line-height: 1.35; color: var(--ink); }
.lay-battleplan-ask p:last-child { margin-bottom: 0; color: var(--ink-dim); font-style: italic; }
.lay-battleplan-ask button {
  min-height: 44px; padding: 0 0.9rem; border: 1px solid var(--gold); border-radius: 6px;
  background: transparent; color: var(--ink); font-family: inherit; font-size: 14px; cursor: pointer;
}
`;export{re as default};
