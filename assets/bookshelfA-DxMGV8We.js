import{r as d,j as e}from"./styles-DZxd1L5p.js";import{dL as ne,dM as $,dN as Re,dO as Fe,dP as He,dQ as he,dR as Ve,by as W,dS as J,m as Me,bS as _e,bT as V,dT as je,dU as de,dV as Ne,dW as ze,dX as De,dY as Xe,dZ as Ge,r as Ke,d_ as Ye,d$ as qe,e0 as Ze,e1 as Ue,bV as Je,bW as Qe,e2 as ea,e3 as aa,e4 as oa,e5 as ce,e6 as fe,e7 as be,e8 as pe,e9 as ye,ea as la,eb as sa,ec as ta,ed as ra,ee as ia,i as Z,ef as na,eg as ha,eh as da,ei as ca,ej as me,ek as fa,el as ba,s as ke,em as pa,en as ya}from"./index-DOXPhGzF.js";import{B as ma}from"./BookOfTheLoop-D2xfzzBF.js";const ka=a=>ya(a,{max:60}),Ce=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV"],ge="__a-book-to-be-written__",U={shelf:{label:"Shelf order",fn:(a,r)=>ye(a)-ye(r)},alpha:{label:"A–Z",fn:(a,r)=>a.title.localeCompare(r.title)},difficulty:{label:"Difficulty",fn:(a,r)=>pe(r)-pe(a)},left:{label:"Tasks left",fn:(a,r)=>be(r)-be(a)},tier:{label:"Stature",fn:(a,r)=>ce[fe(r)]-ce[fe(a)]}},ue=[{key:"todo",label:"To do"},{key:"waiting",label:"In other hands"},{key:"done",label:"Sealed"}],ga={toc:"Every chapter of this volume, in order. Tap one to open it.",road:"What must be sealed first, on the calendar — tap a title to open it, the ✒ to say what it waits on.",board:"Arrange a chapter’s steps: to do, in other hands, sealed.",register:"What this campaign still owes, grouped by kind."},xe=[...la.map(a=>({key:a.key,word:a.label,gloss:ga[a.key],offering:!0})),{key:"brief",word:"The brief",gloss:"This campaign’s standing instructions — what your squire reads before it helps.",offering:!1},{key:"chats",word:"The chats",gloss:"File a conversation here before anyone has decided what it meant.",offering:!1},{key:"volume",word:"This volume",gloss:"What the book is for, what it has earned, and the verbs that end it.",offering:!1}];function ua({book:a,epics:r,statuses:b,titleEdit:i,setTitleEdit:p,onEditQuest:m,onSelectQuest:h,onAddQuest:c}){return a.quests.length===0?e.jsx(V,{children:"This volume holds no chapters yet. Take it to the Watch, or write the first chapter below."}):e.jsxs(e.Fragment,{children:[e.jsx("ol",{className:"lay-bookshelf-a-chapters",children:a.quests.map((t,g)=>{const s=b.get(t.id)??t.status,k=ta(t),n=s==="locked",j=s==="complete";return i===t.id?e.jsx("li",{className:"lay-bookshelf-a-ch-row",children:e.jsx(je,{value:t.title,onSave:S=>{m==null||m(t.id,S),p(null)},onCancel:()=>p(null)})},t.id):e.jsxs("li",{className:"lay-bookshelf-a-ch-row",children:[e.jsxs("button",{type:"button",className:`lay-bookshelf-a-ch chapter-${s}`,onClick:()=>h(t.id),disabled:n,title:n?`A sealed chapter — it ${ra(t,r,b)}`:`Open ${t.title}`,children:[e.jsxs("span",{className:"lay-bookshelf-a-numeral",children:[Ce[g]??g+1,"."]}),e.jsxs("span",{className:"lay-bookshelf-a-ch-words",children:[e.jsx("span",{className:"lay-bookshelf-a-ch-title",children:n?"A Sealed Chapter":t.title}),!n&&k.total>0&&e.jsx("span",{className:"lay-bookshelf-a-ch-bar","aria-hidden":"true",children:e.jsx("span",{style:{width:`${k.percent}%`}})})]}),e.jsx("span",{className:"lay-bookshelf-a-folio",children:j?"✓":n?"🔒":`${k.done}/${k.total}`})]}),m&&!n&&e.jsx("button",{type:"button",className:"lay-bookshelf-a-ch-quill","aria-label":`Rename "${t.title}"`,title:"Rename this chapter, right here",onClick:()=>p(t.id),children:"✒"})]},t.id)})}),c&&e.jsx(ia,{onAdd:t=>c(a.id,t)})]})}function xa({book:a,statuses:r,onSelectQuest:b,onMoveTask:i,say:p}){const m=a.quests.filter(h=>r.get(h.id)!=="locked"&&h.tasks.some(c=>!Z(c))).sort((h,c)=>{const t=g=>g.tasks.some(s=>s.status!=="done"&&!Z(s));return(t(c)?1:0)-(t(h)?1:0)});return m.length===0?e.jsx(V,{children:"No chapters carry steps yet — the board waits for work."}):e.jsx("div",{className:"lay-bookshelf-a-board",children:m.map(h=>{const c=h.tasks.filter(s=>!Z(s)),t=c.filter(s=>s.status==="done"),g=[...c.filter(s=>s.status!=="done"),...t.slice(0,5)];return e.jsxs("section",{className:"lay-bookshelf-a-board-chapter",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-a-board-head",onClick:()=>b(h.id),title:"Open the chapter",children:h.title}),e.jsx("ul",{className:"lay-bookshelf-a-board-list",children:g.map(s=>{var k;return e.jsxs("li",{className:"lay-bookshelf-a-step",children:[e.jsx("span",{className:"lay-bookshelf-a-step-title",children:s.title}),i?e.jsx("div",{className:"lay-bookshelf-a-lanes",role:"group","aria-label":`Where "${s.title}" stands`,children:ue.map(n=>e.jsx("button",{type:"button",className:`lay-bookshelf-a-lane${s.status===n.key?" on":""}`,"aria-pressed":s.status===n.key,disabled:s.status===n.key,onClick:()=>{i(h.id,s.id,n.key),na(s.id)||p(`Moved to ${n.label.toLowerCase()}.`)},title:`Walk this step to ${n.label}`,children:n.label},n.key))}):e.jsx("span",{className:"lay-bookshelf-a-lane-flat",children:((k=ue.find(n=>n.key===s.status))==null?void 0:k.label)??s.status})]},s.id)})}),t.length>5&&e.jsxs("p",{className:"lay-bookshelf-a-board-more",children:["+ ",t.length-5," more sealed"]})]},h.id)})})}function wa({book:a,bookBound:r,onStrike:b,onVault:i,onWake:p,onUnseal:m,onGoToRoundTable:h,onBind:c,ending:t,setEnding:g,typed:s,setTyped:k,say:n}){const j=ha(a),S=da(a,{canStrike:!!b,isStanding:ca(a),isOffered:$(a)});return e.jsxs("div",{className:"lay-bookshelf-a-volume",children:[a.description&&e.jsx("p",{className:"lay-bookshelf-a-desc",children:a.description}),!$(a)&&!r&&!J(a)&&e.jsxs("p",{className:"lay-bookshelf-a-hint",children:[!me(a)&&!fa(a)?"A scroll still — its goal wears no date and its story is untold. Give the boss a real deadline and the book a real description, and the clasp will appear.":me(a)?"A scroll still — its story is untold. Tell the book what it is for and what done means, and the clasp will appear.":"A scroll still — give the goal a real date (a sworn quarter, a dated boss, a hard deadline), and the clasp will appear."," ","Or take the whole plan to the table first — it may be worth binding, or worth setting down."]}),e.jsxs("p",{className:"lay-bookshelf-a-xp",children:[j.earned,"/",j.potential," ",ba.steps," earned in this volume"]}),!r&&J(a)&&!$(a)&&e.jsx("button",{type:"button",className:"lay-bookshelf-a-primary",onClick:()=>c==null?void 0:c(),title:"The goal wears a date and tells its story — perform the binding ceremony",children:"⚭ Perform the Binding"}),e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>h==null?void 0:h(a.id),title:"Take this plan to the table: are the remaining chapters the right ones? Finished steps are history and are never re-opened.",children:"⚔ Review this plan at the Watch’s table"}),S.show&&e.jsxs("div",{className:"lay-bookshelf-a-verdicts",children:[Ne(a)?e.jsxs(e.Fragment,{children:[e.jsxs("p",{className:"lay-bookshelf-a-state",children:["Closed ",ke(a.sealedAt)," — ",pa(a)]}),e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>{m==null||m(a.id),n("Reopened — the road is back in your days.")},title:"Reopen it. The ending is kept for the next closing and the road returns to your days — use this if you closed it by mistake.",children:"Reopen it"})]}):ze(a)?e.jsxs(e.Fragment,{children:[e.jsxs("p",{className:"lay-bookshelf-a-state",children:["Planned since ",ke(a.vaultedAt)," — out of your days until you begin it."]}),e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>{p==null||p(a.id),n("Begun — it is in your days again.")},children:"Begin it"})]}):e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>{i==null||i(a.id),n("Marked planned — it waits with your plans.")},title:"Not yet — it leaves your days and waits with the plans until you are ready to walk it. Reversible.",children:"Mark it planned"}),S.strike&&(t===a.id?e.jsxs("div",{className:"lay-bookshelf-a-strike",children:[e.jsxs("label",{htmlFor:"lay-bookshelf-a-strike-field",children:["This cannot be undone. Type ",e.jsx("strong",{children:a.title})," to strike it:"]}),e.jsx("input",{id:"lay-bookshelf-a-strike-field",className:"lay-bookshelf-a-field",value:s,onChange:M=>k(M.target.value),placeholder:a.title,autoComplete:"off"}),e.jsxs("div",{className:"lay-bookshelf-a-strike-acts",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>{g(null),k("")},children:"Keep it"}),e.jsx("button",{type:"button",className:"lay-bookshelf-a-danger",disabled:s.trim()!==a.title,onClick:()=>{b(a.id),g(null),k("")},children:"Strike it"})]})]}):e.jsx("button",{type:"button",className:"lay-bookshelf-a-quiet",onClick:()=>{g(a.id),k("")},title:"Remove it entirely. There is no undo — take a copy from the Saddlebag first if you want one.",children:"Strike it"}))]})]})}function we({onAddEpic:a,onGoToRoundTable:r,onOpenQuestions:b=null}){return e.jsxs("div",{className:"lay-bookshelf-a-writing",children:[e.jsx("p",{className:"lay-bookshelf-a-epigraph",children:"Life is not over. There is always another volume."}),e.jsx("ol",{className:"lay-bookshelf-a-ghosts","aria-hidden":"true",children:[0,1,2].map(i=>e.jsxs("li",{children:[e.jsxs("span",{className:"lay-bookshelf-a-numeral",children:[Ce[i],"."]}),e.jsx("span",{className:"lay-bookshelf-a-ghost-line"})]},i))}),e.jsxs("p",{className:"lay-bookshelf-a-invite",children:[b?"Seven questions make it whole, and it stands beside the others. Or bring the idea to the Watch — the seats will argue what it demands, what it trains, and whether now is its time. ":"What this book holds is not decided alone. Bring the idea to the Watch — the seats will argue what it demands, what it trains, and whether now is its time. ",a?"Or take the quill and write it plainly.":"Or voice the campaign to your squire — a spoken volume is written whole."]}),b&&e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>b(),title:"Answer seven questions and the quest is made",children:"⚔ Take it to the Watch"}),!b&&r&&e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>r(),title:"Have the idea argued before you commit to it — at the Watch",children:"⚔ Take it to the Watch"}),a&&e.jsx(sa,{onAdd:i=>a(i)})]})}function Ca({epics:a,statuses:r,openTo:b,onSelectQuest:i,onGoToRoundTable:p,onOpenQuestions:m=null,onBind:h,onTakeOffering:c,offerPlacement:t,onAddQuest:g,onAddEpic:s,onMoveTask:k,onEditQuest:n,onEditEpic:j,onVault:S,onWake:M,onUnseal:Se,onStrike:Te,onSetWaits:Oe,today:Ie=null,onClose:N,onVolumeShown:Ae,onSetSkill:Be}){const[_,Ee]=d.useState("shelf"),C=d.useMemo(()=>{var o;return[...a??[]].sort(((o=U[_])==null?void 0:o.fn)??U.shelf.fn)},[a,_]),D=d.useMemo(()=>ne(C),[C]),X=d.useMemo(()=>C.filter($),[C]),Q=t==="B"||t==="lead",[T,R]=d.useState(()=>Re([...ne(C),...C],b)),u=T===ge,l=u?null:C.find(o=>o.id===T)??D[0]??X[0]??null;Fe(l==null?void 0:l.id,Ae);const w=l?$(l):!1,G=l?He(l):!1,v=d.useMemo(()=>w?xe.filter(o=>o.offering):xe,[w]),[y,B]=d.useState("toc"),ee=Math.max(0,v.findIndex(o=>o.key===y)),E=v[ee]??v[0],[F,x]=d.useState(null),[ae,L]=d.useState(null),[Le,oe]=d.useState(null),[Pe,le]=d.useState(""),[K,O]=d.useState(!1),[P,se]=d.useState(null),[Y,We]=d.useState(!1),[I,A]=d.useState(null);d.useEffect(()=>{B("toc"),L(null),oe(null),le(""),O(!1)},[T]),d.useEffect(()=>{v.some(o=>o.key===y)||B("toc")},[v,y]),d.useEffect(()=>{if(!P)return;const o=setTimeout(()=>se(null),3600);return()=>clearTimeout(o)},[P]),d.useEffect(()=>{const o=f=>{f.key==="Escape"&&(I?A(null):K?O(!1):F?x(null):N==null||N())};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[I,K,F,N]);const H=o=>se({at:Date.now(),text:o}),[te,re]=d.useState(null),q=l?he(l,r):null,z=l?Ve(l):null,$e=e.jsxs(e.Fragment,{children:[e.jsx(W,{onPress:()=>x("shelf"),note:"Every volume you are walking",title:"Back to the shelf — choose another volume",children:"‹ The shelf"}),l&&!u&&e.jsx(W,{onPress:()=>x("pages"),note:`You are on ${(E==null?void 0:E.word.toLowerCase())??"the chapters"}`,title:"Jump to a page of this volume by name",children:"The pages"}),u&&e.jsx(W,{tone:"primary",onPress:()=>p==null?void 0:p(),note:"The seats argue what it demands",title:"Have the idea argued before you commit to it",children:"⚔ The Watch"}),l&&w&&e.jsx(W,{tone:"primary",disabled:!c,onPress:()=>{c==null||c(l.id),H("Taken — this road is yours now.")},note:"Nothing of it is scheduled until you do",title:"Take this road — it becomes yours, sealed and shelved",children:"✦ Take this road"}),l&&!w&&!G&&J(l)&&e.jsx(W,{tone:"primary",onPress:()=>O(!0),note:"The realm never binds for you",title:"The goal wears a date and tells its story — perform the binding ceremony",children:"⚭ Bind it"})]});return e.jsxs("div",{className:"lay-bookshelf-a",role:"dialog","aria-modal":"true","aria-label":"The Bookshelf",children:[e.jsx("style",{children:va}),e.jsxs("div",{className:"lay-bookshelf-a-room-wrap",children:[e.jsxs("button",{type:"button",className:"lay-bookshelf-a-room",style:{backgroundImage:`url(${Me})`},onClick:N,onTouchStart:o=>{var f;return re(((f=o.touches[0])==null?void 0:f.clientY)??null)},onTouchEnd:o=>{var ie;const f=(ie=o.changedTouches[0])==null?void 0:ie.clientY;te!=null&&f!=null&&f-te>40&&(N==null||N()),re(null)},"aria-label":"Close the book — back to the room",title:"Back to the room",children:[e.jsx("span",{className:"lay-bookshelf-a-veil","aria-hidden":"true"}),e.jsx("span",{className:"lay-bookshelf-a-room-word",children:"the room ⌄"})]}),e.jsx(_e,{onClose:N,name:"the Bookshelf",kind:"bookshelf"})]}),e.jsx("div",{className:"lay-bookshelf-a-page",children:!l&&!u?e.jsxs("div",{className:"lay-bookshelf-a-body",children:[e.jsx(V,{children:"No campaigns are underway yet. A volume appears here the moment you begin one."}),e.jsx(we,{onAddEpic:s,onGoToRoundTable:p,onOpenQuestions:m})]}):e.jsxs(e.Fragment,{children:[e.jsx("header",{className:"lay-bookshelf-a-head",children:u?e.jsx("h2",{className:"lay-bookshelf-a-title",children:"A Book to Be Written"}):ae==="__volume__"?e.jsx(je,{value:l.title,subtitle:l.tagline??"",subtitleLabel:"the volume's one line…",onSave:o=>{j==null||j(l.id,o),L(null)},onCancel:()=>L(null)}):e.jsxs(e.Fragment,{children:[j&&!w?e.jsx("button",{type:"button",className:"lay-bookshelf-a-title lay-bookshelf-a-title-edit",onClick:()=>L("__volume__"),title:"Rename this volume, right here",children:l.title}):e.jsx("h2",{className:"lay-bookshelf-a-title",children:l.title}),l.tagline&&e.jsx("p",{className:"lay-bookshelf-a-tagline",children:l.tagline})]})}),!u&&e.jsxs("div",{className:"lay-bookshelf-a-standing",children:[z!=null&&z.total?e.jsxs("div",{className:"lay-bookshelf-a-progress",role:"progressbar","aria-valuenow":z.percent,"aria-valuemin":0,"aria-valuemax":100,"aria-valuetext":de(z),"aria-label":`${z.done} of ${z.total} steps done in this volume`,style:{"--accent":l.accent},children:[e.jsx("span",{className:"lay-bookshelf-a-track",children:e.jsx("span",{className:"lay-bookshelf-a-fill",style:{width:`${z.percent}%`}})}),e.jsx("span",{className:"lay-bookshelf-a-pct",children:de(z)})]}):null,e.jsxs("p",{className:"lay-bookshelf-a-counts",children:[q.done," of ",q.total," ",q.total===1?"chapter":"chapters"," won",w?" · offered — not yours yet":Ne(l)?" · closed":ze(l)?" · planned, out of your days":G?"":" · a scroll still, unbound"]})]}),!u&&e.jsx("div",{className:"lay-bookshelf-a-views",children:e.jsx(De,{page:Xe(y)?y:null,onChoose:B,fill:!0})}),!u&&E&&e.jsx("p",{className:"lay-bookshelf-a-gloss",children:E.gloss}),e.jsx("div",{className:"lay-bookshelf-a-body",children:u?e.jsx(we,{onAddEpic:s,onGoToRoundTable:p,onOpenQuestions:m}):e.jsxs(e.Fragment,{children:[w&&y==="toc"&&e.jsxs("div",{className:"lay-bookshelf-a-offer",children:[e.jsx("p",{children:"This road is on the offered shelf. It is not in your realm yet — nothing in it is scheduled, counted, or on your list until you take it."}),l.description&&e.jsx("p",{className:"lay-bookshelf-a-desc",children:l.description})]}),y==="toc"&&e.jsx(ua,{book:l,epics:a,statuses:r,titleEdit:ae,setTitleEdit:L,onEditQuest:w?null:n,onSelectQuest:i,onAddQuest:w?null:g}),y==="road"&&e.jsx(Ge,{book:l,epics:a,statuses:r,today:Ie??Ke(),onSelectQuest:i,onSetWaits:Oe}),y==="register"&&e.jsx(Ye,{book:l}),e.jsx(qe,{epic:l,onSetSkill:Be}),y==="board"&&e.jsx(xa,{book:l,statuses:r,onSelectQuest:i,onMoveTask:w?null:k,say:H}),y==="brief"&&e.jsx(Ze,{epic:l,scope:"epic"}),y==="chats"&&e.jsx(Ue,{scope:"epic",targetId:l.id,targetTitle:l.title}),y==="volume"&&e.jsx(wa,{book:l,bookBound:G,onStrike:Te,onVault:S,onWake:M,onUnseal:Se,onGoToRoundTable:p,onBind:()=>O(!0),ending:Le,setEnding:oe,typed:Pe,setTyped:le,say:H})]})})]})}),e.jsx("p",{className:"lay-bookshelf-a-said",role:"status","aria-live":"polite",children:(P==null?void 0:P.text)??""}),l&&!u&&v.length>1&&e.jsx(Je,{index:ee,total:v.length,onGo:o=>{var f;return B(((f=v[o])==null?void 0:f.key)??"toc")},labels:v.map(o=>o.word)}),e.jsx(Qe,{children:$e}),F==="shelf"&&e.jsxs("div",{className:"lay-bookshelf-a-chooser",role:"dialog","aria-label":"The shelf",children:[e.jsxs("header",{className:"lay-bookshelf-a-chooser-head",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-a-back",onClick:()=>x(null),children:"‹ Back"}),e.jsx("span",{className:"lay-bookshelf-a-chooser-title",children:"The Bookshelf"})]}),e.jsxs("div",{className:"lay-bookshelf-a-chooser-body",children:[e.jsx("p",{className:"lay-bookshelf-a-chooser-gloss",children:"The present only — the campaigns you are walking. Plans and scrolls wait in the Watch; finished volumes stand in the Library."}),e.jsx("label",{className:"lay-bookshelf-a-sort-label",htmlFor:"lay-bookshelf-a-sort",children:"Order the shelf"}),e.jsx("select",{id:"lay-bookshelf-a-sort",className:"lay-bookshelf-a-field",value:_,onChange:o=>Ee(o.target.value),children:Object.entries(U).map(([o,f])=>e.jsx("option",{value:o,children:f.label},o))}),e.jsxs("button",{type:"button",className:"lay-bookshelf-a-row lay-bookshelf-a-legend-toggle","aria-expanded":Y,onClick:()=>We(o=>!o),children:[e.jsx("span",{children:"How to read the shelf"}),e.jsx("span",{"aria-hidden":"true",children:Y?"⌃":"⌄"})]}),Y&&e.jsxs("div",{className:"lay-bookshelf-a-legend",children:[e.jsxs("p",{children:["A book’s ",e.jsx("i",{children:"height"})," is the work inside: tall volumes hold 25+ actions, middling 10+, slim ones fewer."]}),e.jsxs("p",{children:["Its ",e.jsx("i",{children:"ribbon"})," is the difficulty: linen for novice, crimson silk for the adept, gold thread for master work."]}),e.jsxs("p",{children:[e.jsx("b",{children:"The binding ceremony."})," A scroll is a dream still — undated, or untold. When its goal wears a real date ",e.jsx("i",{children:"and"})," the book tells its story, a golden clasp appears: the volume is ready. The binding itself is yours to perform — the realm never binds for you."]})]}),Q&&e.jsx(ve,{offers:X,openId:T,onOpen:o=>{R(o),x(null)}}),e.jsxs("button",{type:"button",className:`lay-bookshelf-a-row lay-bookshelf-a-unwritten${u?" on":""}`,onClick:()=>{R(ge),x(null)},children:[e.jsx("span",{className:"lay-bookshelf-a-row-mark","aria-hidden":"true",children:"🪶"}),e.jsx("span",{className:"lay-bookshelf-a-row-title",children:"A Book to Be Written"})]}),D.length===0?e.jsx(V,{children:"No campaigns are underway. Begin one and it takes its place on this shelf."}):D.map(o=>{const f=he(o,r);return e.jsxs("button",{type:"button",className:`lay-bookshelf-a-row${o.id===T?" on":""}`,style:{"--accent":o.accent},onClick:()=>{R(o.id),x(null)},title:`${o.title} — ${f.done}/${f.total} chapters closed`,children:[e.jsx("span",{className:"lay-bookshelf-a-row-spine","aria-hidden":"true"}),e.jsx("span",{className:"lay-bookshelf-a-row-title",children:o.title}),e.jsxs("span",{className:"lay-bookshelf-a-row-count",children:[f.done,"/",f.total]})]},o.id)}),!Q&&e.jsx(ve,{offers:X,openId:T,onOpen:o=>{R(o),x(null)}}),e.jsx("div",{className:"lay-bookshelf-a-rule",children:e.jsx("span",{children:"the other books"})}),[{key:"councils",mark:"⚖",title:"The Book of Councils"},{key:"forms",mark:"📖",title:"The Book of Forms"},{key:"coin",mark:"⚱",title:"The Book of Coin"},{key:"loop",mark:"🜄",title:"The Book of the Loop"}].map(o=>e.jsxs("button",{type:"button",className:"lay-bookshelf-a-row",onClick:()=>{A(o.key),x(null)},children:[e.jsx("span",{className:"lay-bookshelf-a-row-mark","aria-hidden":"true",children:o.mark}),e.jsx("span",{className:"lay-bookshelf-a-row-title",children:o.title})]},o.key))]})]}),F==="pages"&&l&&e.jsxs("div",{className:"lay-bookshelf-a-chooser",role:"dialog","aria-label":"The pages of this volume",children:[e.jsxs("header",{className:"lay-bookshelf-a-chooser-head",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-a-back",onClick:()=>x(null),children:"‹ Back"}),e.jsx("span",{className:"lay-bookshelf-a-chooser-title",children:l.title})]}),e.jsx("div",{className:"lay-bookshelf-a-chooser-body",children:v.map(o=>e.jsxs("button",{type:"button",className:`lay-bookshelf-a-row lay-bookshelf-a-page-row${o.key===y?" on":""}`,"aria-current":o.key===y?"page":void 0,onClick:()=>{B(o.key),x(null)},children:[e.jsx("span",{className:"lay-bookshelf-a-row-title",children:o.word}),e.jsx("span",{className:"lay-bookshelf-a-page-gloss",children:o.gloss})]},o.key))})]}),K&&l&&e.jsx("div",{className:"lay-bookshelf-a-ceremony",role:"dialog","aria-label":"The Binding Ceremony",children:e.jsxs("div",{className:"lay-bookshelf-a-ceremony-card",children:[e.jsx("p",{className:"lay-bookshelf-a-kicker",children:"The Binding Ceremony"}),e.jsx("h3",{className:"lay-bookshelf-a-ceremony-title",children:l.title}),e.jsxs("p",{className:"lay-bookshelf-a-ceremony-words",children:["The goal wears a date: ",ka(l)??"a dated path exists",". And its story is told — the book knows what it is for. Bind this scroll, and it takes its place among the books: sealed, shelved, and never silently demoted. A dream becomes a quest here."]}),e.jsxs("div",{className:"lay-bookshelf-a-ceremony-acts",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-a-secondary",onClick:()=>O(!1),children:"Not yet"}),e.jsx("button",{type:"button",className:"lay-bookshelf-a-primary",onClick:()=>{h==null||h(l.id),O(!1),H("Bound — it stands among the books now.")},children:"⚭ Bind the volume"})]})]})}),I==="forms"&&e.jsx(ea,{onClose:()=>A(null)}),I==="coin"&&e.jsx(aa,{onClose:()=>A(null)}),I==="loop"&&e.jsx(ma,{onClose:()=>A(null)}),I==="councils"&&e.jsx(oa,{onClose:()=>A(null)})]})}function ve({offers:a,openId:r,onOpen:b}){return a.length===0?null:e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-a-rule",children:e.jsx("span",{children:"offered — yours if you take them"})}),a.map(i=>e.jsxs("button",{type:"button",className:`lay-bookshelf-a-row lay-bookshelf-a-offer-row${i.id===r?" on":""}`,style:{"--accent":i.accent},onClick:()=>b(i.id),title:`${i.title} — offered, not yours yet. Open it to read what it asks; nothing here is scheduled until you take it.`,children:[e.jsx("span",{className:"lay-bookshelf-a-row-mark","aria-hidden":"true",children:"✦"}),e.jsx("span",{className:"lay-bookshelf-a-row-title",children:i.title})]},i.id))]})}const va=`
.lay-bookshelf-a, .lay-bookshelf-a * { box-sizing: border-box; }

/* dvh AND NEVER vh — Safari's toolbar moves, and the rail holds the verbs.
   The insets are part of the chrome's own padding rather than a sum added on
   top of a budget that already reached 100. */
.lay-bookshelf-a {
  position: fixed;
  inset: 0;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--parchment);
  color: var(--ink);
  font-family: Georgia, 'Times New Roman', serif;
  z-index: 60;
}

/* THE 16px FLOOR, UNCONDITIONAL AND IN PX. Below 16px iOS zooms the page and
   never zooms back; a floor written inside a max-width query is a floor that
   disappears on a rotate. It covers the fields BriefPanel, TuckChat and the
   Quills bring in with them, which is the only way to hold the law on a
   surface that mounts other people's components. */
.lay-bookshelf-a input,
.lay-bookshelf-a textarea,
.lay-bookshelf-a select {
  font-size: 16px;
  min-height: 44px;
}
.lay-bookshelf-a textarea { min-height: 88px; line-height: 1.5; }

/* ── the room above ─────────────────────────────────────────────────────── */
.lay-bookshelf-a-room-wrap {
  position: relative;
  flex: 0 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  background: #0d0b07;
}
.lay-bookshelf-a-room {
  display: block;
  width: 100%;
  /* clamped rather than a percentage: a strip of scenery may never eat the
     book on a short phone, and may never balloon on a tall one */
  height: clamp(56px, 12dvh, 104px);
  padding: 0;
  border: none;
  background-color: #0d0b07;
  background-size: cover;
  background-position: center 18%;
  position: relative;
  cursor: pointer;
}
.lay-bookshelf-a-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(12, 9, 5, 0.35), rgba(12, 9, 5, 0.82));
}
.lay-bookshelf-a-room-word {
  position: absolute;
  left: 14px;
  bottom: 6px;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(233, 220, 192, 0.82);
}
.lay-bookshelf-a .lay-close {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 2px);
  right: 4px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  line-height: 1;
  background: rgba(12, 9, 5, 0.55);
  border: none;
  border-radius: 8px;
  color: #f0e4c6;
  cursor: pointer;
  z-index: 2;
}

/* ── the open volume: a light parchment page, and its ink is dark ────────── */
.lay-bookshelf-a-page {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background-color: #e2d3ae;
  background-image: linear-gradient(180deg, rgba(120, 92, 50, 0.1), transparent 7%, transparent 94%, rgba(120, 92, 50, 0.09));
  color: #2b2013;
}

.lay-bookshelf-a-head { flex: 0 0 auto; padding: 0.7rem 0.9rem 0.3rem; }
.lay-bookshelf-a-title {
  display: block;
  width: 100%;
  margin: 0;
  padding: 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 22px;
  line-height: 1.2;
  font-weight: 700;
  color: #2b2013;
  text-align: left;
  background: none;
  border: none;
}
.lay-bookshelf-a-title-edit {
  min-height: 44px;
  cursor: pointer;
  border-bottom: 1px dotted rgba(93, 76, 52, 0.5);
}
.lay-bookshelf-a-tagline {
  margin: 0.2rem 0 0;
  font-size: 14px;
  font-style: italic;
  color: #5d4c34;
}

.lay-bookshelf-a-standing {
  flex: 0 0 auto;
  padding: 0.35rem 0.9rem 0;
}
.lay-bookshelf-a-progress { display: flex; align-items: center; gap: 0.5rem; }
.lay-bookshelf-a-track {
  flex: 1 1 auto;
  height: 8px;
  border-radius: 4px;
  background: rgba(93, 76, 52, 0.22);
  overflow: hidden;
}
.lay-bookshelf-a-fill {
  display: block;
  height: 100%;
  background: var(--accent, #7a5b1e);
}
.lay-bookshelf-a-pct { font-size: 13px; color: #5d4c34; }
.lay-bookshelf-a-counts {
  margin: 0.3rem 0 0;
  font-size: 13px;
  color: #5d4c34;
}
.lay-bookshelf-a-gloss {
  flex: 0 0 auto;
  margin: 0.45rem 0.9rem 0.2rem;
  font-size: 13px;
  font-style: italic;
  color: #5d4c34;
}

/* THE ONE SCROLLER. Nothing inside it carries its own overflow. */
.lay-bookshelf-a-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0.5rem 0.9rem 1rem;
}

/* ── the chapters: the primary action ───────────────────────────────────── */
.lay-bookshelf-a-chapters { list-style: none; margin: 0; padding: 0; }
.lay-bookshelf-a-ch-row { display: flex; align-items: stretch; gap: 4px; }
.lay-bookshelf-a-ch {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 56px;
  padding: 0.4rem 0.2rem;
  text-align: left;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(93, 76, 52, 0.25);
  color: #2b2013;
  cursor: pointer;
}
.lay-bookshelf-a-ch:disabled { cursor: default; opacity: 0.55; }
.lay-bookshelf-a-numeral {
  flex: 0 0 auto;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 14px;
  color: #6b4d1c;
}
.lay-bookshelf-a-ch-words { flex: 1 1 auto; min-width: 0; }
/* NOTHING ON A PHONE MAY BE nowrap: a clipped chapter title is a chapter you
   cannot tell from another. */
.lay-bookshelf-a-ch-title {
  display: block;
  font-size: 16px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.lay-bookshelf-a-ch-bar {
  display: block;
  margin-top: 5px;
  height: 4px;
  border-radius: 2px;
  background: rgba(93, 76, 52, 0.2);
  overflow: hidden;
}
.lay-bookshelf-a-ch-bar span { display: block; height: 100%; background: #7a5b1e; }
.lay-bookshelf-a-folio {
  flex: 0 0 auto;
  font-size: 13px;
  color: #5d4c34;
}
.lay-bookshelf-a-ch-quill {
  flex: 0 0 auto;
  width: 44px;
  min-height: 44px;
  align-self: center;
  background: none;
  border: 1px solid rgba(93, 76, 52, 0.35);
  border-radius: 6px;
  color: #5d4c34;
  font-size: 16px;
  cursor: pointer;
}

/* ── the bar (B106) — it stands with the fixed head, never in the scroller */
.lay-bookshelf-a-views { flex: 0 0 auto; padding: 0 0.9rem; }
.lay-bookshelf-a-views .book-views { margin: 0.25rem 0 0.1rem; }

/* ── the board ──────────────────────────────────────────────────────────── */
.lay-bookshelf-a-board-chapter { margin-bottom: 1.1rem; }
.lay-bookshelf-a-board-head {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 0.4rem 0;
  text-align: left;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 16px;
  color: #2b2013;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(93, 76, 52, 0.35);
  cursor: pointer;
}
.lay-bookshelf-a-board-list { list-style: none; margin: 0; padding: 0; }
.lay-bookshelf-a-step {
  padding: 0.55rem 0;
  border-bottom: 1px solid rgba(93, 76, 52, 0.16);
}
.lay-bookshelf-a-step-title {
  display: block;
  font-size: 15px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.lay-bookshelf-a-lanes { display: flex; gap: 6px; margin-top: 0.45rem; }
.lay-bookshelf-a-lane {
  flex: 1 1 0;
  min-height: 44px;
  padding: 0 4px;
  font-size: 13px;
  font-family: inherit;
  color: #5d4c34;
  background: rgba(255, 250, 235, 0.5);
  border: 1px solid rgba(93, 76, 52, 0.4);
  border-radius: 6px;
  cursor: pointer;
}
.lay-bookshelf-a-lane.on {
  color: #2b2013;
  background: rgba(217, 164, 65, 0.8);
  border-color: #8a6a33;
  cursor: default;
}
.lay-bookshelf-a-lane-flat { font-size: 13px; color: #5d4c34; }
.lay-bookshelf-a-board-more { margin: 0.4rem 0 0; font-size: 12px; color: #5d4c34; }

/* ── this volume ────────────────────────────────────────────────────────── */
.lay-bookshelf-a-desc { margin: 0 0 0.7rem; font-size: 15px; line-height: 1.55; }
.lay-bookshelf-a-hint {
  margin: 0 0 0.7rem;
  font-size: 14px;
  font-style: italic;
  line-height: 1.5;
  color: #4a3b26;
}
.lay-bookshelf-a-xp { margin: 0 0 0.9rem; font-size: 13px; color: #5d4c34; }
.lay-bookshelf-a-state { margin: 0 0 0.5rem; font-size: 14px; color: #4a3b26; }
.lay-bookshelf-a-verdicts { margin-top: 1.1rem; }

/* THE PAGE'S ONE COMMITTING ACTION IS THE ONE THING THAT LOOKS PRESSABLE.
   Gold text on parchment measured 1.06:1 on 08-16 — an invisible primary
   button — so it is filled, and dark ink on the fill measures 7.5:1. */
.lay-bookshelf-a-primary,
.lay-bookshelf-a-secondary,
.lay-bookshelf-a-danger,
.lay-bookshelf-a-quiet {
  display: block;
  width: 100%;
  min-height: 48px;
  margin-bottom: 0.6rem;
  padding: 0.5rem 0.8rem;
  font-family: inherit;
  font-size: 16px;
  border-radius: 7px;
  cursor: pointer;
}
.lay-bookshelf-a-primary {
  color: #2b2013;
  background: rgba(217, 164, 65, 0.9);
  border: 1px solid #8a6a33;
}
.lay-bookshelf-a-secondary {
  color: #2b2013;
  background: rgba(255, 250, 235, 0.55);
  border: 1px solid rgba(93, 76, 52, 0.5);
}
.lay-bookshelf-a-quiet {
  color: #5d4c34;
  background: none;
  border: 1px dashed rgba(93, 76, 52, 0.5);
}
.lay-bookshelf-a-danger {
  color: #f6e8cf;
  background: #7a2b1c;
  border: 1px solid #4a1b10;
}
.lay-bookshelf-a-danger:disabled { opacity: 0.45; cursor: default; }
.lay-bookshelf-a-strike label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 14px;
  color: #2b2013;
}
.lay-bookshelf-a-strike-acts { display: flex; gap: 8px; }
.lay-bookshelf-a-strike-acts button { flex: 1 1 0; }

/* A WRITING SURFACE SHOULD LOOK LIKE ONE. On parchment the dark realm's field
   (black at 6%) reads as a smudge: you are writing ON the page, not into it. */
.lay-bookshelf-a-field {
  width: 100%;
  margin-bottom: 0.6rem;
  padding: 0.55rem 0.6rem;
  font-family: Georgia, serif;
  color: #2b2013;
  background: rgba(255, 250, 235, 0.65);
  border: 1px solid rgba(93, 76, 52, 0.5);
  border-radius: 6px;
}

/* ── THE BORROWED PANELS ON A LIGHT PAGE. BriefPanel, TuckChat and the Quills
   are dark-realm components: their tokens are #e9dcc0 on a #e2d3ae page, which
   the 08-16 measurement put at 1.09:1 — invisible, not dim, and it is THE TEXT
   YOU TYPE. The palette below is the one that repair already chose for
   '.quest-panel'; nothing new is invented. (Backticks inside
   this CSS template literal TERMINATE it — the pair around the pair around the panel selector
   closed the string and restarted it as a TAGGED TEMPLATE on a free identifier,
   which threw at IMPORT time and, because Hosts.jsx imports this eagerly and
   App.jsx imports Hosts, took the WHOLE APP down in every layout mode including
   the OFF mode. It parsed and it bundled — a tagged template is valid syntax — which is
   exactly why nothing caught it. Single quotes here, always.) Opacity is treated as part of
   contrast, because '.cite-open' measured 5.56:1 as a colour and 3.69:1 once
   its own alpha applied. */
.lay-bookshelf-a-page .brief-label,
.lay-bookshelf-a-page .brief-read,
.lay-bookshelf-a-page .brief-orders,
.lay-bookshelf-a-page .tuck-kept,
.lay-bookshelf-a-page .quill-label { color: #2b2013; }
.lay-bookshelf-a-page .brief-hint,
.lay-bookshelf-a-page .brief-docs,
.lay-bookshelf-a-page .brief-size,
.lay-bookshelf-a-page .tuck-waiting,
.lay-bookshelf-a-page .pigeon-close,
.lay-bookshelf-a-page .section-label,
.lay-bookshelf-a-page .quill-hint { color: #5d4c34; }
.lay-bookshelf-a-page .brief-inherited {
  color: #4a3b26;
  border-left-color: rgba(93, 76, 52, 0.45);
}
.lay-bookshelf-a-page .tuck-list li { background: rgba(255, 250, 235, 0.5); }
.lay-bookshelf-a-page .tuck-link,
.lay-bookshelf-a-page .tuck-bound { color: #6b4d1c; }
.lay-bookshelf-a-page .brief-input,
.lay-bookshelf-a-page .quill-input,
.lay-bookshelf-a-page input,
.lay-bookshelf-a-page textarea,
.lay-bookshelf-a-page select {
  color: #2b2013;
  background: rgba(255, 250, 235, 0.6);
  border-color: rgba(93, 76, 52, 0.45);
}
.lay-bookshelf-a-page input::placeholder,
.lay-bookshelf-a-page textarea::placeholder { color: #7d6b4e; }
.lay-bookshelf-a-page .line-tool { opacity: 0.85; color: #5d4c34; }
.lay-bookshelf-a-page .dialog-action {
  min-height: 44px;
  font-size: 16px;
  color: #2b2013;
  background: rgba(217, 164, 65, 0.85);
  border-color: #8a6a33;
}

/* ── a book to be written ───────────────────────────────────────────────── */
.lay-bookshelf-a-epigraph { margin: 0 0 0.8rem; font-size: 15px; font-style: italic; color: #4a3b26; }
.lay-bookshelf-a-ghosts { list-style: none; margin: 0 0 1rem; padding: 0; }
.lay-bookshelf-a-ghosts li { display: flex; align-items: center; gap: 0.6rem; min-height: 40px; }
.lay-bookshelf-a-ghost-line {
  flex: 1 1 auto;
  height: 1px;
  border-bottom: 1px dashed rgba(93, 76, 52, 0.45);
}
.lay-bookshelf-a-invite { margin: 0 0 1rem; font-size: 15px; line-height: 1.55; }

/* ── the offer banner ───────────────────────────────────────────────────── */
.lay-bookshelf-a-offer {
  margin-bottom: 0.9rem;
  padding: 0.7rem 0.75rem;
  border: 1px solid rgba(138, 106, 51, 0.6);
  border-radius: 8px;
  background: rgba(255, 250, 235, 0.5);
}
.lay-bookshelf-a-offer p { margin: 0 0 0.5rem; font-size: 15px; line-height: 1.5; }
.lay-bookshelf-a-offer p:last-child { margin-bottom: 0; }

/* ── the said line, the pager and the rail ──────────────────────────────── */
.lay-bookshelf-a-said {
  flex: 0 0 auto;
  margin: 0;
  padding: 0 0.9rem;
  font-size: 13px;
  color: var(--gold-bright);
  background: var(--parchment);
  text-align: center;
  min-height: 0;
}
.lay-bookshelf-a-said:empty { padding: 0; }

.lay-bookshelf-a .lay-pager {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  background: var(--parchment);
  border-top: 1px solid var(--border);
}
.lay-bookshelf-a .lay-pager button {
  width: 48px;
  min-height: 44px;
  font-size: 20px;
  color: var(--ink);
  background: var(--parchment-raised);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
}
.lay-bookshelf-a .lay-pager button:disabled { opacity: 0.35; cursor: default; }
.lay-bookshelf-a .lay-pager-here {
  flex: 1 1 auto;
  text-align: center;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 14px;
  letter-spacing: 0.06em;
  color: var(--gold);
}

/* THE ACT RAIL — the thumb's third, and the desk edge the open book lies on. */
.lay-bookshelf-a .lay-rail {
  flex: 0 0 auto;
  padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px));
  background: var(--parchment-raised);
  border-top: 1px solid var(--gold);
}
.lay-bookshelf-a .lay-rail-acts { display: flex; gap: 8px; }
.lay-bookshelf-a .lay-act {
  flex: 1 1 0;
  min-width: 0;
  min-height: 52px;
  padding: 4px 6px;
  font-family: inherit;
  color: var(--ink);
  background: rgba(255, 250, 235, 0.06);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
}
.lay-bookshelf-a .lay-act-primary {
  color: #2b2013;
  background: rgba(217, 164, 65, 0.9);
  border-color: var(--gold-bright);
}
.lay-bookshelf-a .lay-act:disabled { opacity: 0.4; cursor: default; }
.lay-bookshelf-a .lay-act-word {
  display: block;
  font-size: 15px;
  line-height: 1.15;
}
/* THE TOOLTIP LAW'S TOUCH HOME: the plain meaning rides under the verb as a
   permanent second line, because touch has no hover and iOS steals the long
   press for text selection. */
.lay-bookshelf-a .lay-act-note {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  line-height: 1.2;
  opacity: 0.85;
}
.lay-bookshelf-a .lay-rail-note {
  margin: 6px 2px 0;
  font-size: 12px;
  color: var(--ink-dim);
}

/* ── the chooser screens ────────────────────────────────────────────────── */
.lay-bookshelf-a-chooser {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: var(--parchment);
  z-index: 3;
}
.lay-bookshelf-a-chooser-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: calc(6px + env(safe-area-inset-top, 0px)) 10px 6px;
  border-bottom: 1px solid var(--border);
}
.lay-bookshelf-a-back {
  min-height: 44px;
  padding: 0 12px;
  font-family: inherit;
  font-size: 16px;
  color: var(--ink);
  background: var(--parchment-raised);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
}
.lay-bookshelf-a-chooser-title {
  flex: 1 1 auto;
  min-width: 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 16px;
  color: var(--gold);
  overflow-wrap: anywhere;
}
.lay-bookshelf-a-chooser-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 10px 10px calc(14px + env(safe-area-inset-bottom, 0px));
}
.lay-bookshelf-a-chooser-gloss {
  margin: 0 0 0.8rem;
  font-size: 13px;
  font-style: italic;
  color: var(--ink-dim);
  line-height: 1.5;
}
.lay-bookshelf-a-sort-label {
  display: block;
  margin-bottom: 0.3rem;
  font-size: 13px;
  color: var(--ink-dim);
}
.lay-bookshelf-a-chooser .lay-bookshelf-a-field {
  color: var(--ink);
  background: var(--parchment-raised);
  border-color: var(--border);
}
.lay-bookshelf-a-row {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 56px;
  margin-bottom: 6px;
  padding: 8px 10px;
  text-align: left;
  font-family: inherit;
  color: var(--ink);
  background: var(--parchment-raised);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
}
.lay-bookshelf-a-row.on { border-color: var(--gold); }
.lay-bookshelf-a-row-title {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 16px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.lay-bookshelf-a-row-count { flex: 0 0 auto; font-size: 13px; color: var(--ink-dim); }
.lay-bookshelf-a-row-mark { flex: 0 0 auto; font-size: 18px; }
.lay-bookshelf-a-row-spine {
  flex: 0 0 auto;
  width: 6px;
  align-self: stretch;
  border-radius: 3px;
  background: var(--accent, var(--gold));
}
.lay-bookshelf-a-offer-row { border-style: dashed; }
.lay-bookshelf-a-page-row { flex-direction: column; align-items: flex-start; gap: 2px; }
.lay-bookshelf-a-page-gloss { font-size: 12px; color: var(--ink-dim); line-height: 1.35; }
.lay-bookshelf-a-legend-toggle { justify-content: space-between; }
.lay-bookshelf-a-legend {
  margin: 0 0 10px;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.18);
}
.lay-bookshelf-a-legend p { margin: 0 0 0.5rem; font-size: 14px; line-height: 1.5; }
.lay-bookshelf-a-legend p:last-child { margin-bottom: 0; }
.lay-bookshelf-a-rule {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 2px 8px;
  font-size: 12px;
  font-style: italic;
  color: var(--ink-dim);
}
.lay-bookshelf-a-rule::after {
  content: '';
  flex: 1 1 auto;
  height: 1px;
  background: var(--border);
}

/* ── the ceremony ───────────────────────────────────────────────────────── */
.lay-bookshelf-a-ceremony {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  background: rgba(8, 6, 3, 0.72);
  z-index: 4;
}
.lay-bookshelf-a-ceremony-card {
  width: 100%;
  max-height: 88dvh;
  overflow-y: auto;
  padding: 16px 14px calc(16px + env(safe-area-inset-bottom, 0px));
  background: #e2d3ae;
  color: #2b2013;
  border-top: 2px solid var(--gold);
  border-radius: 14px 14px 0 0;
}
.lay-bookshelf-a-kicker {
  margin: 0 0 0.3rem;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #6b4d1c;
}
.lay-bookshelf-a-ceremony-title {
  margin: 0 0 0.6rem;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 20px;
  color: #2b2013;
}
.lay-bookshelf-a-ceremony-words {
  margin: 0 0 1rem;
  font-size: 15px;
  line-height: 1.6;
  color: #2b2013;
}
.lay-bookshelf-a-ceremony-acts { display: flex; gap: 8px; }
.lay-bookshelf-a-ceremony-acts button { flex: 1 1 0; margin-bottom: 0; }

/* ── nothing states ─────────────────────────────────────────────────────── */
.lay-bookshelf-a .lay-nothing {
  margin: 1rem 0;
  font-size: 15px;
  font-style: italic;
  line-height: 1.55;
  color: #5d4c34;
}
.lay-bookshelf-a-chooser .lay-nothing { color: var(--ink-dim); }
`;export{Ca as default};
