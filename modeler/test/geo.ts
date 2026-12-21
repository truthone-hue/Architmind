import { Model } from "../src/geometry/model";
const m = new Model(); const ok = (c: boolean, t: string) => { console.log((c ? "OK   " : "ÉCHEC") + " " + t); if (!c) process.exitCode = 1; };
const rect = (x0: number, y0: number, x1: number, y1: number, z = 0) => { m.drawSegment([x0,y0,z],[x1,y0,z]); m.drawSegment([x1,y0,z],[x1,y1,z]); m.drawSegment([x1,y1,z],[x0,y1,z]); m.drawSegment([x0,y1,z],[x0,y0,z]); };
rect(0,0,10,6); ok(m.faces.size===1, "rectangle → 1 face ("+m.faces.size+")");
const f0=[...m.faces.values()][0]; ok(m.normal(f0)[2]>0.99, "face au sol tournée vers le haut"); ok(Math.abs(m.area(f0)-60)<1e-6,"aire 60 m² ("+m.area(f0)+")");
m.pushPull(f0.id, 3); ok(m.faces.size===6, "pousser/tirer 3 m → boîte de 6 faces ("+m.faces.size+")"); ok(m.edges.size===12,"12 arêtes ("+m.edges.size+")");
const top=[...m.faces.values()].find(f=>m.normal(f)[2]>0.99 && m.p(f.loop[0])[2]>2.9)!; ok(!!top,"face du dessus à 3 m");
const bot=[...m.faces.values()].find(f=>m.normal(f)[2]<-0.99); ok(!!bot,"face du dessous tournée vers le bas");
m.pushPull(top.id, 1); ok(m.faces.size===6 && Math.max(...[...m.verts.values()].map(p=>p[2]))===4, "tirer le dessus de 1 m → boîte de 4 m, toujours 6 faces ("+m.faces.size+")");
m.pushPull(top.id, -1.5); ok(Math.max(...[...m.verts.values()].map(p=>p[2]))===2.5, "pousser le dessus de 1,5 m → 2,5 m");
ok(!m.pushPull(top.id, -3), "impossible de pousser plus que la hauteur");
m.drawSegment([5,0,2.5],[5,6,2.5]); ok(m.faces.size===7, "ligne sur le dessus → la face est coupée en 2 ("+m.faces.size+")");
const half=[...m.faces.values()].find(f=>m.normal(f)[2]>0.99 && m.p(f.loop[0])[2]===2.5 && f.loop.every(v=>m.p(v)[0]>=5-1e-9))!;
m.pushPull(half.id, 1.5); const zmax=Math.max(...[...m.verts.values()].map(p=>p[2]));
ok(zmax===4, "tirer une moitié → partie haute à 4 m");
const front=[...m.faces.values()].filter(f=>m.normal(f)[1]<-0.99); ok(front.length===1, "la façade avant reste d'un seul tenant (fusion) : "+front.length+" face(s)");
const wall=front[0]; const n0=m.faces.size;
rect(1,0,3,0,0); // rien (segment dégénéré)
m.drawSegment([1,0,1],[3,0,1]); m.drawSegment([3,0,1],[3,0,2]); m.drawSegment([3,0,2],[1,0,2]); m.drawSegment([1,0,2],[1,0,1]);
const win=[...m.faces.values()].find(f=>Math.abs(m.area(f)-2)<1e-6 && m.normal(f)[1]<-0.99);
ok(!!win && wall.holes.length===1, "fenêtre dessinée sur le mur → face + trou dans le mur ("+(m.faces.size-n0)+" face ajoutée, trous "+wall.holes.length+")");
ok(Math.abs(m.area(wall)-(10*2.5+5*1.5-2))<1e-6, "aire du mur sans la fenêtre ("+m.area(wall).toFixed(2)+")");
m.pushPull(win!.id, -0.3); ok(m.faces.size===n0+5, "pousser la fenêtre de 30 cm → embrasure (4 côtés + fond) ("+(m.faces.size-n0)+")");
const json=JSON.stringify(m.toJSON()); const m2=new Model(); m2.load(JSON.parse(json)); ok(m2.faces.size===m.faces.size&&m2.edges.size===m.edges.size,"sauvegarde JSON puis rechargement identiques");
const e=[...m.edges].find(([,[a,b]])=>m.p(a)[2]===0&&m.p(b)[2]===0)![0]; const before=m.faces.size; m.deleteEdge(e); ok(m.faces.size<before,"gomme sur une arête du sol → faces liées supprimées");
// tracé croisé : deux lignes qui se croisent au milieu d'un carré
const m3=new Model(); (globalThis as any).M=m3;
const r3=(a:number[][])=>a.forEach((p,i)=>m3.drawSegment(p as any,a[(i+1)%a.length] as any));
r3([[0,0,0],[4,0,0],[4,4,0],[0,4,0]]); m3.drawSegment([0,2,0],[4,2,0]); m3.drawSegment([2,0,0],[2,4,0]);
ok(m3.faces.size===4,"deux lignes croisées dans un carré → 4 faces ("+m3.faces.size+")");
let t=performance.now(); const m4=new Model(); for(let i=0;i<30;i++)for(let j=0;j<30;j++){const x=i*3,y=j*3;[[x,y],[x+2,y],[x+2,y+2],[x,y+2]].forEach((p,k,a)=>m4.drawSegment([p[0],p[1],0],[a[(k+1)%4][0],a[(k+1)%4][1],0]));}
const tDraw=performance.now()-t; t=performance.now(); for(const f of [...m4.faces.values()]) m4.pushPull(f.id,1+((f.id%5)));
console.log("900 boîtes ("+m4.faces.size+" faces) : tracé "+Math.round(tDraw)+" ms, pousser/tirer "+Math.round(performance.now()-t)+" ms");
