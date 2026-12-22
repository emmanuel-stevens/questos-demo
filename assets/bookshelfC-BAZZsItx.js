import{a as n,j as e}from"./styles-BzWZimto.js";import{iz as he,hS as U,hR as Be,hT as lo,hV as no,hY as ro,il as co,im as ho,i2 as fe,hU as fo,g2 as po,hw as bo,g3 as G,i1 as yo,g6 as Ae,fO as N,i6 as mo,i7 as ko,i8 as uo,ih as xo,h$ as pe,i0 as be,ij as go,fX as vo,fW as wo,s as Q,bE as jo,hZ as Ce,ii as No,iu as $e,i3 as So,r as zo,i4 as Io,i as ye,ig as Bo,ik as Ao,hX as Co,io as Pe,ip as $o,eX as Po,i5 as Oo,c4 as To,c5 as Eo,iq as Lo,i9 as Oe,ia as ue,ib as Te,ic as Ee,id as Le,ir as Fo,hW as qo,iy as Ro}from"./index-DG_MR3vf.js";import{l as Vo,c as Ho}from"./shelfStanding-DCEda1fZ.js";const _o=r=>Fo(r,{max:48})??"a dated path exists",ee=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV"],w="__a-book-to-be-written__",me={shelf:{label:"Shelf",fn:(r,b)=>Le(r)-Le(b)},alpha:{label:"A–Z",fn:(r,b)=>r.title.localeCompare(b.title)},difficulty:{label:"Difficulty",fn:(r,b)=>Ee(b)-Ee(r)},left:{label:"Tasks left",fn:(r,b)=>Te(b)-Te(r)},tier:{label:"Stature",fn:(r,b)=>Oe[ue(b)]-Oe[ue(r)]}},ke=[{key:"councils",title:"The Book of Councils",line:"the realm’s case law — waiting and ruled"},{key:"forms",title:"The Book of Forms",line:"the craft of being heard"},{key:"coin",title:"The Book of Coin",line:"rules written before the coin moves"}],Fe=[{key:"todo",label:"To do"},{key:"waiting",label:"In other hands"},{key:"done",label:"Sealed"}],Wo={todo:"To do",waiting:"In other hands",done:"Sealed"};function Do(){const[r,b]=n.useState(null);return n.useEffect(()=>{const c=typeof window>"u"?null:window.visualViewport;if(!c)return;const S=()=>{const m=window.innerHeight-c.height;b(m>120?{height:c.height,top:c.offsetTop}:null)};return S(),c.addEventListener("resize",S),c.addEventListener("scroll",S),()=>{c.removeEventListener("resize",S),c.removeEventListener("scroll",S)}},[]),r}function Zo({epics:r,today:b=null,statuses:c,openTo:S,onSelectQuest:m,onGoToRoundTable:y,onBind:oe,onTakeOffering:z,offerPlacement:xe,onAddQuest:ge,onAddEpic:ae,onMoveTask:ve,onEditQuest:_,onEditEpic:L,onVault:se,onWake:A,onUnseal:C,onStrike:W,onSetWaits:qe,onClose:$,onVolumeShown:Re,onSetSkill:Ve}){const He=n.useSyncExternalStore(he.subscribe,he.getSnapshot,he.getServerSnapshot),P=Vo(r,He.road),[D,_e]=n.useState("shelf"),u=n.useMemo(()=>{var o;return[...r].sort(((o=me[D])==null?void 0:o.fn)??me.shelf.fn)},[r,D]),we=n.useMemo(()=>u.filter(U),[u]),M=n.useMemo(()=>Be(u),[u]),[te,ie]=n.useState(()=>lo([...Be(u),...u],S)),x=te===w,a=x?null:u.find(o=>o.id===te)??M[0]??u[0]??null,[F,O]=n.useState(a?"toc":"shelf"),[We,De]=n.useState("toc"),[s,f]=n.useState(null),[je,I]=n.useState(null),[X,q]=n.useState(null),[le,T]=n.useState(""),[ne,E]=n.useState(null),[R,K]=n.useState(null),Me=ke,re=n.useRef(null),ce=Do();n.useEffect(()=>{var o,t;f(null),T(""),I(null),(t=(o=re.current)==null?void 0:o.scrollTo)==null||t.call(o,{top:0})},[te]),n.useEffect(()=>{var o,t;f(null),T(""),(t=(o=re.current)==null?void 0:o.scrollTo)==null||t.call(o,{top:0})},[F]),n.useEffect(()=>{if(!ne)return;const o=setTimeout(()=>E(null),4e3);return()=>clearTimeout(o)},[ne]),n.useEffect(()=>{const o=t=>{t.key==="Escape"&&!R&&($==null||$())};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[$,R]);const V=(o,t)=>{t==null||t(),E(o)},k=a?U(a):!1,H=a?no(a):!1,Y=a?ro(a):!1,g=a?co(a,{canStrike:!!W,isStanding:ho(a),isOffered:k}):{show:!1,primary:null,strike:!1},Z=n.useMemo(()=>{if(!a)return[];const o=[];return k&&z&&o.push({id:"take",word:"✦ Take this road — make it mine",note:"nothing in it is scheduled or counted until you do",tone:"primary"}),!k&&!H&&Y&&o.push({id:"bind",word:"⚭ Perform the Binding",note:"the goal wears a date and the book tells its story",tone:"primary"}),o.push({id:"review",word:"⚔ Review this plan at the Watch’s table",note:"the seats read what is still open; finished steps are history",tone:"plain"}),g.show&&g.primary==="reopen"&&o.push({id:"reopen",word:"Reopen it",note:"the ending is kept for the next closing and the road returns to your days",tone:"plain"}),g.show&&g.primary==="wake"&&o.push({id:"wake",word:"Begin it",note:"it returns to your days",tone:"plain"}),g.show&&g.primary==="sleep"&&o.push({id:"sleep",word:"Mark it planned",note:"out of your days until you begin it — reversible",tone:"plain"}),L&&o.push({id:"rename",word:"Rename this volume",note:"its title and its one line",tone:"plain"}),g.strike&&o.push({id:"strike",word:"Strike it",note:"remove it entirely — there is no undo",tone:"danger"}),o},[a,k,H,Y,g.show,g.primary,g.strike,z,L]),J=(o,t)=>{f(null),V(o,t)},Xe=o=>{if(a){if(o==="take")return J("Taken — the road is yours.",()=>z==null?void 0:z(a.id));if(o==="bind")return f(null),q(a);if(o==="review")return f(null),y==null?void 0:y(a.id);if(o==="reopen")return J("Reopened — the road returns to your days.",()=>C==null?void 0:C(a.id));if(o==="wake")return J("Begun — it is in your days again.",()=>A==null?void 0:A(a.id));if(o==="sleep")return J("Marked planned — out of your days until you begin it.",()=>se==null?void 0:se(a.id));if(o==="rename"){I("__volume__");return}}},j=(()=>{if((s==null?void 0:s.kind)!=="task"||!a)return null;const o=a.quests.find(i=>i.id===s.questId),t=o==null?void 0:o.tasks.find(i=>i.id===s.id);return!o||!t?null:{quest:o,task:t,lane:t.status,title:t.title,questTitle:o.title}})(),Ke=()=>{if((s==null?void 0:s.kind)==="volume"){if(s.id===w)return{word:"Begin a new volume",note:"an empty book, and the table to argue it at",onPress:()=>{ie(w),O("volume")}};const t=u.find(i=>i.id===s.id);return t?{word:`Open ${t.title.length>26?`${t.title.slice(0,24)}…`:t.title}`,note:U(t)?"offered — read what it asks before you take it":"its table of contents",onPress:()=>{ie(t.id),O("toc")}}:null}if((s==null?void 0:s.kind)==="tome"){const t=ke.find(i=>i.key===s.id);return{word:`Open ${(t==null?void 0:t.title)??"the book"}`,note:(t==null?void 0:t.line)??"",onPress:()=>K(s.id)}}if((s==null?void 0:s.kind)==="chapter"&&a){const t=a.quests.findIndex(d=>d.id===s.id),i=a.quests[t];return i?(c.get(i.id)??i.status)==="locked"?{word:"A sealed chapter",note:`it ${xo(i,r,c)} — nothing to open yet`,disabled:!0,onPress:()=>{}}:{word:`Open chapter ${ee[t]??t+1}`,note:i.title,onPress:()=>m==null?void 0:m(i.id)}:null}if((s==null?void 0:s.kind)==="task")return j?{word:"Open the chapter",note:j.questTitle,onPress:()=>m==null?void 0:m(s.questId)}:null;if((s==null?void 0:s.kind)==="act"&&a){const t=Z.find(i=>i.id===s.id);return t?t.id==="strike"?{word:"Strike it",note:le.trim()===a.title?"this cannot be undone":"type the volume’s title above to arm this",tone:"danger",disabled:le.trim()!==a.title,onPress:()=>{var i;W==null||W(a.id),f(null),T(""),ie(((i=M.find(l=>l.id!==a.id))==null?void 0:i.id)??w),O("shelf")}}:{word:t.word,note:t.note,tone:t.tone,onPress:()=>Xe(t.id)}:null}if(x)return{word:"⚔ Take it to the Watch",note:"the seats argue what it demands and whether now is its time",onPress:()=>y==null?void 0:y()};if(!a)return{word:"⚔ Take it to the Watch",note:"a first campaign is argued before it is written",onPress:()=>y==null?void 0:y()};if(k&&z)return{word:"✦ Take this road — make it mine",note:"nothing in it is scheduled or counted until you do",onPress:()=>V("Taken — the road is yours.",()=>z(a.id))};if(!H&&Y)return{word:"⚭ Perform the Binding",note:"the goal wears a date and the book tells its story",onPress:()=>q(a)};if(pe(a))return{word:"Reopen it",note:"closed — reopen it if you sealed it by mistake",onPress:()=>V("Reopened — the road returns to your days.",()=>C==null?void 0:C(a.id))};if(be(a))return{word:"Begin it",note:"planned — bring it back into your days",onPress:()=>V("Begun — it is in your days again.",()=>A==null?void 0:A(a.id))};const o=a.quests.findIndex(t=>{const i=c.get(t.id)??t.status;return i!=="complete"&&i!=="locked"});return o>=0?{word:`Open chapter ${ee[o]??o+1}`,note:a.quests[o].title,onPress:()=>m==null?void 0:m(a.quests[o].id)}:{word:"⚔ Review this plan at the Watch’s table",note:a.quests.length?"every chapter is closed — is the book finished?":"the book has no chapters yet",onPress:()=>y==null?void 0:y(a.id)}},Ye=()=>{const o=[];if((s==null?void 0:s.kind)==="chapter"&&_){const t=a==null?void 0:a.quests.find(l=>l.id===s.id),i=t?c.get(t.id)??t.status:null;t&&i!=="locked"&&o.push(e.jsx(N,{tone:"plain",onPress:()=>{I(t.id),O("toc")},note:"its name only",title:`Rename "${t.title}"`,children:"Rename"},"rename-chapter"))}return(s==null?void 0:s.kind)==="task"&&ve&&j&&(go(s.id)?o.push(e.jsx(N,{tone:"plain",disabled:!0,note:vo(wo(s.id)).note,title:"This step is sealed by its own act, not by moving a card",children:"Sealed by the act"},"sealed-by-act")):Fe.filter(t=>t.key!==j.lane).forEach(t=>{o.push(e.jsx(N,{tone:"plain",onPress:()=>V(`Moved to ${t.label}.`,()=>ve(s.questId,s.id,t.key)),note:"on this board",title:`Move it to ${t.label}`,children:t.label},`lane-${t.key}`))})),(s==null?void 0:s.kind)==="act"&&s.id==="strike"&&o.push(e.jsx(N,{tone:"plain",onPress:()=>{f(null),T("")},note:"leave it standing",title:"Keep the volume",children:"Keep it"},"keep")),s&&s.kind!=="act"&&s.kind!=="task"&&o.push(e.jsx(N,{tone:"plain",onPress:()=>f(null),note:"back to the volume",title:"Clear the selection",children:"Clear"},"unaim")),o},Ze=()=>{var i,l,d,p;let o="This volume",t=(a==null?void 0:a.title)??"No volume open";if(x)o="A new volume",t="A Book to Be Written";else if((s==null?void 0:s.kind)==="volume")o=s.id===w?"Selected":"Selected volume",t=s.id===w?"A Book to Be Written":((i=u.find(h=>h.id===s.id))==null?void 0:i.title)??"";else if((s==null?void 0:s.kind)==="tome")o="Selected book",t=((l=ke.find(h=>h.key===s.id))==null?void 0:l.title)??"";else if((s==null?void 0:s.kind)==="chapter"){const h=(a==null?void 0:a.quests.findIndex(de=>de.id===s.id))??-1;o=`Selected chapter ${ee[h]??h+1}`,t=((d=a==null?void 0:a.quests[h])==null?void 0:d.title)??""}else(s==null?void 0:s.kind)==="task"?(o=j?`Selected step · ${Wo[j.lane]}`:"Selected step",t=(j==null?void 0:j.title)??""):(s==null?void 0:s.kind)==="act"?(o="Selected act",t=((p=Z.find(h=>h.id===s.id))==null?void 0:p.word)??""):a&&(o=pe(a)?`Closed ${Q(a.sealedAt)}`:be(a)?`Planned since ${Q(a.vaultedAt)}`:k?"Offered — not yours yet":H?"Bound":"A scroll still");return e.jsxs("div",{className:"lay-bookshelf-c-aim",children:[e.jsx("span",{className:"lay-bookshelf-c-aimkind",children:o}),e.jsx("span",{className:"lay-bookshelf-c-aimtext",children:t})]})},Ne=a||x?x?[{key:"shelf",word:"Shelf"},{key:"volume",word:"Volume"}]:[{key:"shelf",word:"Shelf"},{key:"book",word:"The book"},{key:"volume",word:"Volume"}]:[{key:"shelf",word:"Shelf"}],v=F==="shelf"||Ne.some(o=>o.key===F)||a&&!x&&fe(F)?F:"shelf";fo(v==="shelf"||x?null:a==null?void 0:a.id,Re);const Je=o=>{De(o),O(o)},Se=o=>{const t=qo(o,c),i=(s==null?void 0:s.kind)==="volume"&&s.id===o.id,l=o.id===(a==null?void 0:a.id),d=U(o);return e.jsxs("button",{type:"button",className:`lay-bookshelf-c-vol${i?" is-aimed":""}${l?" is-here":""}${(P==null?void 0:P.bookId)===o.id?" guide-lit":""}`,style:{"--accent":o.accent},"aria-pressed":i,onClick:()=>f(i?null:{kind:"volume",id:o.id}),children:[e.jsx("span",{className:`lay-bookshelf-c-spine ribbon-${Ro(o)} size-${ue(o)}`,"aria-hidden":"true"}),e.jsxs("span",{className:"lay-bookshelf-c-volbody",children:[e.jsxs("span",{className:"lay-bookshelf-c-voltitle",children:[d&&e.jsx("span",{className:"lay-bookshelf-c-offermark","aria-hidden":"true",children:"✦ "}),o.title]}),e.jsxs("span",{className:"lay-bookshelf-c-volmeta",children:[t.done,"/",t.total," chapters closed",l?" · open now":"",d?" · offered, not yours yet":""]})]})]},o.id)},ze=()=>we.length===0?null:e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["Offered",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"yours if you take them — read one before you do"})]}),e.jsx("div",{className:"lay-bookshelf-c-rows",children:we.map(Se)})]},"offered"),Ie=xe==="lead"||xe==="B",Ue=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-sorts",role:"group","aria-label":"How the shelf is ordered",children:Object.entries(me).map(([o,t])=>e.jsx("button",{type:"button",className:`lay-bookshelf-c-sort${D===o?" on":""}`,"aria-pressed":D===o,onClick:()=>_e(o),children:t.label},o))}),Ie&&ze(),e.jsx("div",{className:"lay-bookshelf-c-group",children:"Yours"}),e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["Your campaigns",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"underway — the present. Plans and unbound scrolls stand in the Watch; closed volumes rest in the Library."})]}),M.length===0?e.jsx(G,{children:"No campaign is underway. That is a beginning, not a gap — a life project becomes a volume once the table has argued what it demands."}):e.jsx("div",{className:"lay-bookshelf-c-rows",children:M.map(Se)})]}),e.jsx("section",{className:"lay-bookshelf-c-section",children:e.jsx("div",{className:"lay-bookshelf-c-rows",children:e.jsxs("button",{type:"button",className:`lay-bookshelf-c-vol is-unwritten${(s==null?void 0:s.kind)==="volume"&&s.id===w?" is-aimed":""}`,"aria-pressed":(s==null?void 0:s.kind)==="volume"&&s.id===w,onClick:()=>f((s==null?void 0:s.kind)==="volume"&&s.id===w?null:{kind:"volume",id:w}),children:[e.jsx("span",{className:"lay-bookshelf-c-spine is-quill","aria-hidden":"true",children:"🪶"}),e.jsxs("span",{className:"lay-bookshelf-c-volbody",children:[e.jsx("span",{className:"lay-bookshelf-c-voltitle",children:"A Book to Be Written"}),e.jsx("span",{className:"lay-bookshelf-c-volmeta",children:"Life is not over. There is always another volume."})]})]})})}),e.jsx("div",{className:"lay-bookshelf-c-group",children:"Not yours"}),!Ie&&ze(),e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["The other books",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"not campaigns — books the realm keeps"})]}),e.jsx("div",{className:"lay-bookshelf-c-rows",children:Me.map(o=>{const t=(s==null?void 0:s.kind)==="tome"&&s.id===o.key;return e.jsxs("button",{type:"button",className:`lay-bookshelf-c-vol is-tome${t?" is-aimed":""}`,"aria-pressed":t,onClick:()=>f(t?null:{kind:"tome",id:o.key}),children:[e.jsx("span",{className:"lay-bookshelf-c-spine is-tome","aria-hidden":"true"}),e.jsxs("span",{className:"lay-bookshelf-c-volbody",children:[e.jsx("span",{className:"lay-bookshelf-c-voltitle",children:o.title}),e.jsx("span",{className:"lay-bookshelf-c-volmeta",children:o.line})]})]},o.key)})})]})]}),Ge=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"Table of Contents"}),a.quests.length===0?e.jsx(G,{children:"This volume has no chapters yet. Write one below, or take the whole plan to the Watch and let the seats argue what it should hold."}):e.jsx("ol",{className:"lay-bookshelf-c-chapters",children:a.quests.map((o,t)=>{const i=c.get(o.id)??o.status,l=jo(o),d=i==="locked",p=i==="complete",h=(s==null?void 0:s.kind)==="chapter"&&s.id===o.id;return je===o.id?e.jsx("li",{className:"lay-bookshelf-c-quill",children:e.jsx(Ce,{value:o.title,onSave:de=>{_==null||_(o.id,de),I(null),E("Renamed.")},onCancel:()=>I(null)})},o.id):e.jsx("li",{children:e.jsxs("button",{type:"button",className:`lay-bookshelf-c-ch chapter-${i}${h?" is-aimed":""}${(P==null?void 0:P.questId)===o.id?" guide-lit":""}`,"aria-pressed":h,onClick:()=>f(h?null:{kind:"chapter",id:o.id}),children:[e.jsxs("span",{className:"lay-bookshelf-c-numeral",children:[ee[t]??t+1,"."]}),e.jsxs("span",{className:"lay-bookshelf-c-chbody",children:[e.jsx("span",{className:"lay-bookshelf-c-chtitle",children:d?"A Sealed Chapter":o.title}),!d&&l.total>0&&e.jsx("span",{className:"lay-bookshelf-c-chbar","aria-hidden":"true",children:e.jsx("span",{style:{width:`${l.percent}%`}})})]}),e.jsx("span",{className:"lay-bookshelf-c-folio",children:p?"✓":d?"🔒":`${l.done}/${l.total}`})]})},o.id)})}),ge&&e.jsx(No,{onAdd:o=>ge(a.id,o)})]}),Qe=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:$e("road")}),e.jsx("div",{className:"book-leaf",children:e.jsx(So,{book:a,epics:r,statuses:c,today:b??zo(),onSelectQuest:o=>f({kind:"chapter",id:o}),onSetWaits:qe,titleAct:"choose it; the rail opens it"})})]}),eo=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:$e("register")}),e.jsx("div",{className:"book-leaf",children:e.jsx(Io,{book:a})})]}),oo=()=>{const o=a.quests.filter(t=>(c.get(t.id)??t.status)!=="locked"&&t.tasks.some(i=>!ye(i))).sort((t,i)=>{const l=d=>d.tasks.some(p=>p.status!=="done"&&!ye(p));return(l(i)?1:0)-(l(t)?1:0)});return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"The Board — chapters as columns"}),o.length===0?e.jsx(G,{children:"No chapters carry tasks yet — the board waits for work."}):o.map(t=>e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:[t.title,e.jsx("span",{className:"lay-bookshelf-c-sub",children:"tap a step to select it; the lanes are in the rail"})]}),Fe.map(i=>{const l=t.tasks.filter(p=>p.status===i.key&&!ye(p)),d=i.key==="done"?l.slice(0,5):l;return e.jsxs("div",{className:"lay-bookshelf-c-lane",children:[e.jsxs("div",{className:"lay-bookshelf-c-lanelabel",children:[i.label," · ",l.length]}),e.jsxs("div",{className:"lay-bookshelf-c-rows",children:[d.map(p=>{const h=(s==null?void 0:s.kind)==="task"&&s.id===p.id;return e.jsx("button",{type:"button",className:`lay-bookshelf-c-step${h?" is-aimed":""}`,style:{"--accent":a.accent},"aria-pressed":h,onClick:()=>f(h?null:{kind:"task",id:p.id,questId:t.id}),children:p.title},p.id)}),l.length===0&&e.jsx("p",{className:"lay-bookshelf-c-laneempty",children:"nothing here"}),i.key==="done"&&l.length>5&&e.jsxs("p",{className:"lay-bookshelf-c-laneempty",children:["+ ",l.length-5," more sealed"]})]})]},i.key)})]},t.id))]})},ao=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"A Book to Be Written"}),e.jsxs("p",{className:"lay-bookshelf-c-prose",children:["What this book holds is not decided alone. Bring the idea to the Watch — the seats will argue what it demands, what it trains, and whether now is its time."," ",ae?"Or take the quill and write it plainly.":"Or voice the campaign to your squire — a spoken volume is written whole."]}),ae&&e.jsx(Bo,{onAdd:o=>{ae(o),E("The volume is on the shelf.")}})]}),so=()=>{const o=Ao(a),t=Co(a);return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"The volume"}),je==="__volume__"?e.jsx("div",{className:"lay-bookshelf-c-quill",children:e.jsx(Ce,{value:a.title,subtitle:a.tagline??"",subtitleLabel:"the volume's one line…",onSave:i=>{L==null||L(a.id,i),I(null),E("Renamed.")},onCancel:()=>I(null)})}):a.tagline&&e.jsx("p",{className:"lay-bookshelf-c-tagline",children:a.tagline}),k&&e.jsx("p",{className:"lay-bookshelf-c-offer",children:"This road is on the offered shelf. It is not in your realm yet — nothing in it is scheduled, counted, or on your list until you take it."}),a.description&&e.jsx("p",{className:"lay-bookshelf-c-prose",children:a.description}),!k&&!H&&!Y&&e.jsxs("p",{className:"lay-bookshelf-c-hint",children:[!Pe(a)&&!$o(a)?"A scroll still — its goal wears no date and its story is untold. Give the boss a real deadline and the book a real description, and the clasp will appear.":Pe(a)?"A scroll still — its story is untold. Tell the book what it is for and what done means, and the clasp will appear.":"A scroll still — give the goal a real date (a sworn quarter, a dated boss, a hard deadline), and the clasp will appear."," ","Or take the whole plan to the table first — it may be worth binding, or worth setting down."]}),e.jsxs("div",{className:"lay-bookshelf-c-standing",children:[t.total>0&&e.jsxs("div",{className:"lay-bookshelf-c-bar",role:"progressbar","aria-valuenow":t.percent,"aria-valuemin":0,"aria-valuemax":100,"aria-label":`${t.done} of ${t.total} steps across the book`,children:[e.jsx("span",{className:"lay-bookshelf-c-bartrack",children:e.jsx("span",{className:"lay-bookshelf-c-barfill",style:{width:`${t.percent}%`}})}),e.jsxs("span",{className:"lay-bookshelf-c-barpct",children:[t.done,"/",t.total," steps"]})]}),e.jsxs("p",{className:"lay-bookshelf-c-xp",children:[o.earned,"/",o.potential," ",Po.steps]})]}),Z.length>0&&e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["What can be done with this volume",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"tap one to aim the rail — nothing here saves until the rail is pressed"})]}),e.jsx("div",{className:"lay-bookshelf-c-rows",children:Z.map(i=>{const l=(s==null?void 0:s.kind)==="act"&&s.id===i.id;return e.jsxs("button",{type:"button",className:`lay-bookshelf-c-actrow tone-${i.tone}${l?" is-aimed":""}`,"aria-pressed":l,onClick:()=>{const d=l?null:{kind:"act",id:i.id};f(d),(!d||i.id!=="strike")&&T("")},children:[e.jsx("span",{className:"lay-bookshelf-c-actword",children:i.word}),e.jsx("span",{className:"lay-bookshelf-c-actnote",children:i.note})]},i.id)})})]}),(s==null?void 0:s.kind)==="act"&&s.id==="strike"&&e.jsxs("div",{className:"lay-bookshelf-c-strike",children:[e.jsxs("label",{htmlFor:"lay-bookshelf-c-typed",children:["This cannot be undone. Type ",e.jsx("strong",{children:a.title})," to strike it. Take a copy from the Saddlebag first if you want one."]}),e.jsx("input",{id:"lay-bookshelf-c-typed",className:"lay-bookshelf-c-input",value:le,onChange:i=>T(i.target.value),placeholder:a.title,autoComplete:"off"})]}),e.jsx(Oo,{epic:a,onSetSkill:Ve}),!k&&e.jsx(To,{epic:a,scope:"epic"}),!k&&e.jsx(Eo,{scope:"epic",targetId:a.id,targetTitle:a.title})]})},B=Ke(),to=ne??"Nothing above this rail changes your realm.",io=()=>{if(x)return"A new volume — nothing written yet";if(!a)return"No campaign is underway";const o=Ho(a,c);return pe(a)?`Closed ${Q(a.sealedAt)} — ${Lo(a)}`:be(a)?`Planned since ${Q(a.vaultedAt)} — out of your days until you begin it.`:k?`${o} · offered — not yours yet`:`${o}.`};return e.jsxs("div",{className:"lay-bookshelf-c",role:"dialog","aria-modal":"true","aria-label":"The Bookshelf",style:ce?{height:`${ce.height}px`,top:`${ce.top}px`}:void 0,children:[e.jsx("style",{children:Mo}),e.jsxs("header",{className:"lay-bookshelf-c-head-band",children:[e.jsxs("div",{className:"lay-bookshelf-c-headtext",children:[e.jsx("div",{className:"lay-bookshelf-c-kicker",children:"The Bookshelf"}),e.jsx("h2",{className:"lay-bookshelf-c-title",children:x?"A Book to Be Written":(a==null?void 0:a.title)??"The shelf"}),e.jsx("p",{className:"lay-bookshelf-c-state",children:io()})]}),e.jsx(po,{onClose:$,name:"the Bookshelf"})]}),e.jsx(bo,{rail:e.jsxs("div",{className:"lay-bookshelf-c-rail",children:[Ze(),e.jsxs(Ae,{note:to,children:[B?e.jsx(N,{tone:B.tone??"primary",onPress:B.onPress,disabled:B.disabled,note:B.note,title:B.word,children:B.word}):e.jsx(N,{tone:"plain",onPress:$,note:"back to the room",title:"Close the Bookshelf",children:"Close the shelf"}),Ye()]}),e.jsx(Ae,{dense:!0,children:Ne.map(o=>{const t=o.key==="book"?fe(v):v===o.key;return e.jsx(N,{tone:t?"primary":"plain",onPress:()=>O(o.key==="book"?We:o.key),title:`Show ${o.word}`,children:o.word},o.key)})})]}),children:e.jsx("div",{className:"lay-bookshelf-c-page",ref:re,children:v==="shelf"?Ue():x?ao():a?e.jsxs(e.Fragment,{children:[e.jsx(yo,{page:fe(v)?v:null,onChoose:Je,fill:!0,dark:!0}),v==="toc"?Ge():v==="road"?Qe():v==="board"?oo():v==="register"?eo():so()]}):e.jsx(G,{children:"No volume is open. Choose one from the shelf."})})}),X&&e.jsx("div",{className:"lay-bookshelf-c-scrim",onClick:()=>q(null),children:e.jsxs("div",{className:"lay-bookshelf-c-ceremony",onClick:o=>o.stopPropagation(),children:[e.jsx("div",{className:"lay-bookshelf-c-kicker",children:"The Binding Ceremony"}),e.jsx("h3",{className:"lay-bookshelf-c-title",children:X.title}),e.jsxs("p",{className:"lay-bookshelf-c-prose",children:["The goal wears a date: ",_o(X),". And its story is told — the book knows what it is for. Bind this scroll, and it takes its place among the books — sealed, shelved, and never silently demoted. A dream becomes a quest here."]}),e.jsxs("div",{className:"lay-bookshelf-c-ceremony-acts",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-c-cbtn",onClick:()=>q(null),children:"Not yet"}),e.jsx("button",{type:"button",className:"lay-bookshelf-c-cbtn is-seal",onClick:()=>{oe==null||oe(X.id),q(null),E("Bound — it takes its place among the books.")},children:"⚭ Bind the volume"})]})]})}),R==="forms"&&e.jsx(mo,{onClose:()=>K(null)}),R==="coin"&&e.jsx(ko,{onClose:()=>K(null)}),R==="councils"&&e.jsx(uo,{onClose:()=>K(null)})]})}const Mo=`
.lay-bookshelf-c {
  position: fixed; left: 0; right: 0; top: 0; z-index: 60;
  display: flex; flex-direction: column;
  height: 100dvh; max-height: 100dvh;
  background: var(--parchment, #1c1710); color: var(--ink, #e9dcc0);
}

/* 16px EXACTLY on anything that takes typed text — below it iOS zooms the whole
   surface in on focus and never zooms back out. Written in px on purpose, and
   set on the CARD so the three embedded writing surfaces (the quills, the
   Brief, the Tuck) inherit it rather than each being trusted to remember. */
.lay-bookshelf-c input,
.lay-bookshelf-c textarea,
.lay-bookshelf-c select { font-size: 16px; }

/* AND 44px ON THEIR BUTTONS, for the same reason and by the same route. The
   card forced the type size on the five embedded ruled surfaces and left their
   TARGETS at desktop size — .quill-open is about 33pt tall, .quill-add about
   27pt, .quill-cancel about 28pt — so the header's claim that the §5 targets
   finding is repaired was true of everything this file draws itself and false
   of everything it borrows. The .brief-section wrapper is what the Brief and
   the Tuck both actually carry (there is no .brief-panel and no .tuck-chat
   anywhere in the tree), so the rule names classes that exist.
   NO BACKTICK MAY EVER APPEAR IN THIS LITERAL — it terminates the string and
   throws at import time, which once took the whole app down. */
.lay-bookshelf-c .quill-open,
.lay-bookshelf-c .quill-add,
.lay-bookshelf-c .quill-cancel,
.lay-bookshelf-c .brief-section button { min-height: 44px; padding-block: 10px; }

.lay-bookshelf-c-head-band {
  flex: none; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  padding: calc(env(safe-area-inset-top, 0px) + 10px) calc(env(safe-area-inset-right, 0px) + 12px) 10px calc(env(safe-area-inset-left, 0px) + 16px);
  border-bottom: 1px solid var(--border, #3d3320);
}
.lay-bookshelf-c-headtext { min-width: 0; }
.lay-bookshelf-c-kicker { font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c-title {
  margin: 2px 0 0; font-size: 19px; font-weight: 500; line-height: 1.2;
  font-family: Cinzel, Georgia, serif; color: var(--ink, #e9dcc0);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.lay-bookshelf-c-state { margin: 4px 0 0; font-size: 13px; line-height: 1.4; color: var(--ink-dim, #a8987a); }
.lay-bookshelf-c .lay-close {
  flex: none; min-width: 44px; min-height: 44px; font-size: 22px;
  background: none; border: 1px solid var(--border, #3d3320); border-radius: 8px; color: var(--ink-dim, #a8987a);
}

.lay-bookshelf-c .lay-waterline { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.lay-bookshelf-c .lay-above { flex: 1; min-height: 0; display: flex; flex-direction: column; }

/* THE ONE SCROLLER, vertical only. Nothing inside it carries its own overflow,
   so a flick can never be swallowed by a nested pane — and overflow-x is shut
   because the desktop page's fixed-width children are what squeeze the
   colophon into a noodle at this width. */
.lay-bookshelf-c-page {
  flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch;
  padding: 12px calc(env(safe-area-inset-right, 0px) + 16px) 20px calc(env(safe-area-inset-left, 0px) + 16px);
}
.lay-bookshelf-c .lay-nothing { color: var(--ink-dim, #a8987a); font-size: 15px; line-height: 1.55; padding: 20px 2px; margin: 0; }

.lay-bookshelf-c-label {
  font-size: 12px; letter-spacing: .16em; text-transform: uppercase;
  color: var(--gold-bright, #f4c95d); margin: 2px 0 12px;
}
.lay-bookshelf-c-section { margin: 0 0 22px; }
.lay-bookshelf-c-head {
  margin: 0 0 8px; font-size: 15px; font-weight: 600; color: var(--gold-bright, #f4c95d);
  display: flex; flex-direction: column; gap: 3px;
}
.lay-bookshelf-c-sub { font-size: 13px; font-weight: 400; color: var(--ink-dim, #a8987a); line-height: 1.45; }
/* THE SHELF'S TWO GROUPS ON THE PHONE (D16, 2026-09-04) — the desktop's own
   .shelf-group-head, one tier down: a small-caps head over YOURS and over
   NOT YOURS, so the order is read and not inferred. */
.lay-bookshelf-c-group { font: 600 0.66rem/1 system-ui, sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-dim); margin: 1.1rem 0 0.35rem; padding-bottom: 0.3rem; border-bottom: 1px solid rgba(120, 96, 52, 0.35); }
.lay-bookshelf-c-group + .lay-bookshelf-c-section { margin-top: 0.2rem; }
.lay-bookshelf-c-rows { display: flex; flex-direction: column; gap: 10px; }
.lay-bookshelf-c-prose { margin: 0 0 12px; font-size: 15px; line-height: 1.55; color: var(--ink, #e9dcc0); }
.lay-bookshelf-c-tagline { margin: 0 0 10px; font-size: 15px; line-height: 1.5; font-style: italic; color: var(--ink-dim, #a8987a); }
.lay-bookshelf-c-hint { margin: 0 0 14px; font-size: 14px; line-height: 1.55; color: var(--ink-dim, #a8987a); font-style: italic; }
.lay-bookshelf-c-offer {
  margin: 0 0 12px; padding: 12px; font-size: 14px; line-height: 1.5;
  border: 1px solid var(--gold-bright, #f4c95d); border-radius: 10px; color: var(--ink, #e9dcc0);
}

/* The sort chips: reading furniture, wrapped rather than scrolled, because a
   second scroll axis inside the one scroller is a second way to lose a flick. */
.lay-bookshelf-c-sorts { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 16px; }
.lay-bookshelf-c-sort {
  min-height: 44px; min-width: 44px; padding: 8px 14px; font: inherit; font-size: 14px;
  background: var(--parchment-raised, #241d13); color: var(--ink-dim, #a8987a);
  border: 1px solid var(--border, #3d3320); border-radius: 999px;
}
.lay-bookshelf-c-sort.on { color: var(--gold-bright, #f4c95d); border-color: var(--gold-bright, #f4c95d); }

/* A row is ONE target with ONE meaning: it aims. The 10px gap is the seam law —
   no two adjacent hit areas may touch, because a 2.5pt overlap on the painted
   desk once decided a press by DOM order. */
.lay-bookshelf-c-vol {
  display: flex; align-items: stretch; gap: 12px; width: 100%; text-align: left;
  min-height: 60px; padding: 10px 12px; font: inherit;
  background: var(--parchment-raised, #241d13); color: var(--ink, #e9dcc0);
  border: 1px solid var(--border, #3d3320); border-radius: 10px;
}
.lay-bookshelf-c-vol.is-aimed { border-color: var(--gold-bright, #f4c95d); box-shadow: 0 0 0 1px var(--gold-bright, #f4c95d) inset; }
.lay-bookshelf-c-vol.is-here { background: #2b2216; }
.lay-bookshelf-c-spine {
  flex: none; width: 8px; border-radius: 3px; align-self: stretch;
  background: var(--accent, #8a6f3c);
}
.lay-bookshelf-c-spine.size-tall { box-shadow: inset 0 0 0 1px rgba(0,0,0,.35); }
.lay-bookshelf-c-spine.ribbon-gold { border-top: 5px solid #f4c95d; }
.lay-bookshelf-c-spine.ribbon-crimson { border-top: 5px solid #a4433a; }
.lay-bookshelf-c-spine.ribbon-linen { border-top: 5px solid #cbbb95; }
.lay-bookshelf-c-spine.is-tome { background: #5c4a2c; border-top: none; }
.lay-bookshelf-c-spine.is-quill { width: 22px; background: none; font-size: 18px; display: flex; align-items: center; justify-content: center; }
.lay-bookshelf-c-volbody { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; justify-content: center; }
.lay-bookshelf-c-voltitle { font-size: 15px; line-height: 1.35; overflow-wrap: anywhere; }
.lay-bookshelf-c-volmeta { font-size: 13px; color: var(--ink-dim, #a8987a); line-height: 1.35; }
.lay-bookshelf-c-offermark { color: var(--gold-bright, #f4c95d); }

.lay-bookshelf-c-chapters { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.lay-bookshelf-c-ch {
  display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
  min-height: 56px; padding: 10px 12px; font: inherit;
  background: var(--parchment-raised, #241d13); color: var(--ink, #e9dcc0);
  border: 1px solid var(--border, #3d3320); border-radius: 10px;
}
.lay-bookshelf-c-ch.is-aimed { border-color: var(--gold-bright, #f4c95d); box-shadow: 0 0 0 1px var(--gold-bright, #f4c95d) inset; }
.lay-bookshelf-c-ch.chapter-locked { color: var(--ink-dim, #a8987a); }
.lay-bookshelf-c-ch.chapter-complete .lay-bookshelf-c-chtitle { color: var(--ink-dim, #a8987a); }
.lay-bookshelf-c-numeral { flex: none; width: 30px; font-family: Cinzel, Georgia, serif; font-size: 14px; color: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c-chbody { display: flex; flex-direction: column; gap: 6px; min-width: 0; flex: 1; }
.lay-bookshelf-c-chtitle { font-size: 15px; line-height: 1.35; overflow-wrap: anywhere; }
.lay-bookshelf-c-chbar { display: block; height: 3px; border-radius: 2px; background: var(--border, #3d3320); overflow: hidden; }
.lay-bookshelf-c-chbar > span { display: block; height: 100%; background: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c-folio { flex: none; font-size: 13px; color: var(--ink-dim, #a8987a); }
.lay-bookshelf-c-quill { list-style: none; margin: 0 0 10px; }

.lay-bookshelf-c-lane { margin: 0 0 12px; }
.lay-bookshelf-c-lanelabel { font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-dim, #a8987a); margin: 0 0 6px; }
.lay-bookshelf-c-step {
  display: block; width: 100%; text-align: left; min-height: 48px; padding: 12px;
  font: inherit; font-size: 15px; line-height: 1.35;
  background: var(--parchment-raised, #241d13); color: var(--ink, #e9dcc0);
  border: 1px solid var(--border, #3d3320); border-left: 4px solid var(--accent, #8a6f3c); border-radius: 8px;
}
.lay-bookshelf-c-step.is-aimed { border-color: var(--gold-bright, #f4c95d); border-left-color: var(--gold-bright, #f4c95d); box-shadow: 0 0 0 1px var(--gold-bright, #f4c95d) inset; }
.lay-bookshelf-c-laneempty { margin: 0; font-size: 13px; color: var(--ink-dim, #a8987a); font-style: italic; }

.lay-bookshelf-c-standing { margin: 0 0 18px; }
.lay-bookshelf-c-bar { display: flex; align-items: center; gap: 10px; }
.lay-bookshelf-c-bartrack { flex: 1; height: 6px; border-radius: 3px; background: var(--border, #3d3320); overflow: hidden; }
.lay-bookshelf-c-barfill { display: block; height: 100%; background: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c-barpct { font-size: 13px; color: var(--ink-dim, #a8987a); }
.lay-bookshelf-c-xp { margin: 6px 0 0; font-size: 13px; color: var(--ink-dim, #a8987a); }

.lay-bookshelf-c-actrow {
  display: flex; flex-direction: column; gap: 3px; width: 100%; text-align: left;
  min-height: 56px; padding: 11px 12px; font: inherit;
  background: var(--parchment-raised, #241d13); color: var(--ink, #e9dcc0);
  border: 1px solid var(--border, #3d3320); border-radius: 10px;
}
.lay-bookshelf-c-actrow.is-aimed { border-color: var(--gold-bright, #f4c95d); box-shadow: 0 0 0 1px var(--gold-bright, #f4c95d) inset; }
.lay-bookshelf-c-actrow.tone-gold .lay-bookshelf-c-actword { color: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c-actrow.tone-kill .lay-bookshelf-c-actword { color: #d99177; }
.lay-bookshelf-c-actword { font-size: 15px; line-height: 1.3; }
.lay-bookshelf-c-actnote { font-size: 13px; color: var(--ink-dim, #a8987a); line-height: 1.35; }

.lay-bookshelf-c-strike { margin: 0 0 18px; display: flex; flex-direction: column; gap: 8px; }
.lay-bookshelf-c-strike label { font-size: 14px; line-height: 1.5; color: #d99177; }
.lay-bookshelf-c-input {
  min-height: 48px; padding: 10px 12px; font: inherit; font-size: 16px; border-radius: 8px;
  background: var(--parchment, #1c1710); color: var(--ink, #e9dcc0); border: 1px solid #7a3a2a;
}

/* THE RAIL — the desk edge. Sticky inside the surface rather than fixed to the
   viewport: a viewport-fixed rail is what buried another C layout's own act row
   underneath two other bars, hiding the one thing it had to keep visible. */
.lay-bookshelf-c-rail {
  flex: none; border-top: 1px solid var(--border, #3d3320);
  background: var(--parchment-raised, #241d13);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.lay-bookshelf-c-aim {
  display: flex; flex-direction: column; gap: 2px; min-height: 52px; justify-content: center;
  padding: 8px calc(env(safe-area-inset-right, 0px) + 16px) 4px calc(env(safe-area-inset-left, 0px) + 16px);
}
.lay-bookshelf-c-aimkind { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c-aimtext {
  font-size: 15px; line-height: 1.3; color: var(--ink, #e9dcc0);
  display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden;
}

.lay-bookshelf-c .lay-rail { padding: 0 calc(env(safe-area-inset-right, 0px) + 12px) 10px calc(env(safe-area-inset-left, 0px) + 12px); }
.lay-bookshelf-c .lay-rail-acts { display: flex; gap: 10px; align-items: stretch; }
.lay-bookshelf-c .lay-act {
  flex: 1 1 0; min-height: 56px; min-width: 44px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  padding: 8px 6px; font: inherit; border-radius: 10px;
  border: 1px solid var(--border, #3d3320); background: var(--parchment, #1c1710); color: var(--ink, #e9dcc0);
}
/* THE PRIMARY IS THE WIDEST THING IN THE RAIL and it is first, so the thumb
   finds it without looking — the design's one gold button. */
.lay-bookshelf-c .lay-rail-acts > .lay-act:first-child { flex: 2 1 0; }
.lay-bookshelf-c .lay-act-primary { border-color: var(--gold-bright, #f4c95d); color: var(--gold-bright, #f4c95d); }
.lay-bookshelf-c .lay-act-danger { border-color: #7a3a2a; color: #d99177; }
.lay-bookshelf-c .lay-act[disabled] { opacity: .45; }
.lay-bookshelf-c .lay-act-word { font-size: 16px; line-height: 1.15; text-align: center; }
/* THE TOOLTIP LAW'S TOUCH HOME: touch has no hover, so the plain meaning is a
   permanent second line rather than something a long-press might reveal — and
   iOS steals the long-press for text selection anyway. */
.lay-bookshelf-c .lay-act-note { font-size: 11px; color: var(--ink-dim, #a8987a); line-height: 1.15; text-align: center; }
.lay-bookshelf-c .lay-rail-note { margin: 8px 2px 0; font-size: 13px; color: var(--ink-dim, #a8987a); line-height: 1.4; min-height: 18px; }
.lay-bookshelf-c .lay-rail-dense { padding-top: 0; padding-bottom: 8px; }
.lay-bookshelf-c .lay-rail-dense .lay-act { min-height: 44px; }
.lay-bookshelf-c .lay-rail-dense .lay-rail-acts > .lay-act:first-child { flex: 1 1 0; }
.lay-bookshelf-c .lay-rail-dense .lay-act-word { font-size: 13px; }

.lay-bookshelf-c-scrim {
  position: fixed; inset: 0; z-index: 70; background: rgba(8, 6, 3, .74);
  display: flex; align-items: flex-end; justify-content: center;
}
.lay-bookshelf-c-ceremony {
  width: 100%; max-height: 86dvh; overflow-y: auto;
  padding: 20px calc(env(safe-area-inset-right, 0px) + 18px) calc(env(safe-area-inset-bottom, 0px) + 18px) calc(env(safe-area-inset-left, 0px) + 18px);
  background: var(--parchment-raised, #241d13); color: var(--ink, #e9dcc0);
  border-top: 1px solid var(--gold-bright, #f4c95d); border-radius: 14px 14px 0 0;
}
.lay-bookshelf-c-ceremony-acts { display: flex; gap: 10px; margin-top: 6px; }
.lay-bookshelf-c-cbtn {
  flex: 1 1 0; min-height: 52px; font: inherit; font-size: 16px; border-radius: 10px;
  background: var(--parchment, #1c1710); color: var(--ink, #e9dcc0); border: 1px solid var(--border, #3d3320);
}
.lay-bookshelf-c-cbtn.is-seal { border-color: var(--gold-bright, #f4c95d); color: var(--gold-bright, #f4c95d); }
`;export{Zo as default};
