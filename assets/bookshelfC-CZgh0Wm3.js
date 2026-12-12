import{r as n,j as e}from"./styles-DZxd1L5p.js";import{dM as J,dL as ze,dN as so,dP as to,dS as lo,eh as io,ei as no,dY as ce,dO as ro,bS as co,dp as ho,bT as U,dX as fo,bW as Ie,by as N,e2 as po,e3 as bo,e4 as yo,ed as mo,dV as he,dW as fe,ef as ko,bH as xo,bG as uo,s as G,ec as go,dT as Be,ee as vo,eq as Ae,dZ as wo,r as jo,d_ as No,i as pe,eb as So,eg as zo,dR as Io,ej as Ce,ek as Bo,el as Ao,d$ as Co,e0 as Po,e1 as $o,em as Oo,e5 as Pe,e6 as me,e7 as $e,e8 as Oe,e9 as Te,en as To,dQ as Eo,eu as Lo}from"./index-DOXPhGzF.js";import{c as Fo}from"./shelfStanding-Bxvh3t48.js";const Ro=r=>To(r,{max:48})??"a dated path exists",Q=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV"],w="__a-book-to-be-written__",be={shelf:{label:"Shelf",fn:(r,b)=>Te(r)-Te(b)},alpha:{label:"A–Z",fn:(r,b)=>r.title.localeCompare(b.title)},difficulty:{label:"Difficulty",fn:(r,b)=>Oe(b)-Oe(r)},left:{label:"Tasks left",fn:(r,b)=>$e(b)-$e(r)},tier:{label:"Stature",fn:(r,b)=>Pe[me(b)]-Pe[me(r)]}},ye=[{key:"councils",title:"The Book of Councils",line:"the realm’s case law — waiting and ruled"},{key:"forms",title:"The Book of Forms",line:"the craft of being heard"},{key:"coin",title:"The Book of Coin",line:"rules written before the coin moves"}],Ee=[{key:"todo",label:"To do"},{key:"waiting",label:"In other hands"},{key:"done",label:"Sealed"}],qo={todo:"To do",waiting:"In other hands",done:"Sealed"};function Vo(){const[r,b]=n.useState(null);return n.useEffect(()=>{const d=typeof window>"u"?null:window.visualViewport;if(!d)return;const S=()=>{const m=window.innerHeight-d.height;b(m>120?{height:d.height,top:d.offsetTop}:null)};return S(),d.addEventListener("resize",S),d.addEventListener("scroll",S),()=>{d.removeEventListener("resize",S),d.removeEventListener("scroll",S)}},[]),r}function Do({epics:r,today:b=null,statuses:d,openTo:S,onSelectQuest:m,onGoToRoundTable:y,onBind:ee,onTakeOffering:z,offerPlacement:ke,onAddQuest:xe,onAddEpic:oe,onMoveTask:ue,onEditQuest:H,onEditEpic:E,onVault:ae,onWake:A,onUnseal:C,onStrike:_,onSetWaits:Le,onClose:P,onVolumeShown:Fe,onSetSkill:Re}){const[W,qe]=n.useState("shelf"),x=n.useMemo(()=>{var o;return[...r].sort(((o=be[W])==null?void 0:o.fn)??be.shelf.fn)},[r,W]),ge=n.useMemo(()=>x.filter(J),[x]),M=n.useMemo(()=>ze(x),[x]),[se,te]=n.useState(()=>so([...ze(x),...x],S)),u=se===w,a=u?null:x.find(o=>o.id===se)??M[0]??x[0]??null,[L,$]=n.useState(a?"toc":"shelf"),[Ve,He]=n.useState("toc"),[s,f]=n.useState(null),[ve,I]=n.useState(null),[D,F]=n.useState(null),[le,O]=n.useState(""),[ie,T]=n.useState(null),[R,X]=n.useState(null),_e=ye,ne=n.useRef(null),re=Vo();n.useEffect(()=>{var o,t;f(null),O(""),I(null),(t=(o=ne.current)==null?void 0:o.scrollTo)==null||t.call(o,{top:0})},[se]),n.useEffect(()=>{var o,t;f(null),O(""),(t=(o=ne.current)==null?void 0:o.scrollTo)==null||t.call(o,{top:0})},[L]),n.useEffect(()=>{if(!ie)return;const o=setTimeout(()=>T(null),4e3);return()=>clearTimeout(o)},[ie]),n.useEffect(()=>{const o=t=>{t.key==="Escape"&&!R&&(P==null||P())};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[P,R]);const q=(o,t)=>{t==null||t(),T(o)},k=a?J(a):!1,V=a?to(a):!1,K=a?lo(a):!1,g=a?io(a,{canStrike:!!_,isStanding:no(a),isOffered:k}):{show:!1,primary:null,strike:!1},Y=n.useMemo(()=>{if(!a)return[];const o=[];return k&&z&&o.push({id:"take",word:"✦ Take this road — make it mine",note:"nothing in it is scheduled or counted until you do",tone:"primary"}),!k&&!V&&K&&o.push({id:"bind",word:"⚭ Perform the Binding",note:"the goal wears a date and the book tells its story",tone:"primary"}),o.push({id:"review",word:"⚔ Review this plan at the Watch’s table",note:"the seats read what is still open; finished steps are history",tone:"plain"}),g.show&&g.primary==="reopen"&&o.push({id:"reopen",word:"Reopen it",note:"the ending is kept for the next closing and the road returns to your days",tone:"plain"}),g.show&&g.primary==="wake"&&o.push({id:"wake",word:"Begin it",note:"it returns to your days",tone:"plain"}),g.show&&g.primary==="sleep"&&o.push({id:"sleep",word:"Mark it planned",note:"out of your days until you begin it — reversible",tone:"plain"}),E&&o.push({id:"rename",word:"Rename this volume",note:"its title and its one line",tone:"plain"}),g.strike&&o.push({id:"strike",word:"Strike it",note:"remove it entirely — there is no undo",tone:"danger"}),o},[a,k,V,K,g.show,g.primary,g.strike,z,E]),Z=(o,t)=>{f(null),q(o,t)},We=o=>{if(a){if(o==="take")return Z("Taken — the road is yours.",()=>z==null?void 0:z(a.id));if(o==="bind")return f(null),F(a);if(o==="review")return f(null),y==null?void 0:y(a.id);if(o==="reopen")return Z("Reopened — the road returns to your days.",()=>C==null?void 0:C(a.id));if(o==="wake")return Z("Begun — it is in your days again.",()=>A==null?void 0:A(a.id));if(o==="sleep")return Z("Marked planned — out of your days until you begin it.",()=>ae==null?void 0:ae(a.id));if(o==="rename"){I("__volume__");return}}},j=(()=>{if((s==null?void 0:s.kind)!=="task"||!a)return null;const o=a.quests.find(l=>l.id===s.questId),t=o==null?void 0:o.tasks.find(l=>l.id===s.id);return!o||!t?null:{quest:o,task:t,lane:t.status,title:t.title,questTitle:o.title}})(),Me=()=>{if((s==null?void 0:s.kind)==="volume"){if(s.id===w)return{word:"Begin a new volume",note:"an empty book, and the table to argue it at",onPress:()=>{te(w),$("volume")}};const t=x.find(l=>l.id===s.id);return t?{word:`Open ${t.title.length>26?`${t.title.slice(0,24)}…`:t.title}`,note:J(t)?"offered — read what it asks before you take it":"its table of contents",onPress:()=>{te(t.id),$("toc")}}:null}if((s==null?void 0:s.kind)==="tome"){const t=ye.find(l=>l.key===s.id);return{word:`Open ${(t==null?void 0:t.title)??"the book"}`,note:(t==null?void 0:t.line)??"",onPress:()=>X(s.id)}}if((s==null?void 0:s.kind)==="chapter"&&a){const t=a.quests.findIndex(c=>c.id===s.id),l=a.quests[t];return l?(d.get(l.id)??l.status)==="locked"?{word:"A sealed chapter",note:`it ${mo(l,r,d)} — nothing to open yet`,disabled:!0,onPress:()=>{}}:{word:`Open chapter ${Q[t]??t+1}`,note:l.title,onPress:()=>m==null?void 0:m(l.id)}:null}if((s==null?void 0:s.kind)==="task")return j?{word:"Open the chapter",note:j.questTitle,onPress:()=>m==null?void 0:m(s.questId)}:null;if((s==null?void 0:s.kind)==="act"&&a){const t=Y.find(l=>l.id===s.id);return t?t.id==="strike"?{word:"Strike it",note:le.trim()===a.title?"this cannot be undone":"type the volume’s title above to arm this",tone:"danger",disabled:le.trim()!==a.title,onPress:()=>{var l;_==null||_(a.id),f(null),O(""),te(((l=M.find(i=>i.id!==a.id))==null?void 0:l.id)??w),$("shelf")}}:{word:t.word,note:t.note,tone:t.tone,onPress:()=>We(t.id)}:null}if(u)return{word:"⚔ Take it to the Watch",note:"the seats argue what it demands and whether now is its time",onPress:()=>y==null?void 0:y()};if(!a)return{word:"⚔ Take it to the Watch",note:"a first campaign is argued before it is written",onPress:()=>y==null?void 0:y()};if(k&&z)return{word:"✦ Take this road — make it mine",note:"nothing in it is scheduled or counted until you do",onPress:()=>q("Taken — the road is yours.",()=>z(a.id))};if(!V&&K)return{word:"⚭ Perform the Binding",note:"the goal wears a date and the book tells its story",onPress:()=>F(a)};if(he(a))return{word:"Reopen it",note:"closed — reopen it if you sealed it by mistake",onPress:()=>q("Reopened — the road returns to your days.",()=>C==null?void 0:C(a.id))};if(fe(a))return{word:"Begin it",note:"planned — bring it back into your days",onPress:()=>q("Begun — it is in your days again.",()=>A==null?void 0:A(a.id))};const o=a.quests.findIndex(t=>{const l=d.get(t.id)??t.status;return l!=="complete"&&l!=="locked"});return o>=0?{word:`Open chapter ${Q[o]??o+1}`,note:a.quests[o].title,onPress:()=>m==null?void 0:m(a.quests[o].id)}:{word:"⚔ Review this plan at the Watch’s table",note:a.quests.length?"every chapter is closed — is the book finished?":"the book has no chapters yet",onPress:()=>y==null?void 0:y(a.id)}},De=()=>{const o=[];if((s==null?void 0:s.kind)==="chapter"&&H){const t=a==null?void 0:a.quests.find(i=>i.id===s.id),l=t?d.get(t.id)??t.status:null;t&&l!=="locked"&&o.push(e.jsx(N,{tone:"plain",onPress:()=>{I(t.id),$("toc")},note:"its name only",title:`Rename "${t.title}"`,children:"Rename"},"rename-chapter"))}return(s==null?void 0:s.kind)==="task"&&ue&&j&&(ko(s.id)?o.push(e.jsx(N,{tone:"plain",disabled:!0,note:xo(uo(s.id)).note,title:"This step is sealed by its own act, not by moving a card",children:"Sealed by the act"},"sealed-by-act")):Ee.filter(t=>t.key!==j.lane).forEach(t=>{o.push(e.jsx(N,{tone:"plain",onPress:()=>q(`Moved to ${t.label}.`,()=>ue(s.questId,s.id,t.key)),note:"on this board",title:`Move it to ${t.label}`,children:t.label},`lane-${t.key}`))})),(s==null?void 0:s.kind)==="act"&&s.id==="strike"&&o.push(e.jsx(N,{tone:"plain",onPress:()=>{f(null),O("")},note:"leave it standing",title:"Keep the volume",children:"Keep it"},"keep")),s&&s.kind!=="act"&&s.kind!=="task"&&o.push(e.jsx(N,{tone:"plain",onPress:()=>f(null),note:"back to the volume",title:"Clear the selection",children:"Clear"},"unaim")),o},Xe=()=>{var l,i,c,p;let o="This volume",t=(a==null?void 0:a.title)??"No volume open";if(u)o="A new volume",t="A Book to Be Written";else if((s==null?void 0:s.kind)==="volume")o=s.id===w?"Selected":"Selected volume",t=s.id===w?"A Book to Be Written":((l=x.find(h=>h.id===s.id))==null?void 0:l.title)??"";else if((s==null?void 0:s.kind)==="tome")o="Selected book",t=((i=ye.find(h=>h.key===s.id))==null?void 0:i.title)??"";else if((s==null?void 0:s.kind)==="chapter"){const h=(a==null?void 0:a.quests.findIndex(de=>de.id===s.id))??-1;o=`Selected chapter ${Q[h]??h+1}`,t=((c=a==null?void 0:a.quests[h])==null?void 0:c.title)??""}else(s==null?void 0:s.kind)==="task"?(o=j?`Selected step · ${qo[j.lane]}`:"Selected step",t=(j==null?void 0:j.title)??""):(s==null?void 0:s.kind)==="act"?(o="Selected act",t=((p=Y.find(h=>h.id===s.id))==null?void 0:p.word)??""):a&&(o=he(a)?`Closed ${G(a.sealedAt)}`:fe(a)?`Planned since ${G(a.vaultedAt)}`:k?"Offered — not yours yet":V?"Bound":"A scroll still");return e.jsxs("div",{className:"lay-bookshelf-c-aim",children:[e.jsx("span",{className:"lay-bookshelf-c-aimkind",children:o}),e.jsx("span",{className:"lay-bookshelf-c-aimtext",children:t})]})},we=a||u?u?[{key:"shelf",word:"Shelf"},{key:"volume",word:"Volume"}]:[{key:"shelf",word:"Shelf"},{key:"book",word:"The book"},{key:"volume",word:"Volume"}]:[{key:"shelf",word:"Shelf"}],v=L==="shelf"||we.some(o=>o.key===L)||a&&!u&&ce(L)?L:"shelf";ro(v==="shelf"||u?null:a==null?void 0:a.id,Fe);const Ke=o=>{He(o),$(o)},je=o=>{const t=Eo(o,d),l=(s==null?void 0:s.kind)==="volume"&&s.id===o.id,i=o.id===(a==null?void 0:a.id),c=J(o);return e.jsxs("button",{type:"button",className:`lay-bookshelf-c-vol${l?" is-aimed":""}${i?" is-here":""}`,style:{"--accent":o.accent},"aria-pressed":l,onClick:()=>f(l?null:{kind:"volume",id:o.id}),children:[e.jsx("span",{className:`lay-bookshelf-c-spine ribbon-${Lo(o)} size-${me(o)}`,"aria-hidden":"true"}),e.jsxs("span",{className:"lay-bookshelf-c-volbody",children:[e.jsxs("span",{className:"lay-bookshelf-c-voltitle",children:[c&&e.jsx("span",{className:"lay-bookshelf-c-offermark","aria-hidden":"true",children:"✦ "}),o.title]}),e.jsxs("span",{className:"lay-bookshelf-c-volmeta",children:[t.done,"/",t.total," chapters closed",i?" · open now":"",c?" · offered, not yours yet":""]})]})]},o.id)},Ne=()=>ge.length===0?null:e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["Offered",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"yours if you take them — read one before you do"})]}),e.jsx("div",{className:"lay-bookshelf-c-rows",children:ge.map(je)})]},"offered"),Se=ke==="lead"||ke==="B",Ye=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-sorts",role:"group","aria-label":"How the shelf is ordered",children:Object.entries(be).map(([o,t])=>e.jsx("button",{type:"button",className:`lay-bookshelf-c-sort${W===o?" on":""}`,"aria-pressed":W===o,onClick:()=>qe(o),children:t.label},o))}),Se&&Ne(),e.jsx("div",{className:"lay-bookshelf-c-group",children:"Yours"}),e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["Your campaigns",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"underway — the present. Plans and unbound scrolls stand in the Watch; closed volumes rest in the Library."})]}),M.length===0?e.jsx(U,{children:"No campaign is underway. That is a beginning, not a gap — a life project becomes a volume once the table has argued what it demands."}):e.jsx("div",{className:"lay-bookshelf-c-rows",children:M.map(je)})]}),e.jsx("section",{className:"lay-bookshelf-c-section",children:e.jsx("div",{className:"lay-bookshelf-c-rows",children:e.jsxs("button",{type:"button",className:`lay-bookshelf-c-vol is-unwritten${(s==null?void 0:s.kind)==="volume"&&s.id===w?" is-aimed":""}`,"aria-pressed":(s==null?void 0:s.kind)==="volume"&&s.id===w,onClick:()=>f((s==null?void 0:s.kind)==="volume"&&s.id===w?null:{kind:"volume",id:w}),children:[e.jsx("span",{className:"lay-bookshelf-c-spine is-quill","aria-hidden":"true",children:"🪶"}),e.jsxs("span",{className:"lay-bookshelf-c-volbody",children:[e.jsx("span",{className:"lay-bookshelf-c-voltitle",children:"A Book to Be Written"}),e.jsx("span",{className:"lay-bookshelf-c-volmeta",children:"Life is not over. There is always another volume."})]})]})})}),e.jsx("div",{className:"lay-bookshelf-c-group",children:"Not yours"}),!Se&&Ne(),e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["The other books",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"not campaigns — books the realm keeps"})]}),e.jsx("div",{className:"lay-bookshelf-c-rows",children:_e.map(o=>{const t=(s==null?void 0:s.kind)==="tome"&&s.id===o.key;return e.jsxs("button",{type:"button",className:`lay-bookshelf-c-vol is-tome${t?" is-aimed":""}`,"aria-pressed":t,onClick:()=>f(t?null:{kind:"tome",id:o.key}),children:[e.jsx("span",{className:"lay-bookshelf-c-spine is-tome","aria-hidden":"true"}),e.jsxs("span",{className:"lay-bookshelf-c-volbody",children:[e.jsx("span",{className:"lay-bookshelf-c-voltitle",children:o.title}),e.jsx("span",{className:"lay-bookshelf-c-volmeta",children:o.line})]})]},o.key)})})]})]}),Ze=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"Table of Contents"}),a.quests.length===0?e.jsx(U,{children:"This volume has no chapters yet. Write one below, or take the whole plan to the Watch and let the seats argue what it should hold."}):e.jsx("ol",{className:"lay-bookshelf-c-chapters",children:a.quests.map((o,t)=>{const l=d.get(o.id)??o.status,i=go(o),c=l==="locked",p=l==="complete",h=(s==null?void 0:s.kind)==="chapter"&&s.id===o.id;return ve===o.id?e.jsx("li",{className:"lay-bookshelf-c-quill",children:e.jsx(Be,{value:o.title,onSave:de=>{H==null||H(o.id,de),I(null),T("Renamed.")},onCancel:()=>I(null)})},o.id):e.jsx("li",{children:e.jsxs("button",{type:"button",className:`lay-bookshelf-c-ch chapter-${l}${h?" is-aimed":""}`,"aria-pressed":h,onClick:()=>f(h?null:{kind:"chapter",id:o.id}),children:[e.jsxs("span",{className:"lay-bookshelf-c-numeral",children:[Q[t]??t+1,"."]}),e.jsxs("span",{className:"lay-bookshelf-c-chbody",children:[e.jsx("span",{className:"lay-bookshelf-c-chtitle",children:c?"A Sealed Chapter":o.title}),!c&&i.total>0&&e.jsx("span",{className:"lay-bookshelf-c-chbar","aria-hidden":"true",children:e.jsx("span",{style:{width:`${i.percent}%`}})})]}),e.jsx("span",{className:"lay-bookshelf-c-folio",children:p?"✓":c?"🔒":`${i.done}/${i.total}`})]})},o.id)})}),xe&&e.jsx(vo,{onAdd:o=>xe(a.id,o)})]}),Je=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:Ae("road")}),e.jsx("div",{className:"book-leaf",children:e.jsx(wo,{book:a,epics:r,statuses:d,today:b??jo(),onSelectQuest:o=>f({kind:"chapter",id:o}),onSetWaits:Le,titleAct:"choose it; the rail opens it"})})]}),Ue=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:Ae("register")}),e.jsx("div",{className:"book-leaf",children:e.jsx(No,{book:a})})]}),Ge=()=>{const o=a.quests.filter(t=>(d.get(t.id)??t.status)!=="locked"&&t.tasks.some(l=>!pe(l))).sort((t,l)=>{const i=c=>c.tasks.some(p=>p.status!=="done"&&!pe(p));return(i(l)?1:0)-(i(t)?1:0)});return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"The Board — chapters as columns"}),o.length===0?e.jsx(U,{children:"No chapters carry tasks yet — the board waits for work."}):o.map(t=>e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:[t.title,e.jsx("span",{className:"lay-bookshelf-c-sub",children:"tap a step to select it; the lanes are in the rail"})]}),Ee.map(l=>{const i=t.tasks.filter(p=>p.status===l.key&&!pe(p)),c=l.key==="done"?i.slice(0,5):i;return e.jsxs("div",{className:"lay-bookshelf-c-lane",children:[e.jsxs("div",{className:"lay-bookshelf-c-lanelabel",children:[l.label," · ",i.length]}),e.jsxs("div",{className:"lay-bookshelf-c-rows",children:[c.map(p=>{const h=(s==null?void 0:s.kind)==="task"&&s.id===p.id;return e.jsx("button",{type:"button",className:`lay-bookshelf-c-step${h?" is-aimed":""}`,style:{"--accent":a.accent},"aria-pressed":h,onClick:()=>f(h?null:{kind:"task",id:p.id,questId:t.id}),children:p.title},p.id)}),i.length===0&&e.jsx("p",{className:"lay-bookshelf-c-laneempty",children:"nothing here"}),l.key==="done"&&i.length>5&&e.jsxs("p",{className:"lay-bookshelf-c-laneempty",children:["+ ",i.length-5," more sealed"]})]})]},l.key)})]},t.id))]})},Qe=()=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"A Book to Be Written"}),e.jsxs("p",{className:"lay-bookshelf-c-prose",children:["What this book holds is not decided alone. Bring the idea to the Watch — the seats will argue what it demands, what it trains, and whether now is its time."," ",oe?"Or take the quill and write it plainly.":"Or voice the campaign to your squire — a spoken volume is written whole."]}),oe&&e.jsx(So,{onAdd:o=>{oe(o),T("The volume is on the shelf.")}})]}),eo=()=>{const o=zo(a),t=Io(a);return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lay-bookshelf-c-label",children:"The volume"}),ve==="__volume__"?e.jsx("div",{className:"lay-bookshelf-c-quill",children:e.jsx(Be,{value:a.title,subtitle:a.tagline??"",subtitleLabel:"the volume's one line…",onSave:l=>{E==null||E(a.id,l),I(null),T("Renamed.")},onCancel:()=>I(null)})}):a.tagline&&e.jsx("p",{className:"lay-bookshelf-c-tagline",children:a.tagline}),k&&e.jsx("p",{className:"lay-bookshelf-c-offer",children:"This road is on the offered shelf. It is not in your realm yet — nothing in it is scheduled, counted, or on your list until you take it."}),a.description&&e.jsx("p",{className:"lay-bookshelf-c-prose",children:a.description}),!k&&!V&&!K&&e.jsxs("p",{className:"lay-bookshelf-c-hint",children:[!Ce(a)&&!Bo(a)?"A scroll still — its goal wears no date and its story is untold. Give the boss a real deadline and the book a real description, and the clasp will appear.":Ce(a)?"A scroll still — its story is untold. Tell the book what it is for and what done means, and the clasp will appear.":"A scroll still — give the goal a real date (a sworn quarter, a dated boss, a hard deadline), and the clasp will appear."," ","Or take the whole plan to the table first — it may be worth binding, or worth setting down."]}),e.jsxs("div",{className:"lay-bookshelf-c-standing",children:[t.total>0&&e.jsxs("div",{className:"lay-bookshelf-c-bar",role:"progressbar","aria-valuenow":t.percent,"aria-valuemin":0,"aria-valuemax":100,"aria-label":`${t.done} of ${t.total} steps across the book`,children:[e.jsx("span",{className:"lay-bookshelf-c-bartrack",children:e.jsx("span",{className:"lay-bookshelf-c-barfill",style:{width:`${t.percent}%`}})}),e.jsxs("span",{className:"lay-bookshelf-c-barpct",children:[t.done,"/",t.total," steps"]})]}),e.jsxs("p",{className:"lay-bookshelf-c-xp",children:[o.earned,"/",o.potential," ",Ao.steps]})]}),Y.length>0&&e.jsxs("section",{className:"lay-bookshelf-c-section",children:[e.jsxs("h3",{className:"lay-bookshelf-c-head",children:["What can be done with this volume",e.jsx("span",{className:"lay-bookshelf-c-sub",children:"tap one to aim the rail — nothing here saves until the rail is pressed"})]}),e.jsx("div",{className:"lay-bookshelf-c-rows",children:Y.map(l=>{const i=(s==null?void 0:s.kind)==="act"&&s.id===l.id;return e.jsxs("button",{type:"button",className:`lay-bookshelf-c-actrow tone-${l.tone}${i?" is-aimed":""}`,"aria-pressed":i,onClick:()=>{const c=i?null:{kind:"act",id:l.id};f(c),(!c||l.id!=="strike")&&O("")},children:[e.jsx("span",{className:"lay-bookshelf-c-actword",children:l.word}),e.jsx("span",{className:"lay-bookshelf-c-actnote",children:l.note})]},l.id)})})]}),(s==null?void 0:s.kind)==="act"&&s.id==="strike"&&e.jsxs("div",{className:"lay-bookshelf-c-strike",children:[e.jsxs("label",{htmlFor:"lay-bookshelf-c-typed",children:["This cannot be undone. Type ",e.jsx("strong",{children:a.title})," to strike it. Take a copy from the Saddlebag first if you want one."]}),e.jsx("input",{id:"lay-bookshelf-c-typed",className:"lay-bookshelf-c-input",value:le,onChange:l=>O(l.target.value),placeholder:a.title,autoComplete:"off"})]}),e.jsx(Co,{epic:a,onSetSkill:Re}),!k&&e.jsx(Po,{epic:a,scope:"epic"}),!k&&e.jsx($o,{scope:"epic",targetId:a.id,targetTitle:a.title})]})},B=Me(),oo=ie??"Nothing above this rail changes your realm.",ao=()=>{if(u)return"A new volume — nothing written yet";if(!a)return"No campaign is underway";const o=Fo(a,d);return he(a)?`Closed ${G(a.sealedAt)} — ${Oo(a)}`:fe(a)?`Planned since ${G(a.vaultedAt)} — out of your days until you begin it.`:k?`${o} · offered — not yours yet`:`${o}.`};return e.jsxs("div",{className:"lay-bookshelf-c",role:"dialog","aria-modal":"true","aria-label":"The Bookshelf",style:re?{height:`${re.height}px`,top:`${re.top}px`}:void 0,children:[e.jsx("style",{children:Ho}),e.jsxs("header",{className:"lay-bookshelf-c-head-band",children:[e.jsxs("div",{className:"lay-bookshelf-c-headtext",children:[e.jsx("div",{className:"lay-bookshelf-c-kicker",children:"The Bookshelf"}),e.jsx("h2",{className:"lay-bookshelf-c-title",children:u?"A Book to Be Written":(a==null?void 0:a.title)??"The shelf"}),e.jsx("p",{className:"lay-bookshelf-c-state",children:ao()})]}),e.jsx(co,{onClose:P,name:"the Bookshelf"})]}),e.jsx(ho,{rail:e.jsxs("div",{className:"lay-bookshelf-c-rail",children:[Xe(),e.jsxs(Ie,{note:oo,children:[B?e.jsx(N,{tone:B.tone??"primary",onPress:B.onPress,disabled:B.disabled,note:B.note,title:B.word,children:B.word}):e.jsx(N,{tone:"plain",onPress:P,note:"back to the room",title:"Close the Bookshelf",children:"Close the shelf"}),De()]}),e.jsx(Ie,{dense:!0,children:we.map(o=>{const t=o.key==="book"?ce(v):v===o.key;return e.jsx(N,{tone:t?"primary":"plain",onPress:()=>$(o.key==="book"?Ve:o.key),title:`Show ${o.word}`,children:o.word},o.key)})})]}),children:e.jsx("div",{className:"lay-bookshelf-c-page",ref:ne,children:v==="shelf"?Ye():u?Qe():a?e.jsxs(e.Fragment,{children:[e.jsx(fo,{page:ce(v)?v:null,onChoose:Ke,fill:!0,dark:!0}),v==="toc"?Ze():v==="road"?Je():v==="board"?Ge():v==="register"?Ue():eo()]}):e.jsx(U,{children:"No volume is open. Choose one from the shelf."})})}),D&&e.jsx("div",{className:"lay-bookshelf-c-scrim",onClick:()=>F(null),children:e.jsxs("div",{className:"lay-bookshelf-c-ceremony",onClick:o=>o.stopPropagation(),children:[e.jsx("div",{className:"lay-bookshelf-c-kicker",children:"The Binding Ceremony"}),e.jsx("h3",{className:"lay-bookshelf-c-title",children:D.title}),e.jsxs("p",{className:"lay-bookshelf-c-prose",children:["The goal wears a date: ",Ro(D),". And its story is told — the book knows what it is for. Bind this scroll, and it takes its place among the books — sealed, shelved, and never silently demoted. A dream becomes a quest here."]}),e.jsxs("div",{className:"lay-bookshelf-c-ceremony-acts",children:[e.jsx("button",{type:"button",className:"lay-bookshelf-c-cbtn",onClick:()=>F(null),children:"Not yet"}),e.jsx("button",{type:"button",className:"lay-bookshelf-c-cbtn is-seal",onClick:()=>{ee==null||ee(D.id),F(null),T("Bound — it takes its place among the books.")},children:"⚭ Bind the volume"})]})]})}),R==="forms"&&e.jsx(po,{onClose:()=>X(null)}),R==="coin"&&e.jsx(bo,{onClose:()=>X(null)}),R==="councils"&&e.jsx(yo,{onClose:()=>X(null)})]})}const Ho=`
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
`;export{Do as default};
