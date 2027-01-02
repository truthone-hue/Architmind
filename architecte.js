/* Architmind CI : l'agent architecte, côté site.
   Le client décrit son projet avec ses mots. Le serveur (serveur-paiment/src/architecte.js) traduit la demande en réglages ;
   ici, le moteur du site dessine et mesure plusieurs plans ; le serveur les compare et explique son choix.
   Sans serveur, sans clé, sans compte ou sans internet : rien ne change, le formulaire et les corrections marchent comme avant. */
window.ARCHI=(function(){
const $=s=>document.querySelector(s),EN=()=>document.documentElement.lang==="en",T=(fr,en)=>EN()?en:fr;
const xe=t=>String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const MAX=1500,PATIENCE=12000; // durée de recherche après laquelle on s'arrête dès qu'un bon plan existe
let B=null,ON=false,BUSY=false,ECH=[],ACQ={},PLA=[],NOTE=null;
const base=()=>String((B.CFG.paiementUrl)||"").replace(/\/$/,""),pause=()=>new Promise(r=>setTimeout(r,30));
const maison=p=>/^(pp|r1|r2)$/.test(p.type)||fam23p(p);

/* ---------- serveur ---------- */
async function appel(corps){
  const jeton=await B.auth().user.getIdToken(),ab=new AbortController(),to=setTimeout(()=>ab.abort(),120000);
  try{const r=await fetch(base()+"/api/architecte",{method:"POST",signal:ab.signal,headers:{"Content-Type":"application/json",Authorization:"Bearer "+jeton},body:JSON.stringify(Object.assign({},corps,{langue:EN()?"en":"fr"}))});
    const j=await r.json().catch(()=>({}));if(!r.ok) throw Object.assign(new Error(j.erreur||"architecte"),{code:j.code||"indisponible",dit:j.erreur});return j}
  finally{clearTimeout(to)}}
// l'agent n'apparaît que si le serveur dit qu'il est réglé
async function etat(){if(!B.CFG.architecte||!base()||!navigator.onLine) return;
  try{const j=await(await fetch(base()+"/api/sante")).json();ON=!!(j&&j.reglages&&j.reglages.ARCHITECTE)}catch(e){ON=false}
  montre()}
function panne(e){return e&&e.code==="quota"?T(e.dit||"",  "You have used all your requests to the architect for today.")
  :e&&e.code==="epuise"?T("L'architecte a fini ses études pour aujourd'hui. Il revient demain. En attendant, remplissez le formulaire ci-dessous.","The architect has used up today's studies. It will be back tomorrow. Meanwhile, please fill in the form below.")
  :e&&/^(vide|long|occupe)$/.test(e.code)&&!EN()?e.dit:T("L'architecte ne répond pas pour le moment. Vous pouvez remplir le formulaire ci-dessous : il marche sans lui.","The architect is not answering right now. You can fill in the form below: it works without it.")}

/* ---------- du choix de l'agent au moteur ---------- */
// réglages reçus -> projet complet, comme si le formulaire avait été rempli
function projet(R,P){
  const city=CITIES[R.city]?R.city:"",area=+R.area;if(!city||!(area>0)) return null;
  const p=B.xpParams(city,area,+R.n||3,R.std||"std",R.type||"pp",{pv:33});
  ["fw","or","style","toit","murs","garage","piscine","bureau","openK","suites","service","cellier","buanderie","solaire","citerne","arc","pli","acc","amis","parRdc","chRdc","salonEt","balcon","bureauEt","usage","nf","apts","aptType","rdc","lift","roofTerrace","genset","nb","et","etUse","seed"].forEach(k=>{if(R[k]!==undefined) p[k]=R[k]});
  if(R.or===undefined) p.orA=1;if(p.type!=="pp") delete p.pli;
  const d=dimsFrom(area,p.shape,+p.fw||0);p.W=d.W;p.D=d.D;Object.assign(p,reculs(d.W,d.D,p.pv));
  if(R.ra!==undefined) Object.assign(p,{ra:R.ra,raU:1});if(R.rl!==undefined) Object.assign(p,{rl:R.rl,rlU:1});
  if(p.type==="com"&&p.nb<p.et+1) p.nb=p.et+1;
  const L=(P||[]).filter(x=>admis23(p,x));if(L.length){p.plc=L;p.wish=texte(p)}
  return p}
// les places et la buanderie vivent dans « Quelques précisions » : le client les y retrouve et peut les changer
const texte=p=>[...(p.plc||[]).map(lab23p),p.buanderie?"buanderie":""].filter(Boolean).join(", ");

// ce que le moteur a vraiment dessiné, en chiffres, pour que l'agent juge sur des faits
function mesure(p,m){const u=m.site?m.unit:m,r1=v=>Math.round(v*10)/10,o={type:p.type,cout_fcfa:Math.round(m.total),terrain_m2:p.area,rue_au:p.or||"S",surface_batie_m2:r1(+m.builtArea||0),emprise_au_sol_m2:r1(+m.foot||0)};
  o.niveaux=(u.levels||[]).slice(0,3).map(L=>L.slice(0,45).map(r=>`${r.n} ${r1(r.w-.15)}×${r1(r.h-.15)} ${r1((r.w-.15)*(r.h-.15))} @${r1(r.x)},${r1(r.y)}`));
  const D=[];try{D.push(...planCheck(u));const l=light8(u).no;if(l.length) D.push("sans fenêtre : "+l.join(", "))}catch(e){}
  if(maison(p)) try{const a=manque20(p,m);if(a.ch<a.n) D.push(`${a.ch} chambres sur ${a.n}`);a.abs.forEach(x=>D.push("pas la place pour "+x));if(a.grave) D.push("pièces trop petites ou mal placées");D.push(...[...reprises21(p,m,m.garageRetire).k].map(x=>"à retoucher : "+x))}catch(e){}
  if(+p.garage&&m.garageRetire) D.push("le garage ne tient pas");if(p.piscine&&!m.pool) D.push("la piscine ne tient pas");
  o.defauts=[...new Set(D)].slice(0,12);o.places=(m.plc||[]).map(x=>lab23p(x[0])+(x[1]?" : suivi":" : pas suivi"));o.remarques=(m.notes||[]).map(x=>x.t).slice(0,10);return o}
// plus c'est haut, plus le plan manque à ce que le client a demandé
const manque=(p,m)=>(maison(p)?manque20(p,m).s:planCheck(m.site?m.unit:m).length*45)+(+p.garage&&m.garageRetire?10:0)+(p.piscine&&!m.pool?10:0);

// ce qu'une piste enlève à la demande du client : dit franchement, et refusé quand la demande tient telle quelle
const PERTE=[["garage","le garage"],["piscine","la piscine"],["bureau","le bureau"],["suites","une salle de bain dans chaque chambre"],["buanderie","la buanderie"],["service","la chambre du personnel"],["cellier","le cellier"],["amis","la chambre d'amis"]];
const pertes=(a,p)=>PERTE.filter(z=>+a[z[0]]>+(p[z[0]]||0)).map(z=>z[1]).concat(maison(a)&&+p.n<+a.n?[`${a.n-p.n} chambre${a.n-p.n>1?"s":""}`]:[]);
// dessine la demande et les pistes de l'agent ; ajoute la solution habituelle du site si rien ne convient
async function essais(R,PL,pistes,vu,budget){const C=[],t0=performance.now(),vus=new Set();
  const un=(titre,S,P,X)=>{const p=projet(S,P);if(!p) return null;if(X) Object.assign(p,X);const k=sig(p);if(vus.has(k)) return null;vus.add(k);const m=compute(p),c={id:"plan-"+(C.length+1),titre,p,m,s:manque(p,m),perte:C.length?pertes(C[0].p,p):[]};C.push(c);return c};
  vu(T("Je dessine votre demande…","Drawing your request…"));await pause();const a=un(T("Votre demande","Your request"),R,PL);if(!a) return C;
  for(const z of pistes){if(C.some(c=>!c.s)&&performance.now()-t0>PATIENCE) break;vu(T("J'essaie : ","Trying: ")+z.titre);await pause();try{un(z.titre,Object.assign({},R,z.reglages),(z.places||[]).length?B.fusion23(PL,z.places):PL)}catch(e){console.error(e)}}
  if(!C.some(c=>!c.s)&&maison(a.p)) for(const z of pistes20(a.p)){if(performance.now()-t0>PATIENCE*2) break;vu(T("Je cherche ce qui tient sur le terrain…","Looking for what fits on the plot…"));await pause();try{const c=un(B.trL(z.t),R,PL,z.o);if(c&&!c.s) break}catch(e){console.error(e)}}
  const serre=a.s>0||budget>0&&a.m.total>budget,E=C.filter(c=>serre||!c.perte.length),b=Math.min(...E.map(c=>c.s));C.forEach(c=>c.bon=E.includes(c)&&c.s===b);return C.slice().sort((x,y)=>(y.bon-x.bon)).slice(0,4)}
const sig=p=>JSON.stringify(Object.keys(p).sort().map(k=>[k,p[k]]));

/* ---------- création ---------- */
// un terrain déjà saisi dans le formulaire compte aussi, mais jamais celui d'un ancien projet
function deja(){const o={},q=B.readForm(),v=s=>{const e=$(s);return e?e.value:""};if(window.__am.cur&&window.__am.cur.filled) return o;if(+v("#area")>0) o.area=q.area;if(CITIES[v("#city")]&&!horsZone({city:v("#city")})) o.city=v("#city");if(+v("#fw")) o.fw=q.fw;return o}
const REG_T=/^(pp|r1|r2|rn|com|bur)$/;
async function creer(){const t=$("#ar-t"),texteC=t.value.trim();if(BUSY) return;if(texteC.length<8){t.focus();return dit(`<p>${xe(T("Décrivez votre projet en une ou deux phrases.","Describe your project in a sentence or two."))}</p>`)}
  if(!B.auth().ok){dit(`<p>${xe(T("L'architecte a besoin d'un compte gratuit pour garder votre projet.","The architect needs a free account to keep your project."))} <a href="#connexion">${xe(T("Créer mon compte ou me connecter","Create my account or sign in"))}</a></p>`);return}
  if(B.needVerif()) return;if(B.quotaLeft()<=0) return B.limitReached();
  BUSY=true;occupe(true);const vu=x=>dit(`<p class="ar-w"><span class="spin"></span>${xe(x)}</p>`);
  try{vu(T("Je lis votre demande…","Reading your request…"));const base0=Object.assign({},deja(),ACQ);
    const r=await appel({etape:"comprendre",mode:"creation",texte:texteC,projet:Object.assign({},base0,PLA.length?{places:PLA.map(lab23p)}:{}),echanges:ECH});
    const R=Object.assign({},base0,r.reglages||{}),PL=B.fusion23(PLA.filter(x=>!(r.oublier||[]).includes(x.split("|")[0])),r.places||[]);
    if(r.statut==="hors_sujet"){dit(`<p>${xe(r.comprehension||T("Décrivez la maison que vous voulez construire.","Describe the house you want to build."))}</p>`);return}
    const Q=(r.questions||[]).slice();if(!(+R.area>0)&&!Q.length) Q.push(T("Quelle est la surface de votre terrain ?","How large is your plot?"));if(!CITIES[R.city]&&!Q.length) Q.push(T("Dans quelle ville est votre terrain ?","In which city is your plot?"));
    ECH.push({client:texteC,architecte:[r.comprehension,...Q].filter(Boolean).join(" ")});ACQ=R;PLA=PL;
    if(!(+R.area>0)||!CITIES[R.city]||r.statut==="question"){t.value="";dit(`<p>${xe(r.comprehension)}</p><p><b>${Q.map(xe).join("<br>")}</b></p>`);t.placeholder=T("Votre réponse","Your answer");t.focus();return}
    const p0=projet(R,PL);if(B.proGate(p0)) return;
    const C=await essais(R,PL,r.pistes||[],vu,r.budget);if(!C.length) throw new Error("aucun plan");
    vu(C.length>1?T(`Je compare ${C.length} plans…`,`Comparing ${C.length} plans…`):T("Je relis le plan…","Reviewing the plan…"));
    const tous=ECH.map(x=>x.client).join("\n").slice(-MAX);let c=null;
    // si la comparaison échoue, les mesures du site suffisent pour choisir
    try{c=await appel({etape:"choisir",texte:tous,compris:r.comprehension,budget:r.budget,candidats:C.map(z=>Object.assign({id:z.id,titre:z.titre,admissible:z.bon,enleve:z.perte},mesure(z.p,z.m)))})}catch(e){console.error(e)}
    const z=C.find(x=>c&&x.id===c.choix&&x.bon)||C.find(x=>x.bon);
    if(!B.useQuota()) return B.limitReached();
    NOTE={r,c:c&&c.choix===z.id?c:null,C,id:z.id,cur:null};ouvrir(z);raz();B.toast(T("Plan généré","Plan created"));B.limites()}
  catch(e){console.error(e);dit(`<p>${xe(panne(e))}</p>`)}
  finally{BUSY=false;occupe(false);montre()}}
function ouvrir(z){B.montrer(Object.assign({},z.p));NOTE.cur=window.__am.cur;NOTE.id=z.id;note()}
function raz(){ECH=[];ACQ={};PLA=[];const t=$("#ar-t");if(t){t.value="";montre()}dit("")}
function dit(h){const o=$("#ar-o");if(o){o.innerHTML=h;o.hidden=!h}}
function occupe(v){const b=$("#ar-go");if(b) b.disabled=v;const t=$("#ar-t");if(t) t.readOnly=v}

/* ---------- le mot de l'architecte, au-dessus du plan ---------- */
function note(){const e=$("#ar-note");if(!e) return;const N=NOTE,am=window.__am;if(!N||!am||N.cur!==am.cur){e.hidden=true;e.innerHTML="";return}
  const c=N.c&&N.c.choix===N.id?N.c:null,z=N.C.find(x=>x.id===N.id),autres=N.C.filter(x=>x.bon&&x.id!==N.id),li=(t,L,k)=>L.length?`<div><b>${xe(t)}</b><ul class="${k}">${L.map(x=>`<li>${xe(x)}</li>`).join("")}</ul></div>`:"";
  const dep=N.r.budget>0&&z.m.total>N.r.budget?[T(`Ce plan coûte environ ${B.money(z.m.total,z.p)}, plus que votre budget de ${B.money(N.r.budget,z.p)}.`,`This plan costs about ${B.money(z.m.total,z.p)}, more than your budget of ${B.money(N.r.budget,z.p)}.`)]:[];
  const ko=(z.m.plc||[]).filter(x=>!x[1]).map(x=>B.trL(lab23p(x[0]))+" : "+B.trL(B.raison23(z.m,x[0])));
  e.innerHTML=`<h3>${xe(T("Le mot de l'architecte","The architect's view"))}</h3><p>${xe(N.r.comprehension)}</p>${c?`<p>${xe(c.pourquoi)}</p>`:""}<div class="ar-g">${li(T("À savoir","Good to know"),dep.concat(z.perte.length?[T("Pour que le plan tienne, j'ai enlevé : ","To make the plan work, I removed: ")+z.perte.map(x=>B.trL(x)).join(", ")+"."]:[],ko,c?c.a_savoir:[]),"n")}${li(T("Pas possible ici","Not possible here"),(N.r.non_suivi||[]).map(x=>x.demande+" : "+x.conseil),"n")}</div>`;
  const plus=`<div class="ar-g">${c?li(T("Points forts","Strengths"),c.points_forts,"y"):""}${li(T("J'ai supposé","I assumed"),N.r.hypotheses||[],"h")}</div>`
    +(autres.length?`<p class="ar-a"><span>${xe(T("Autres plans essayés :","Other plans tried:"))}</span>${autres.map(x=>`<button type="button" class="ghost" data-ar="${x.id}">${xe(x.titre)} · ${xe(B.money(Math.round(x.m.total/1e5)*1e5,x.p))}</button>`).join("")}</p>`:"")
    +(c&&c.idee?`<p class="ar-a"><span>${xe(T("Ensuite, vous pouvez demander :","Next, you could ask:"))}</span><button type="button" class="ghost" data-id="${xe(c.idee)}">${xe(c.idee)}</button></p>`:"");
  // téléphone : le plan reste proche, le détail s'ouvre d'un geste
  if(/<(li|button)/.test(plus)) e.innerHTML+=`<details${innerWidth>=760?" open":""}><summary>${xe(T("Détail et autres plans","Details and other plans"))}</summary><div class="ar-d">${plus}</div></details>`;
  e.hidden=false}

/* ---------- corrections sous le plan ---------- */
// nom de chaque changement, avec les mots déjà employés par les corrections du site
function nom(k,v){const pl=(n,a)=>n+" "+a+(n>1?"s":""),O={piscine:"piscine",bureau:"bureau",openK:["cuisine ouverte","cuisine fermée"],suites:["salle de bain dans chaque chambre","une salle de bain commune"],service:"chambre pour le personnel",cellier:"cellier",buanderie:"buanderie",solaire:"panneaux solaires",citerne:"réservoir d'eau",arc:["terrasse à arcades","sans arcades"],pli:["maison pliée autour d'un grand jardin","maison au milieu du terrain"],acc:["maison facile d'accès","sans accès facile"],amis:"chambre d'amis",parRdc:["chambre des parents au rez-de-chaussée","chambre des parents à l'étage"],salonEt:"salon à l'étage",balcon:["balcon à l'étage","sans balcon"],bureauEt:"bureau à l'étage",lift:"ascenseur",roofTerrace:"toit-terrasse",genset:"groupe électrogène"}[k];
  if(O) return typeof v!=="boolean"?"":Array.isArray(O)?O[v?0:1]:(v?"":"sans ")+O;
  if(k==="n") return pl(v,"chambre");if(k==="garage") return v?"garage "+pl(v,"voiture"):"sans garage";if(k==="area") return "terrain de "+v+" m²";if(k==="type") return {pp:"maison sans étage",r1:"maison à 1 étage",r2:"maison à 2 étages",rn:"immeuble",com:"boutiques",bur:"bureaux"}[v];
  if(k==="std") return "finition "+{eco:"économique",std:"standard",haut:"haut de gamme",luxe:"luxe"}[v];if(k==="nf"||k==="et") return v?pl(v,"étage"):"sans étage";if(k==="apts") return v+" appartements par étage";if(k==="seed") return "nouvelle disposition";if(k==="murs") return {geo:"murs en géobéton",agglo:"murs en parpaings",auto:"murs selon la région"}[v];if(k==="toit") return {tole:"toit en tôle",quatre:"toit à quatre pentes",dalle:"toit en dalle",auto:"toit selon la région"}[v];
  if(k==="style") return v==="bio"?"cour intérieure (patio)":"style "+({auto:"de la région",mini:"épuré",dakar:"Dakar moderne",afro:"africain moderne",urbain:"moderne urbain",tropical:"tropical moderne",mediterraneen:"méditerranéen"}[v]||v);if(k==="city") return CITIES[v].nom;
  if(k==="nb") return String(v)+" unités";if(k==="fw") return "terrain de "+v+" m de large";if(k==="ra"||k==="rl") return v+" m "+(k==="ra"?"de la rue":"des voisins");if(k==="or") return "côté de la rue changé";return "réglage modifié"}
// réponse de l'agent -> même forme que fixParse, pour que les contrôles existants s'appliquent tels quels
function traduire(r,cur){const set={},ok=[],ko=(r.non_suivi||[]).map(x=>x.demande+" : "+x.conseil);
  Object.entries(r.reglages||{}).forEach(([k,v])=>{if(JSON.stringify(cur[k])===JSON.stringify(v)||v===false&&!cur[k]) return;if(k==="city"&&!CITIES[v]) return;set[k]=v;const n=nom(k,v);if(n&&!ok.includes(n)) ok.push(n)});
  if(set.city) set.zone=CITIES[set.city].zone;if("or" in set) set.orA=undefined;if("ra" in set) set.raU=1;if("rl" in set) set.rlU=1;if(set.suites===false) set.commune=true;
  const PL=(r.places||[]).filter(x=>admis23(Object.assign({},cur,set),x)),av=cur.plc||[],plc=B.fusion23(av.filter(x=>!(r.oublier||[]).includes(x.split("|")[0])),PL);
  if(JSON.stringify(plc)!==JSON.stringify(av)){set.plc=plc;if(!(+cur.pv>=23)) set.pv=25;ok.push(...PL.map(lab23p))}
  if(set.or&&av.some(x=>x.split("|")[3])) set.plc=prec23((set.plc||av).map(lab23p).join(", "),Object.assign({},cur,set));
  const Z={cuisine:"cuisine",salle_a_manger:"salle à manger",sejour:"séjour",chambre_parents:"chambre des parents",chambres:"chambre",bureau:"bureau",wc:"toilettes",salle_de_bain:"salle de bain",terrasse:"terrasse"};
  const size=(r.tailles||[]).map(x=>{const f=B.FIX.R.find(y=>y[0]===Z[x.piece]);return f&&{nom:f[0],re:f[2],up:x.plus}}).filter(Boolean);
  return {set,size:/^(pp|r1|r2)$/.test(cur.type)?size:[],PL,ok,ko}}
// une phrase courte que le site comprend déjà entièrement ne dérange pas l'agent
function simple(text,R){return !R.ko.length&&(R.ok.length||R.size.length)&&text.trim().split(/\s+/).length<=7}
// rend la lecture de l'agent, ou null si c'est au site de répondre comme avant
async function corriger(text,cur,model,R){if(!ON||BUSY||!navigator.onLine||!B.auth().ok||B.quotaLeft()<=0||cur.dr||cur.cp||!REG_T.test(cur.type)||simple(text,R)) return null;
  BUSY=true;try{const P={};["area","fw","city","or","ra","rl","type","n","std","style","toit","murs","garage","piscine","bureau","openK","suites","service","cellier","buanderie","solaire","citerne","arc","pli","acc","amis","parRdc","chRdc","salonEt","balcon","bureauEt","usage","nf","apts","aptType","rdc","nb","et","etUse","seed"].forEach(k=>{if(cur[k]!==undefined&&cur[k]!=="") P[k]=cur[k]});P.places=(cur.plc||[]).map(lab23p);
    const r=await appel({etape:"comprendre",mode:"correction",texte:text,projet:P,plan:mesure(cur,model),echanges:[]});
    if(r.statut!=="pret") return {msg:[r.comprehension,...(r.questions||[])].filter(Boolean).join(" ")};
    return Object.assign(traduire(r,cur),{dit:r.comprehension})}
  catch(e){console.error(e);return e&&e.code==="quota"?Object.assign({},R,{quota:panne(e)}):null}finally{BUSY=false}}

/* ---------- plan importé : les pièces sans nom ---------- */
// le site a trouvé les murs ; il numérote les pièces sur l'image, l'IA dit le nom des pièces marquées « ? ». Rien ne part sans que le client touche le bouton.
let PL=null;
const aNommer=()=>PL?PL.l().filter(r=>r.q&&r.k!=="esc"):[];
function plan(o){PL=o;let b=$("#dr-ia");const box=$("#dr-lubox");if(!box) return;
  if(!b){b=document.createElement("div");b.id="dr-ia";b.style.cssText="display:grid;gap:8px;margin:10px 0";b.innerHTML='<button type="button" class="ghost" id="dr-iago"></button><p class="note" id="dr-iap"></p><p id="dr-iam" role="status" aria-live="polite" hidden></p>';box.querySelector(".actions").before(b);$("#dr-iago").onclick=nommer}
  const D=o.lu(),n=aNommer().length,f=!!(D&&D.ia);b.hidden=!ON||!D||(!n&&!f);if(b.hidden) return;const s=$("#dr-iam");
  $("#dr-iago").hidden=$("#dr-iap").hidden=f;$("#dr-iago").textContent=T("Demander à l'IA le nom des pièces « ? »","Ask the AI to name the “?” rooms");
  $("#dr-iap").textContent=T("L'image de votre plan est alors envoyée à une IA chez Cloudflare, qui ne la garde pas. Cachez d'abord les noms et les numéros de téléphone.","The picture of your plan is then sent to an AI hosted by Cloudflare, which does not keep it. Hide names and phone numbers first.");
  s.hidden=!f;if(f) s.textContent=D.ia}
async function nommer(){const b=$("#dr-iago"),s=$("#dr-iam"),im=PL&&PL.im(),D=PL&&PL.lu(),L=PL?PL.l():[];if(!im||!D||BUSY||b.disabled) return;
  const dit=t=>{s.hidden=false;s.textContent=t};
  if(!B.auth()||!B.auth().user) return dit(T("Connectez-vous d'abord : la lecture par l'IA est gratuite avec un compte.","Please sign in first: AI reading is free with an account."));
  b.disabled=true;dit(T("L'IA regarde votre plan…","The AI is looking at your plan…"));
  try{const e=new Image();e.src=im.src;await e.decode();let z=Math.min(1,1400/Math.max(im.w,im.h)),url="";const N=L.filter(r=>r.k!=="esc").slice(0,40);
    const c=document.createElement("canvas"),g=c.getContext("2d");
    for(let t=0;t<4;t++){c.width=Math.round(im.w*z);c.height=Math.round(im.h*z);g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(e,0,0,c.width,c.height);const R=Math.max(9,c.width/42);
      N.forEach((r,i)=>{const x=(r.x-.5-(im.dx||0))/im.s*z+R*1.5,y=(r.y-.5-(im.dy||0))/im.s*z+R*1.5;g.fillStyle="#d00000";g.beginPath();g.arc(x,y,R,0,7);g.fill();g.fillStyle="#fff";g.font="bold "+R*1.3+"px Arial";g.textAlign="center";g.textBaseline="middle";g.fillText(i+1,x,y)});
      url=c.toDataURL("image/jpeg",.85);if(url.length<690000) break;z*=.75}
    const a=await appel({etape:"noms",image:url,nombre:N.length});if(PL.lu()!==D||PL.l()!==L) return;
    let n=0;PL.push();a.pieces.forEach(x=>{const r=N[x.no-1];if(!r||!r.q||x.k==="esc"||!DRK[x.k]||(x.k==="gar"&&PL.li())) return;n++;r.k=x.k});
    const m=a.manque.filter(k=>k!=="esc"&&DRK[k]&&!L.some(r=>r.k===k)).map(k=>B.trL(DRK[k][0]).toLowerCase());
    D.ia=(n?T(n>1?"L'IA a proposé un nom pour "+n+" pièces marquées « ? ».":"L'IA a proposé un nom pour la pièce marquée « ? ».","The AI suggested a name for "+n+(n>1?" rooms":" room")+" marked “?”.")+" "+T("Vérifiez-les : elle peut se tromper.","Please check: it can be wrong."):T("L'IA n'a pas reconnu ces pièces. Choisissez leur nom vous-même.","The AI did not recognise these rooms. Please name them yourself."))+(m.length?" "+T("Elle lit aussi sur votre plan : ","It also reads on your plan: ")+m.join(", ")+T(". Ajoutez ce qui manque."," . Please add what is missing.").replace(" .","."):"");
    PL.ui()}
  catch(x){console.error(x);dit(x&&x.code==="quota"&&!EN()?x.dit:T("L'IA ne répond pas pour le moment. Touchez chaque pièce « ? » pour choisir son nom.","The AI is not answering right now. Tap each “?” room to choose its name."))}
  finally{b.disabled=false}}

/* ---------- croquis du terrain : les formes sans nom, et ce que le site n'a pas vu ---------- */
// le site a trouvé les formes ; l'IA lit l'écriture à la main. Rien ne part sans que le client touche le bouton, et il vérifie tout avant de placer.
function masse(o){if(!ON) return;const Q=o.Q,d=document.createElement("div");d.id="mas-ia";d.style.cssText="display:grid;gap:8px;margin:10px 0";
  if(Q.ia) d.innerHTML='<p id="mas-iam" role="status"></p>';else d.innerHTML='<button type="button" class="ghost" id="mas-iago"></button><p class="note" id="mas-iap"></p><p id="mas-iam" role="status" aria-live="polite" hidden></p>';
  o.box.querySelector(".masfo").before(d);const s=$("#mas-iam");if(Q.ia){s.textContent=Q.ia;return}
  $("#mas-iago").textContent=T("Demander à l'IA de lire mon croquis","Ask the AI to read my sketch");
  $("#mas-iap").textContent=T("La photo de votre croquis est alors envoyée à une IA chez Cloudflare, qui ne la garde pas. Cachez d'abord les noms et les numéros de téléphone.","The photo of your sketch is then sent to an AI hosted by Cloudflare, which does not keep it. Hide names and phone numbers first.");
  $("#mas-iago").onclick=()=>lireMasse(o)}
async function lireMasse(o){const b=$("#mas-iago"),s=$("#mas-iam"),Q=o.Q,c0=o.c;if(!b||b.disabled) return;const dit=t=>{s.hidden=false;s.textContent=t};
  if(!B.auth()||!B.auth().user) return dit(T("Connectez-vous d'abord : la lecture par l'IA est gratuite avec un compte.","Please sign in first: AI reading is free with an account."));
  b.disabled=true;dit(T("L'IA regarde votre croquis…","The AI is looking at your sketch…"));
  try{// le terrain et ce qui est écrit juste autour, pas le reste de la photo
    const [X0,Y0,X1,Y1]=Q.te,tw=X1-X0,th=Y1-Y0,ax=Math.max(0,X0-tw*.16),ay=Math.max(0,Y0-th*.16),aw=Math.min(c0.width,X1+tw*.16)-ax,ah=Math.min(c0.height,Y1+th*.16)-ay;
    const F=Q.L.map((e,i)=>[e,i+1]).filter(([e])=>!e.mot).slice(0,40),c=document.createElement("canvas"),g=c.getContext("2d");let z=Math.min(1.5,1200/Math.max(aw,ah)),url="";
    for(let t=0;t<4;t++){c.width=Math.round(aw*z);c.height=Math.round(ah*z);g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(c0,ax,ay,aw,ah,0,0,c.width,c.height);const R=Math.max(10,c.width/70);
      F.forEach(([e,n])=>{const x=(X0+e.x0*tw-ax)*z+R,y=(Y0+e.y0*th-ay)*z+R;g.fillStyle="#d00000";g.beginPath();g.arc(x,y,R,0,7);g.fill();g.fillStyle="#fff";g.font="bold "+R*1.3+"px Arial";g.textAlign="center";g.textBaseline="middle";g.fillText(n,x,y)});
      url=c.toDataURL("image/jpeg",.85);if(url.length<690000) break;z*=.75}
    const a=await appel({etape:"masse",image:url,nombre:Math.max(1,...F.map(f=>f[1]))});if(!o.vif()||!b.isConnected) return;
    // ce que le client a déjà choisi reste
    o.box.querySelectorAll("[data-f]").forEach(x=>{const e=Q.L[+x.dataset.f],v=x.value||null;if(v!==(e.k||null)){e.k=v;e.cl=1}});const ru=$("#masrue"),garde=ru&&ru.value!==Q.rue;if(garde) Q.rue=ru.value;
    let n=0;const inc=[];a.formes.forEach(x=>{const e=Q.L[x.no-1];if(!e||e.mot||e.cl||(e.t&&o.cle(e.t))) return;const k=o.cle(x.nom);if(!k||k==="rue"){if(!e.k) inc.push(x.nom);return}if(e.k!==k||!e.t) n++;e.k=k;e.t=x.nom});
    const L=[];a.autres.forEach(x=>{const k=o.cle(x.nom);if(!k||k==="rue"||L.length>11) return;const q=v=>Math.max(0,Math.min(1,v)),e={k,t:x.nom,mot:0,ia:1,x0:q((ax+x.x0*aw-X0)/tw),y0:q((ay+x.y0*ah-Y0)/th),x1:q((ax+x.x1*aw-X0)/tw),y1:q((ay+x.y1*ah-Y0)/th)};
      if(e.x1-e.x0<.02||e.y1-e.y0<.02) return;const mx=(e.x0+e.x1)/2,my=(e.y0+e.y1)/2;if(k==="mai"&&Q.L.some(z=>z.k==="mai")) return;
      if(Q.L.some(z=>{const w=(z.x0+z.x1)/2,h=(z.y0+z.y1)/2;return (!z.mot&&mx>z.x0&&mx<z.x1&&my>z.y0&&my<z.y1)||(z.k===k&&((w>e.x0&&w<e.x1&&h>e.y0&&h<e.y1)||(mx>z.x0&&mx<z.x1&&my>z.y0&&my<z.y1)))})) return;L.push(e)});
    Q.L.push(...L);// vu le 2 janvier 2027 : l'IA voit bien le portail, mais invente parfois une rue ; le portail passe donc avant
    const cote=a.portail||a.rue;if(!garde&&!Q.lue&&cote) Q.rue=cote;
    const P=[];if(n) P.push(T(n>1?"L'IA a lu le nom de "+n+" formes.":"L'IA a lu le nom d'une forme.","The AI read the name of "+n+(n>1?" shapes.":" shape.")));if(L.length) P.push(T("Elle a ajouté, à une place approximative : ","It added, roughly placed: ")+L.map(e=>e.t).join(", ")+".");if(inc.length) P.push(T("Elle lit aussi, sans équivalent ici : ","It also reads, with no match here: ")+inc.slice(0,5).join(", ")+".");
    if(!garde&&!Q.lue&&cote) P.push(!a.portail?T("Le côté de la rue est proposé par l'IA.","The street side is suggested by the AI."):T("Le côté de la rue est déduit du portail dessiné.","The street side is guessed from the gate you drew."));
    Q.ia=(P.length?P.join(" ")+" "+T("Vérifiez tout : elle peut se tromper.","Please check everything: it can be wrong."):T("L'IA n'a rien lu de plus. Choisissez vous-même ce que représente chaque forme.","The AI could not read anything more. Please choose what each shape is."));o.refaire()}
  catch(x){console.error(x);dit(x&&x.code==="quota"&&!EN()?x.dit:T("L'IA ne répond pas pour le moment. Choisissez vous-même ce que représente chaque forme.","The AI is not answering right now. Please choose what each shape is."))}
  finally{b.disabled=false}}

/* ---------- affichage ---------- */
function montre(){const b=$("#ar");if(!b) return;b.hidden=!ON;if(!ON||BUSY) return;
  $("#ar-h").textContent=T("Décrivez votre projet à l'architecte","Describe your project to the architect");$("#ar-s").textContent=T("Écrivez comme vous parlez : votre terrain, votre famille, votre budget, vos envies. Il essaie plusieurs plans et vous explique son choix.","Write the way you speak: your plot, your family, your budget, your wishes. It tries several plans and explains its choice.");
  $("#ar-t").placeholder=ECH.length?T("Votre réponse","Your answer"):T("Exemple : j'ai 300 m² à Bingerville, nous sommes cinq, ma mère vit avec nous et marche mal. Budget 35 millions.","Example: I have 300 m² in Bingerville, there are five of us, my mother lives with us and has trouble walking. Budget 35 million.");
  $("#ar-go").textContent=T("Étudier mon projet","Study my project");$("#ar-p").textContent=T("Assistant automatique : votre texte est lu par une IA chez Cloudflare. N'y mettez ni nom ni numéro de téléphone.","Automatic assistant: your text is read by an AI hosted by Cloudflare. Do not include names or phone numbers.")}
function init(b){B=b;const v=$("#ctabs");if(!v) return;
  const s=document.createElement("style");s.textContent=`.ar{display:grid;gap:12px;margin:0 0 18px;padding:20px}.ar[hidden],.ar [hidden]{display:none}.ar h3{margin:0;font-size:21px}.ar p{margin:0;line-height:1.5}.ar summary{cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center;gap:8px}.ar summary::after{content:"+";color:var(--muted)}.ar details[open] summary::after{content:"−"}.ar-d{display:grid;gap:12px}#ar{max-width:560px;margin-inline:auto}.ar textarea{width:100%;min-height:104px;padding:12px 14px;border-radius:14px;border:1px solid var(--hair);background:var(--card);color:var(--ink);font:inherit;font-size:16px;resize:vertical}.ar textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.ar button{min-height:48px}.ar .ar-p{font-size:12.5px;color:var(--muted)}#ar-o{display:grid;gap:8px;padding:14px;border-radius:14px;background:var(--card)}.ar-w{display:flex;gap:10px;align-items:center}
#ar-note h3{margin:0}.ar-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px 22px}.ar-g:empty{display:none}#ar-note ul{list-style:none;margin:4px 0 0;padding:0;font-size:14.5px;line-height:1.45}#ar-note li{padding:2px 0 2px 18px;position:relative}#ar-note li::before{position:absolute;left:0;content:"·";font-weight:700}#ar-note .y li::before{content:"✓";color:var(--leaf)}#ar-note .n li::before{content:"!";color:var(--warn)}.ar-a{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14.5px}.ar-a button{min-height:42px;padding:6px 14px;font-size:14px}`;document.head.appendChild(s);
  const d=document.createElement("div");d.className="soft ar";d.id="ar";d.hidden=true;d.innerHTML=`<h3 id="ar-h"></h3><p id="ar-s"></p><textarea id="ar-t" rows="4" maxlength="${MAX}" aria-labelledby="ar-h" aria-describedby="ar-s ar-p"></textarea><div id="ar-o" role="status" aria-live="polite" hidden></div><button type="button" id="ar-go"></button><p class="ar-p" id="ar-p"></p>`;v.before(d);
  const n=document.createElement("div");n.className="soft ar";n.id="ar-note";n.hidden=true;$("#rtabs").before(n);
  $("#ar-go").onclick=creer;
  n.addEventListener("click",e=>{const a=e.target.closest("[data-ar]"),i=e.target.closest("[data-id]");if(a&&NOTE){const z=NOTE.C.find(x=>x.id===a.dataset.ar);if(z) ouvrir(z)}else if(i){const t=$("#fixt");t.value=i.dataset.id;t.scrollIntoView({block:"center",behavior:"smooth"});t.focus({preventScroll:true})}});
  document.addEventListener("am-lang",()=>{montre();note()});addEventListener("online",etat);etat()}
return {init,note,corriger,plan,masse,get on(){return ON},_t:{projet,mesure,essais,traduire,simple}}})();
