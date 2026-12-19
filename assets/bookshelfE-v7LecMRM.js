import{a as c,j as e}from"./styles-e--O-Odg.js";import{i8 as ye,hM as ue,hN as fe,hO as Ye,hQ as Ze,ji as Je,jj as Qe,hX as we,hW as je,bE as es,i3 as ss,i1 as as,i2 as ts,jk as is,iu as ae,jl as ns,hR as rs,hP as ls,jm as os,jn as ds,jo as cs,jp as te,g4 as ps,fM as D,iS as bs,jq as hs,i0 as ys,jr as us,js as fs,ip as ms,jt as ie,g1 as me,bT as ge,bZ as gs,ib as xs,ju as Ne,i as ks,h_ as vs,r as ws,h$ as js,jv as Ns,jw as Es,jx as Is,jy as q,jz as Os,jA as Cs,jB as zs,id as Ee,fV as Ie,fU as Oe,jC as Ps,jD as As,jE as Ss,jF as Ts,jG as $s,jH as Hs,jI as Ls}from"./index-Brzo-frb.js";import{v as Fs,c as Bs,m as Ds,l as Rs}from"./shelfStanding-CTBlqK2j.js";import{L as Vs}from"./family-BjOeBDnE.js";import{r as Ms}from"./rowHold-CzyjZvaJ.js";const R=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV"];function Ce(i,p){const C=(p==null?void 0:p.get(i.id))??i.status;return C==="complete"?"closed":C==="locked"?"locked":"open"}function Xs({epics:i,statuses:p,openTo:C}){const n=c.useMemo(()=>[...i].sort((z,T)=>ye(z)-ye(T)),[i]),w=c.useMemo(()=>ue(n),[n]),x=c.useMemo(()=>n.filter(fe),[n]),[l,y]=c.useState(()=>Ye([...ue(n),...n],C)),d=n.find(z=>z.id===l)??null,k=d?fe(d):!1,u=d?Ze(d):!1,[P,j]=c.useState(null),N=c.useMemo(()=>{const z=Je(n),T=is(z);return`${w.length} ${w.length===1?"campaign":"campaigns"} · ${Qe(z.total)} earned${T?`: ${T}`:""}`},[n,w]),m=d?Fs(d,{sealed:je(d),vaulted:we(d),offered:k,bound:u}):null,o=m?m.word:"",b=d?Bs(d,p):"",G=Ds(m,b),A=d?d.quests.findIndex(z=>Ce(z,p)==="open"):-1;return{ordered:n,mine:w,offers:x,book:d,openId:l,setOpenId:y,offered:k,bound:u,tally:N,standing:o,chapterLine:b,measureLine:G,nextChapterAt:A,tomeOpen:P,setTomeOpen:j}}function xe(i,p,C){const{book:n,offered:w,nextChapterAt:x}=i,{onTakeOffering:l,onWake:y,onUnseal:d,onSelectQuest:k,onGoToRoundTable:u}=C;if(!n)return{word:"Take it to the Watch",note:"a first campaign is argued before it is written",onPress:()=>u==null?void 0:u()};if(w&&l)return{word:"✦ Take this road — make it mine",note:"nothing in it is scheduled or counted until you do",onPress:()=>l(n.id)};if(je(n))return{word:"Reopen it",note:"closed — reopen it if you sealed it by mistake",onPress:()=>d==null?void 0:d(n.id)};if(we(n))return{word:"Begin it",note:"planned — bring it back into your days",onPress:()=>y==null?void 0:y(n.id)};if(x>=0){const P=n.quests[x];return{word:`Open chapter ${R[x]??x+1}`,note:P.title,onPress:()=>k==null?void 0:k(P.id)}}return{word:"⚔ Review this plan at the Watch’s table",note:n.quests.length?"every chapter is closed — is the book finished?":"the book has no chapters yet",onPress:()=>u==null?void 0:u(n.id)}}function _s(i){return es(i)}function Ws({tomeOpen:i,onClose:p}){return e.jsxs(e.Fragment,{children:[i==="councils"&&e.jsx(ss,{onClose:p}),i==="forms"&&e.jsx(as,{onClose:p}),i==="coin"&&e.jsx(ts,{onClose:p})]})}const ke="Close the book and go back to the room",ve="Close the book and go back to the shelf";function qs({openedAway:i=!1,turnedToShelf:p=!1}={}){return i&&!p?"room":"shelf"}const ze=Ps;function sa({epics:i,meta:p=null,onOpenNotes:C=null,statuses:n,today:w=null,openTo:x,onSelectQuest:l,onGoToRoundTable:y,onOpenQuestions:d=null,onTakeOffering:k,onWake:u,onUnseal:P,onMoveTask:j,onOpenStep:N,onToggleTask:m,onSetWaits:o,onClose:b,onVolumeShown:G,onBookOnPage:A=null,onSetSkill:z,openedAway:T=!1}){const U=Xs({epics:i,statuses:n,openTo:x}),Pe=c.useSyncExternalStore(ae.subscribe,ae.getSnapshot,ae.getServerSnapshot),$=Rs(i,Pe.road),{mine:Ae,offers:Se,book:a,openId:ne,setOpenId:Te,offered:H,tally:re,standing:$e,measureLine:le,nextChapterAt:V,tomeOpen:oe,setTomeOpen:de}=U,[E,He]=c.useState(a?"volume":"shelf"),[Le,Fe]=c.useState(!a),K=qs({openedAway:T,turnedToShelf:Le}),[Be,ce]=c.useState(!1),[r,M]=c.useState(null),[De,Re]=c.useState(ns),Ve=c.useCallback(s=>rs(s,n),[n]);ls(E==="volume"?a==null?void 0:a.id:null,G);const[g,pe]=c.useState("toc"),[Me,be]=c.useState(0);c.useEffect(()=>{pe("toc"),be(0)},[ne]);const Xe=s=>{pe(s),M(null),Y(null)},[_e,Y]=c.useState(null),I=E==="volume"&&!!a,Z=s=>{const t=te(g,s);t&&Xe(t)},J=c.useRef(null),We=s=>{var h;const t=(h=s.touches)==null?void 0:h[0];J.current=t?{x:t.clientX,y:t.clientY}:null},qe=s=>{var O;const t=(O=s.changedTouches)==null?void 0:O[0],h=J.current;if(J.current=null,!h||!t)return;const f=zs({dx:t.clientX-h.x,dy:t.clientY-h.y});f&&Z(f)};c.useEffect(()=>{A==null||A(I?{id:a.id,title:a.title}:null)},[I,a==null?void 0:a.id,a==null?void 0:a.title]),c.useEffect(()=>()=>A==null?void 0:A(null),[]);const L=s=>{s!==E&&(s==="shelf"&&Fe(!0),ce(!0),setTimeout(()=>{He(s),M(null),ce(!1)},180))},S=(r==null?void 0:r.kind)==="chapter"&&a?a.quests.find(s=>s.id===r.id):null,v=(()=>{if((r==null?void 0:r.kind)!=="task"||!a)return null;const s=a.quests.find(h=>h.id===r.questId),t=s==null?void 0:s.tasks.find(h=>h.id===r.id);return s&&t?{quest:s,task:t}:null})(),F=S??(a&&V>=0?a.quests[V]:null),X=(()=>{if(E==="shelf"){if((r==null?void 0:r.kind)==="campaign"||(r==null?void 0:r.kind)==="offered"){const s=[...Ae,...Se].find(t=>t.id===r.id);if(s)return{word:`Open ${s.title.length>26?`${s.title.slice(0,24)}…`:s.title}`,note:"turn to its page",onPress:()=>{Te(s.id),L("volume")}}}if((r==null?void 0:r.kind)==="read"){const s=os.find(t=>t.key===r.key);if(s)return{word:`Open ${s.title}`,note:s.line,onPress:()=>de(s.key)}}return(r==null?void 0:r.kind)==="new"?d?{word:"Write it here",note:"seven questions make it whole, and it stands beside the others",onPress:()=>d()}:{word:"Take it to the Watch",note:"a new campaign is argued at the table before it is written",onPress:()=>y==null?void 0:y()}:(r==null?void 0:r.kind)==="step"&&r.hit?{word:"Open the chapter",note:r.hit.quest.title,onPress:()=>l==null?void 0:l(r.hit.quest.id)}:a?{word:"Back to the book",note:a.title,onPress:()=>L("volume"),toBook:!0}:{word:"Take it to the Watch",note:"a first campaign is argued before it is written",onPress:()=>y==null?void 0:y()}}return S?{word:"Open the chapter",note:g==="road"?S.title:"its steps, its road, its board",onPress:()=>l==null?void 0:l(S.id)}:v?N?{word:"Open this step",note:v.quest.title,onPress:()=>N(v.quest.id,v.task.id)}:{word:"Open the chapter",note:v.quest.title,onPress:()=>l==null?void 0:l(v.quest.id)}:xe(U,n,{onTakeOffering:k,onWake:u,onUnseal:P,onSelectQuest:l,onGoToRoundTable:y})})(),he=E==="volume"?!v||!j||H?null:Ee(v.task.id)?e.jsx(D,{disabled:!0,note:Ie(Oe(v.task.id)).note,title:"This step is sealed by its own act, not by moving a card",children:"Sealed by the act"}):ze.filter(s=>s.key!==v.task.status).map(s=>e.jsx(D,{onPress:()=>j(v.quest.id,v.task.id,s.key),note:"on this board",title:`Move it to ${s.label}`,children:s.label},s.key)):null,Q=I?xe(U,n,{onTakeOffering:k,onWake:u,onUnseal:P,onSelectQuest:l,onGoToRoundTable:y}):null,B=Q&&ds(Q.word)?Q:null,_=I?cs(g,{offered:H,canTick:!!m,stateAct:!!B}):[],ee=_.includes("turn-back")?te(g,"back"):null,se=_.includes("turn-forward")?te(g,"forward"):null,Ge=e.jsxs(ps,{children:[e.jsx(D,{tone:"primary",onPress:X.onPress,note:X.note,children:X.word}),he||(E==="volume"?e.jsx(D,{onPress:()=>L("shelf"),note:"the facing page",children:"The shelf"}):a&&!X.toBook&&e.jsx(D,{onPress:()=>L("volume"),note:a.title,children:"The book"}))]}),Ue=()=>{const s=As(a,n);if(s.length===0)return e.jsx(me,{children:"No chapters carry steps yet — the board waits for work."});const t=Ss(s,Me,Ls),h=f=>{be(f),M(null)};return e.jsxs("div",{className:"lay-bse-board",children:[e.jsx("p",{className:"lay-bse-boardhint",children:Ts({phone:!0,direct:!0,canOpenStep:!!N,canSeal:!!m,canMove:!!j,offered:H})}),t.paged&&e.jsx("p",{className:"lay-bse-boardpage",children:$s(t)}),t.shown.map(f=>e.jsxs("section",{className:"lay-bse-boardch",children:[e.jsxs("div",{className:"lay-bse-boardhead",children:[R[a.quests.indexOf(f)]??""," · ",f.title]}),Hs(f).map(O=>e.jsxs("div",{className:"lay-bse-lane",children:[e.jsxs("div",{className:"lay-bse-lanelabel",children:[O.label," · ",O.count]}),O.tasks.map(W=>e.jsx(Gs,{task:W,quest:f,accent:a.accent,offered:H,canMove:_.includes("move-lane")&&!!j,open:_e===W.id,onOpen:()=>Y(W.id),onDone:()=>Y(null),onToggleTask:m,onOpenStep:N,onSelectQuest:l,onMoveTask:j},W.id)),O.hidden>0&&e.jsxs("p",{className:"lay-bse-laneempty",children:["+ ",O.hidden," more sealed"]})]},O.key))]},f.id)),t.paged&&e.jsxs("div",{className:"lay-bse-boardturns",children:[t.prev!==null&&e.jsx("button",{type:"button",className:"lay-bse-boardturn",onClick:()=>h(t.prev),children:"‹ Earlier chapters"}),t.next!==null&&e.jsx("button",{type:"button",className:"lay-bse-boardturn is-next",onClick:()=>h(t.next),children:"Next chapters ›"})]})]})},Ke=s=>M(t=>t&&t.kind===s.kind&&(t.id??t.key)===(s.id??s.key)?null:s);return e.jsxs("div",{className:`lay-bse${I?" is-book":""}`,children:[e.jsx("style",{children:Us}),e.jsxs(Vs,{name:"The Bookshelf",badge:bs.bookshelf,escapes:!oe,onSetDown:b,rail:I?null:Ge,bare:I,className:`${Be?"is-turning":""}${I?" is-book":""}`.trim(),sheetClass:E==="volume"&&a?`wear-${Cs(a)}`:"",sheetStyle:E==="volume"&&a?Os(a.id):void 0,children:[e.jsx("div",{className:"lay-bse-gutter","aria-hidden":"true"}),e.jsx("div",{className:"lay-bse-page",onTouchStart:I?We:void 0,onTouchEnd:I?qe:void 0,children:E==="volume"&&a?e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"lay-bse-x",onClick:()=>K==="room"?b==null?void 0:b():L("shelf"),"aria-label":K==="room"?ke:ve,title:K==="room"?ke:ve,children:"×"}),e.jsxs("div",{className:"lay-bse-head",style:{"--accent":a.accent},children:[e.jsx("div",{className:"lay-bse-ornament","aria-hidden":"true",children:hs(g)}),e.jsx("h2",{className:"lay-bse-title",children:a.title}),a.tagline&&e.jsx("p",{className:"lay-bse-tagline",children:a.tagline}),e.jsx("p",{className:"lay-bse-standing",children:$e}),e.jsx(ys,{epic:a,onSetSkill:z}),le&&e.jsx("p",{className:"lay-bse-measure",children:le})]}),H&&e.jsx("p",{className:"lay-bse-offer",children:"This road is on the offered shelf. Nothing in it is scheduled, counted, or on your list until you take it."}),a.id===us&&e.jsxs("button",{type:"button",className:"lay-bse-state engine-road-door",onClick:()=>fs(),children:[e.jsx("span",{className:"lay-bse-state-word",children:"Connect an AI (optional)"}),e.jsx("span",{className:"lay-bse-state-note",children:"your squire already answers; your own key saves the house’s allowance"})]}),B&&e.jsxs("button",{type:"button",className:"lay-bse-state",onClick:B.onPress,children:[e.jsx("span",{className:"lay-bse-state-word",children:B.word}),e.jsx("span",{className:"lay-bse-state-note",children:B.note})]}),e.jsxs("div",{className:"lay-bse-label",children:[ms(g),ie(g)&&e.jsxs("span",{className:"lay-bse-place",children:[" · ",ie(g).at," of ",ie(g).of]})]}),g==="toc"?e.jsxs(e.Fragment,{children:[a.quests.length===0?e.jsx(me,{children:"The book has no chapters yet."}):e.jsx("ol",{className:"lay-bse-chapters",children:a.quests.map((s,t)=>{const h=Ce(s,n),f=_s(s),O=(S==null?void 0:S.id)===s.id;return e.jsx("li",{children:e.jsxs("button",{type:"button",className:`lay-bse-chapter is-${h}${O?" is-selected":""}${t===V?" is-next":""}${($==null?void 0:$.questId)===s.id?" guide-lit":""}`,onClick:()=>l==null?void 0:l(s.id),title:`Open chapter ${R[t]??t+1}: ${s.title}`,children:[e.jsx("span",{className:"lay-bse-numeral",children:R[t]??t+1}),e.jsxs("span",{className:"lay-bse-chbody",children:[e.jsx("span",{className:"lay-bse-chtitle",children:s.title}),ge(s.id)&&e.jsx(gs,{text:ge(s.id),className:"lay-bse-chgloss"}),e.jsxs("span",{className:"lay-bse-chmeta",children:[s.difficulty??"novice"," · ",h==="closed"?"closed":h==="locked"?xs(s,i,n):`${f.done} of ${f.total} steps sealed`]})]}),t===V&&e.jsx("span",{className:"lay-bse-ribbon","aria-hidden":"true"}),f.total>0&&h!=="locked"&&e.jsx("span",{className:"lay-bse-inkbar","aria-hidden":"true",children:e.jsx("span",{style:{width:`${f.percent??0}%`}})})]})},s.id)})}),F&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lay-bse-label",children:[R[a.quests.indexOf(F)]??""," · ",F.title]}),e.jsx("ul",{className:"lay-bse-steps",children:F.tasks.map(s=>{const t=_.includes("tick")?Ne(s,{canSeal:!!m,offered:H}):null;return e.jsxs("li",{className:`lay-bse-step is-${s.status}`,children:[t?e.jsx("button",{type:"button",className:`lay-bse-step-ring is-press is-${s.status}`,"aria-label":`${t.act==="seal"?"Seal":"Take the seal off"}: ${s.title}`,title:t.title,onClick:()=>m(F.id,s.id)}):e.jsx("span",{className:"lay-bse-step-ring","aria-hidden":"true"}),e.jsx("span",{className:"lay-bse-step-title",children:s.title}),e.jsxs("span",{className:"lay-bse-step-meta",children:[s.effort??"medium",ks(s)?" · habit":"",s.status==="waiting"?" · in other hands":""]})]},s.id)})})]})]}):g==="road"?e.jsx(vs,{book:a,epics:i,statuses:n,today:w??ws(),onSelectQuest:s=>l==null?void 0:l(s),onSetWaits:o,titleAct:"open it"}):g==="board"?Ue():e.jsx(js,{book:a}),e.jsxs("p",{className:"lay-bse-colophon",children:["This library · ",re]})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bse-stack",children:e.jsx(Ns,{epics:i,statuses:n,counts:Ve,councils:Es(),openId:ne,litId:($==null?void 0:$.bookId)??null,selects:!0,selected:r,pick:Ke,order:De,onOrder:Re})}),e.jsx("div",{className:"lay-bse-reading",children:e.jsx(Is,{epics:i,meta:p,onOpenStep:l,onOpenNotes:C})}),e.jsxs("p",{className:"lay-bse-colophon",children:["This library · ",re]})]})}),I?e.jsxs(e.Fragment,{children:[ee&&e.jsx("button",{type:"button",className:"lay-bse-turn is-back",onClick:()=>Z("back"),"aria-label":`Turn back to ${q(ee)}`,title:`Turn back to ${q(ee)}`,children:"‹"}),se&&e.jsx("button",{type:"button",className:"lay-bse-turn is-forward",onClick:()=>Z("forward"),"aria-label":`Turn to ${q(se)}`,title:`Turn to ${q(se)}`,children:"›"})]}):e.jsx("button",{type:"button",className:"lay-bse-corner",onClick:()=>L(E==="volume"?"shelf":"volume"),"aria-label":E==="volume"?"Turn to the shelf":"Turn to the book"})]}),e.jsx(Ws,{tomeOpen:oe,onClose:()=>de(null)})]})}function Gs({task:i,quest:p,accent:C,offered:n,canMove:w,open:x,onOpen:l,onDone:y,onToggleTask:d,onOpenStep:k,onSelectQuest:u,onMoveTask:P}){const j=Ne(i,{canSeal:!!d,offered:n}),N=c.useRef(null);N.current=w?l:null;const m=c.useRef(null);m.current||(m.current=Ms(()=>{var b;return(b=N.current)==null?void 0:b.call(N)}));const o=w?m.current:null;return e.jsxs("div",{className:`lay-bse-slip is-${i.status}${x?" is-moving":""}`,style:{"--accent":C},children:[j?e.jsx("button",{type:"button",className:`lay-bse-slipring is-${i.status}`,"aria-label":`${j.act==="seal"?"Seal":"Take the seal off"}: ${i.title}`,title:j.title,onClick:()=>d(p.id,i.id)}):e.jsx("span",{className:`lay-bse-slipring is-still is-${i.status}`,"aria-hidden":"true"}),e.jsx("button",{type:"button",className:"lay-bse-slippress","data-holdable":o?"":void 0,"aria-haspopup":o?"true":void 0,"aria-expanded":o?x:void 0,title:o?"Open this step. Press and hold it to move it to another lane.":void 0,onClick:()=>{o!=null&&o.takeClick()||(k?k(p.id,i.id):u==null||u(p.id))},onPointerDown:o==null?void 0:o.onPointerDown,onPointerMove:o==null?void 0:o.onPointerMove,onPointerUp:o==null?void 0:o.onPointerUp,onPointerCancel:o==null?void 0:o.onPointerCancel,onTouchEnd:o==null?void 0:o.onTouchEnd,onContextMenu:o?b=>{b.preventDefault(),l()}:void 0,children:i.title}),x&&e.jsxs("div",{className:"lay-bse-lanes",role:"group","aria-label":`Move ${i.title} to another lane`,children:[Ee(i.id)?e.jsx("p",{className:"lay-bse-lanes-sealed",children:Ie(Oe(i.id)).note}):ze.map(b=>b.key===i.status?e.jsxs("span",{className:"lay-bse-lane-here","aria-current":"true",children:[b.label," · it stands here"]},b.key):e.jsxs("button",{type:"button",className:"lay-bse-lane-to",onClick:()=>{P(p.id,i.id,b.key),y()},children:["Move to ",b.label]},b.key)),e.jsx("button",{type:"button",className:"lay-bse-lane-to is-leave",onClick:y,children:"Leave it where it is"})]})]})}const Us=`
.lay-bse .lay-lift-sheet { left: 0; right: 6px; border-radius: 0 6px 0 0; box-shadow: inset 14px 0 24px -18px rgba(0, 0, 0, 0.55), 0 -12px 40px rgba(0, 0, 0, 0.65); }
/* the body is NOT a containing block (2026-10-02): the gutter and the corner
   are its children in the DOM and stand on the sheet, so they neither scroll
   with the page nor stop at its first screen */
.lay-bse .lay-lift-body { padding-left: 34px; transition: opacity 0.18s ease, transform 0.18s ease; }
.lay-bse.is-turning .lay-lift-body, .lay-bse .is-turning .lay-lift-body { opacity: 0; transform: translateX(12px); }
/* THE BINDING RUNS THE WHOLE SHEET (his markup of 2026-10-02, B: "extend the
   books inner binding all the way down the screen"). It stood inside the
   scrolling body, so it was the first screen's height and the page scrolled
   out from under it; it is the sheet's own now — top to bottom, behind the
   rail's buttons too, which step right to clear it; it starts under the head
   (48px), so Set it down keeps its first letter. */
.lay-bse .lay-bse-gutter { position: absolute; left: 0; top: 48px; bottom: 0; width: 22px; z-index: 5; pointer-events: none; background: linear-gradient(90deg, #b9a47a, #8f7a52 60%, #6f5d3c); box-shadow: inset -4px 0 8px rgba(0, 0, 0, 0.35); }
.lay-bse .lay-rail { padding-left: calc(22px + 0.5rem); }
/* THE RAIL RESTS ON THE BAR (C: "move the two buttons down to rest above the
   bar"). The family's rail pads its foot by the home indicator's inset, and
   its clearance margin already stands on a bar that clears the same inset,
   so the inset was paid twice and the buttons floated a thumb's width above
   the bar (measured on his phone: 34pt). The clearance itself stays the
   family's one copy (tests/floor.test.js); only the inset leaves this foot. */
.lay-bse .lay-rail { padding-bottom: 0.55rem; }
/* the folded corner (.lay-bse-corner, 44px at the top right) stands over this line's end at large text: its width is kept clear on both sides, so the line wraps short of it and stays centred (tests/facingcorner.test.js) */
.lay-bse .lay-bse-facing { display: block; margin: 0 44px 0.2rem; padding: 0; border: 0; background: none; font-family: 'Cinzel', Georgia, serif; font-size: var(--lay-fs-fine); letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); cursor: pointer; min-height: 44px; }
.lay-bse .lay-bse-title { margin: 0; font-family: 'Cinzel', Georgia, serif; font-size: 24px; line-height: 1.2; color: var(--ink); }
.lay-bse .lay-bse-tagline { margin: 0.15rem 0 0.4rem; font-family: 'IM Fell English', Georgia, serif; font-style: italic; font-size: 15px; color: var(--ink-dim); }
/* THE HEAD'S THREE ROWS ARE TWO QUIET LINES (the squire's reading of the
   Inspection, 2026-11-10, row study-p-book: the head stacked a standing word,
   a skill line with a boxed 44px Change button and a chapter count before the
   tab strip, about 95px of a phone). The reading asked for one line; the
   words are 390px at the family's line size and the page is 330, and a run
   left to wrap broke the count at its hyphen (measured), so the count keeps a
   line of its own: "Bound · Grows the skill CRAFT Change", then "Twenty-five
   chapters, eight sealed.", about 40px in all, in the page's dim ink. The markup is
   untouched (the standing, the desk's own VolumeSkillLine, the measure); the
   standing and the skill line are drawn inline here.
   CHANGE IS A WORD IN THE LINE, NOT A BOX IN THE HEAD: the page's gold,
   underlined, and still a 44px press by the family's remedy for a small
   control (an unseen pad on the press itself; it reaches up over the title's
   own lines, which take no press, and only 5px down, so it never lies on the
   tab strip under the head). Pressed, it unfolds the same picker under the
   line. */
.lay-bse .lay-bse-standing { display: inline; margin: 0; font-size: var(--lay-fs-line); line-height: 1.5; color: var(--ink-dim); }
.lay-bse .lay-bse-measure { margin: 0; font-size: var(--lay-fs-line); line-height: 1.5; color: var(--ink-dim); }
.lay-bse .lay-bse-head .volume-skill-line,
.lay-bse .lay-bse-head .volume-skill-row { display: inline; margin: 0; }
.lay-bse .lay-bse-head .volume-skill-line::before { content: ' · '; font-size: var(--lay-fs-line); color: var(--ink-dim); }
.lay-bse .lay-bse-head .volume-skill-fact { font-size: var(--lay-fs-line); line-height: 1.5; color: var(--ink-dim); }
.lay-bse .lay-bse-head .volume-skill-name { color: var(--ink); }
.lay-bse .lay-bse-head .volume-skill-change {
  position: relative; min-width: 0; min-height: 0; margin: 0 0 0 0.5em; padding: 0; border: 0; border-radius: 2px; background: none;
  font-size: var(--lay-fs-fine); letter-spacing: 0.08em; text-transform: uppercase; color: var(--gold);
  text-decoration: underline; text-underline-offset: 3px;
}
.lay-bse .lay-bse-head .volume-skill-change::after { content: ''; position: absolute; inset: -29px -12px -5px; }
.lay-bse .lay-bse-head .volume-skill-picker { margin: 0.4rem 0 0.3rem; }
.lay-bse .lay-bse-offer { margin: 0.2rem 0 0.4rem; font-size: 12.5px; color: var(--ink-dim); }
.lay-bse .lay-bse-label { margin: 0.7rem 0 0.2rem; padding-bottom: 3px; border-bottom: 1px solid rgba(43, 32, 19, 0.35); font-family: 'Cinzel', Georgia, serif; font-size: var(--lay-fs-fine); letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
.lay-bse .lay-bse-chapters, .lay-bse .lay-bse-steps { list-style: none; margin: 0; padding: 0; }
.lay-bse .lay-bse-chapter { position: relative; display: flex; align-items: center; gap: 0.4rem; width: 100%; min-height: 48px; padding: 0.3rem 0; border: 0; border-bottom: 1px solid rgba(43, 32, 19, 0.18); background: none; color: var(--ink); font: inherit; text-align: left; cursor: pointer; }
.lay-bse .is-selected { background: rgba(122, 92, 14, 0.10); border-radius: 6px; }
.lay-bse .lay-bse-chapter.is-closed .lay-bse-chtitle { color: var(--ink-dim); text-decoration: line-through; }
.lay-bse .lay-bse-chapter.is-locked .lay-bse-chtitle { color: var(--ink-dim); }
.lay-bse .lay-bse-numeral { flex: none; width: 30px; font-family: 'Cinzel', Georgia, serif; text-align: center; color: var(--ink-dim); }
.lay-bse .lay-bse-chapter.is-next .lay-bse-numeral { color: var(--gold); }
.lay-bse .lay-bse-chbody { flex: 1 1 auto; min-width: 0; }
.lay-bse .lay-bse-chtitle { display: block; font-size: 15px; line-height: 1.25; }
.lay-bse .lay-bse-chmeta { display: block; font-size: var(--lay-fs-fine); color: var(--ink-dim); }
.lay-bse .lay-bse-chgloss { margin: 0.1rem 0 0; color: var(--ink-dim); }
.lay-bse .lay-bse-ribbon { flex: none; width: 10px; height: 22px; background: #9b3b22; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%); }
.lay-bse .lay-bse-inkbar { flex: none; width: 56px; height: 4px; border-radius: 2px; background: rgba(43, 32, 19, 0.2); overflow: hidden; }
.lay-bse .lay-bse-inkbar > span { display: block; height: 100%; background: var(--gold); }
.lay-bse .lay-bse-step { display: flex; align-items: center; gap: 0.5rem; min-height: 44px; padding: 0.2rem 0; border-bottom: 1px solid rgba(43, 32, 19, 0.18); }
.lay-bse .lay-bse-step-ring { flex: none; width: 18px; height: 18px; border: 2px solid var(--ink); border-radius: 50%; }
.lay-bse .lay-bse-step.is-done .lay-bse-step-ring { background: #9b3b22; border-color: #9b3b22; }
.lay-bse .lay-bse-step.is-waiting .lay-bse-step-ring { border-style: dashed; opacity: 0.6; }
.lay-bse .lay-bse-step-title { flex: 1 1 auto; min-width: 0; font-size: 14.5px; line-height: 1.25; }
.lay-bse .lay-bse-step.is-done .lay-bse-step-title { color: var(--ink-dim); text-decoration: line-through; }
.lay-bse .lay-bse-step-meta { flex: none; font-size: var(--lay-fs-fine); color: var(--ink-dim); }
.lay-bse .lay-bse-colophon { margin: 0.8rem 0 0.4rem; text-align: right; font-family: 'IM Fell English', Georgia, serif; font-style: italic; font-size: 12px; color: var(--ink-dim); }
/* THE BOARD (B106; mended by D498 = B, 12 Nov 2026): the hint, a chapter
   head, three lane labels, each step a parchment slip pinned to its lane, its
   whole title a 44px press that chooses it and its ring a 44px press that
   seals it; a few chapters to a page, the presses for the others at the foot.
   Every ground here is opaque (the phone's no-see-through law). */
.lay-bse .lay-bse-boardhint { margin: 0.2rem 0 0.5rem; font-family: 'IM Fell English', Georgia, serif; font-style: italic; font-size: 14.5px; line-height: 1.35; color: var(--ink); }
.lay-bse .lay-bse-boardpage { margin: 0 0 0.2rem; font-size: var(--lay-fs-fine); letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-dim); }
.lay-bse .lay-bse-boardch { margin: 0.2rem 0 0.8rem; }
.lay-bse .lay-bse-boardhead { margin: 0.4rem 0 0.1rem; font-family: 'Cinzel', Georgia, serif; font-size: 15px; color: var(--ink); }
.lay-bse .lay-bse-lanelabel { margin: 0.45rem 0 0.1rem; font-size: var(--lay-fs-fine); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-dim); }
.lay-bse .lay-bse-slip { position: relative; display: flex; align-items: flex-start; margin: 0.55rem 0 0.45rem; border: 1px solid #a08a5c; border-radius: 2px; background: #f1e7cc; box-shadow: 0 1px 3px rgba(43, 32, 19, 0.25); }
.lay-bse .lay-bse-slip::before { content: ''; position: absolute; top: -4px; left: 50%; width: 7px; height: 7px; margin-left: -3.5px; border-radius: 50%; background: var(--accent, var(--gold)); }
.lay-bse .lay-bse-slip.is-selected { background: #e6d6ad; border-radius: 2px; box-shadow: 0 0 0 2px var(--gold); }
.lay-bse .lay-bse-slipring { flex: none; position: relative; width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; }
.lay-bse .lay-bse-slipring::after { content: ''; position: absolute; left: 13px; top: 13px; width: 18px; height: 18px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 50%; background: #fbf6e8; }
.lay-bse .lay-bse-slipring.is-done::after { background: #9b3b22; border-color: #9b3b22; }
.lay-bse .lay-bse-slipring.is-waiting::after { border-style: dashed; }
.lay-bse .lay-bse-slipring.is-still { cursor: default; }
.lay-bse .lay-bse-slippress { flex: 1 1 auto; min-width: 0; min-height: 44px; padding: 0.6rem 0.65rem 0.6rem 0; border: 0; background: none; font: inherit; font-size: 14.5px; line-height: 1.3; color: var(--ink); text-align: left; overflow-wrap: anywhere; cursor: pointer; }
.lay-bse .lay-bse-slip.is-done .lay-bse-slippress { color: var(--ink-dim); }
/* THE HELD SLIP'S LANES (N14-01's answer; src/openBook.js): the hold must not be spent selecting the title or on
   iOS's own callout; the list stands under the slip, solid, each lane a 44px press, the lane it stands in marked
   and not a press */
.lay-bse .lay-bse-slippress[data-holdable] { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
.lay-bse .lay-bse-slip.is-moving { flex-wrap: wrap; }
.lay-bse .lay-bse-lanes { flex: 1 0 100%; display: grid; gap: 6px; padding: 6px 8px 8px; background: #f8f1dc; border-top: 1px solid #a08a5c; }
.lay-bse .lay-bse-lane-to { min-height: 44px; padding: 0 12px; font: inherit; font-size: 15px; text-align: left; color: #2b2013; background: #efe3c2; border: 1px solid #b59a63; border-radius: 6px; cursor: pointer; }
.lay-bse .lay-bse-lane-to.is-leave { color: #5a4a32; background: #f8f1dc; font-style: italic; }
.lay-bse .lay-bse-lane-to:focus-visible { outline: 2px solid #5f460a; outline-offset: 2px; }
.lay-bse .lay-bse-lane-here { display: flex; align-items: center; min-height: 44px; padding: 0 12px; font-size: 15px; color: #5a4a32; border: 1px dashed #b59a63; border-radius: 6px; }
.lay-bse .lay-bse-lanes-sealed { margin: 0; padding: 6px 4px; font-size: 14px; line-height: 1.4; color: #5a4a32; }
.lay-bse .lay-bse-slipring:focus-visible, .lay-bse .lay-bse-slippress:focus-visible { outline: 2px solid var(--gold); outline-offset: -2px; }
.lay-bse .lay-bse-boardturns { display: flex; gap: 0.5rem; margin: 0.3rem 0 0.6rem; }
.lay-bse .lay-bse-boardturn { min-height: 44px; padding: 0 0.9rem; border: 1px solid #a08a5c; border-radius: 3px; background: #f1e7cc; font-family: 'Cinzel', Georgia, serif; font-size: 13px; letter-spacing: 0.04em; color: var(--ink); cursor: pointer; }
.lay-bse .lay-bse-boardturn.is-next { margin-left: auto; }
.lay-bse .lay-bse-laneempty { margin: 0.2rem 0; font-size: var(--lay-fs-fine); color: var(--ink-dim); }
/* THE CORNER TURNS FROM THE TOP RIGHT (A, the same markup: "move the crease
   triangle to the top right"). It stands on the sheet, under the head, and
   stays there while the page scrolls. */
.lay-bse .lay-bse-corner { position: absolute; right: 0; top: 48px; width: 44px; height: 44px; border: 0; padding: 0; z-index: 5; background: linear-gradient(45deg, #e2d3ae 50%, #b9a47a 50%); box-shadow: -2px 2px 6px rgba(0, 0, 0, 0.2); cursor: pointer; }

/* THE OPEN BOOK IN HIS OWN SHAPE (N14-01; the law is src/openBook.js). The binding runs to the top of the glass:
   no head, strip, ribbon or rail, the sheet from the top edge (under the safe area) to the glass's foot, its own
   foot as tall as the squire's bar, which stands on the page (\`--bar-clearance\`, the bar's own published top).
   The same rules at every phone width: the layout grows with the glass and never changes shape. Every press here
   is 44px and SOLID, since the page's words pass under the × and the corners and no layer on the phone is
   see-through. */
.lay-bse.is-book .lay-lift-sheet { top: 0; right: 0; border-radius: 0; padding-top: env(safe-area-inset-top, 0px); padding-bottom: var(--bar-clearance, 0px); }
.lay-bse.is-book .lay-lift-body { padding-top: 8px; padding-bottom: 60px; }
/* the binding itself runs to the top too: the gutter stood at 48px, under the head that is gone */
.lay-bse.is-book .lay-bse-gutter { top: 0; }
.lay-bse.is-book .lay-bse-head { padding: 0 46px; }
.lay-bse .lay-bse-x {
  position: fixed; top: calc(env(safe-area-inset-top, 0px) + 6px); right: 10px; z-index: 6;
  width: 44px; height: 44px; padding: 0; border-radius: 50%;
  font: inherit; font-size: 1.3rem; line-height: 1; color: #2b2013;
  background: #f3e8cc; border: 1px solid #c9a25a; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25); cursor: pointer;
}
.lay-bse .lay-bse-turn {
  position: fixed; bottom: calc(var(--bar-clearance, 0px) + 8px); z-index: 6;
  width: 44px; height: 44px; padding: 0;
  font: inherit; font-size: 1.4rem; line-height: 1; color: #2b2013;
  background: #f3e8cc; border: 1px solid #b59a63; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25); cursor: pointer;
}
/* a page's corner: the back one turned up at the gutter's side, the forward one at the fore-edge */
.lay-bse .lay-bse-turn.is-back { left: 30px; border-radius: 4px 22px 22px 4px; }
.lay-bse .lay-bse-turn.is-forward { right: 10px; border-radius: 22px 4px 4px 22px; }
.lay-bse .lay-bse-x:focus-visible, .lay-bse .lay-bse-turn:focus-visible { outline: 2px solid #5f460a; outline-offset: 2px; }
.lay-bse .lay-bse-place { color: #5a4a32; letter-spacing: 0.08em; }
.lay-bse .lay-bse-state {
  display: grid; gap: 2px; width: 100%; min-height: 44px; margin: 8px 0 4px; padding: 8px 12px;
  font: inherit; text-align: center; color: #2b2013; background: #f8f1dc; border: 1px solid #b59a63; border-radius: 6px; cursor: pointer;
}
.lay-bse .lay-bse-state-word { font-family: 'Cinzel', Georgia, serif; font-size: 15px; }
.lay-bse .lay-bse-state-note { font-size: 13px; font-style: italic; color: #5a4a32; }
/* a step ticked by hand: the 18px ring drawn inside a 44px press */
.lay-bse .lay-bse-step-ring.is-press {
  width: 44px; height: 44px; margin: -13px -6px -13px -13px; padding: 0; border: 0; border-radius: 50%;
  background: none; display: grid; place-items: center; cursor: pointer;
}
.lay-bse .lay-bse-step-ring.is-press::before { content: ''; width: 18px; height: 18px; border: 2px solid var(--ink); border-radius: 50%; box-sizing: border-box; }
.lay-bse .lay-bse-step.is-done .lay-bse-step-ring.is-press { background: none; }
.lay-bse .lay-bse-step.is-done .lay-bse-step-ring.is-press::before { background: #9b3b22; border-color: #9b3b22; }
.lay-bse .lay-bse-step-ring.is-press:focus-visible { outline: 2px solid #5f460a; outline-offset: -4px; }
`;export{sa as default};
