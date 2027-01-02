// Tests de l'agent architecte avec de fausses réponses (IA, Firebase et Firestore simulés). Aucun appel réel, aucun coût.
// Lancer : node test/architecte.mjs
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { architecte, valeur, QUOTA, F_COMPRENDRE, F_CHOISIR, REGLAGES, rattraper } from "../src/architecte.js";

let ok = 0;
const t = async (nom, f) => { await f(); ok++; console.log("✓", nom); };
const env = { ORIGINES: "https://truthone-hue.github.io", FIREBASE_API_KEY: "x", FIREBASE_PROJECT_ID: "y", ADMINS: "" };

/* ---------- IA simulée ---------- */
let SUITE = [], RECU = [];
const message = (o) => ({ choices: [{ message: { content: typeof o === "string" ? o : JSON.stringify(o) } }], usage: { prompt_tokens: 10, completion_tokens: 5 } });
globalThis.fetch = async (url) => { throw new Error("appel inattendu : " + url); };
env.AI = { run: async (modele, corps) => { RECU.push({ modele, corps }); const r = SUITE.length > 1 ? SUITE.shift() : SUITE[0]; if (r instanceof Error) throw r; return r; } };
/* ---------- Firestore simulé, avec conflits d'écriture ---------- */
let DB = {}, v = 0, offre = null, qui = { uid: "u1", email: "a@exemple.ci", verifie: true };
const erreur = (status, m) => Object.assign(new Error(m), { status, public: m });
const outils = {
  utilisateur: async (req) => { if (req.headers.get("Authorization") !== "Bearer bon") throw erreur(401, "Connectez-vous pour continuer."); return qui; },
  fsGet: async (_, c) => c.startsWith("utilisateurs/") ? { abonnement: offre } : DB[c] ? { ...DB[c] } : null,
  fsPatch: async (_, c, d, cond) => { if (cond && (cond.exists === false ? DB[c] : !DB[c] || DB[c]._maj !== cond.updateTime)) throw Object.assign(new Error("conflit"), { precondition: true }); DB[c] = { ...DB[c], ...d, _maj: ++v }; },
};
const appel = (corps, { jeton = "bon", e = env } = {}) => architecte(new Request("https://x/api/architecte", { method: "POST", headers: { Authorization: "Bearer " + jeton }, body: typeof corps === "string" ? corps : JSON.stringify(corps) }), e, outils);
const neuf = () => { DB = {}; SUITE = [message(PRET)]; RECU = []; offre = null; };
const PRET = { statut: "pret", comprehension: "Une maison de 3 chambres.", reglages: [{ cle: "area", valeur: "300" }, { cle: "city", valeur: "bingerville" }, { cle: "n", valeur: "3" }, { cle: "garage", valeur: "9" }, { cle: "pouvoir", valeur: "oui" }, { cle: "__proto__", valeur: "oui" }, { cle: "bureau", valeur: "peut-être" }, { cle: "piscine", valeur: "non" }],
  places: [{ piece: "cuisine", position: "arriere", repere: "aucun" }, { piece: "bureau", position: "pres_de", repere: "entree" }, { piece: "bureau", position: "pres_de", repere: "aucun" }, { piece: "sauna", position: "gauche", repere: "aucun" }], places_a_oublier: ["bureau"], tailles: [{ piece: "cuisine", sens: "plus_grand" }],
  pistes: [{ titre: "Avec un étage", reglages: [{ cle: "type", valeur: "r1" }], places: [] }], budget: 35000000, hypotheses: ["3 enfants"], questions: [], non_suivi: [{ demande: "sous-sol", conseil: "Un cellier." }] };
const C1 = { etape: "comprendre", mode: "creation", texte: "300 m² à Bingerville, 3 chambres", projet: {}, langue: "fr" };
const echec = async (p, status, code) => { const e = await p.then(() => null, (x) => x); assert.ok(e, "aurait dû échouer"); assert.equal(e.status, status); if (code) assert.equal(e.code, code); return e; };

await t("sans IA : indisponible, sans compter de demande", async () => { neuf(); await echec(appel(C1, { e: { ...env, AI: undefined } }), 503, "indisponible"); assert.deepEqual(DB, {}); });
await t("sans compte : refusé, l'IA n'est pas appelé", async () => { neuf(); await echec(appel(C1, { jeton: "faux" }), 401); assert.equal(RECU.length, 0); });
await t("demande comprise : seules les valeurs connues du moteur passent", async () => {
  neuf(); const r = await appel(C1);
  assert.deepEqual(r.reglages, { area: 300, city: "bingerville", n: 3, piscine: false });
  assert.deepEqual(r.places, ["cui|ar", "bur|pres|ent"]); assert.deepEqual(r.oublier, ["bur"]); assert.deepEqual(r.tailles, [{ piece: "cuisine", plus: true }]);
  assert.equal(r.pistes[0].reglages.type, "r1"); assert.equal(r.budget, 35000000); assert.equal(r.reste, QUOTA.basique - 1);
  const b = RECU[0].corps; assert.match(RECU[0].modele, /^@cf\//); assert.equal(b.response_format.type, "json_schema"); assert.ok(b.response_format.json_schema.schema); assert.ok(b.max_completion_tokens > 1000);
  assert.ok(!JSON.stringify(b).includes("a@exemple.ci"), "l'adresse du client ne part jamais");
});
await t("limite par jour : offre gratuite, puis offre Moyen", async () => {
  neuf(); for (let i = 0; i < QUOTA.basique; i++) await appel(C1); await echec(appel(C1), 429, "quota"); assert.equal(RECU.length, QUOTA.basique);
  offre = { offre: "moyen", expire: new Date(Date.now() + 1e6) }; assert.equal((await appel(C1)).reste, QUOTA.moyen - QUOTA.basique - 1);
  offre = { offre: "max", expire: new Date(Date.now() - 1e6) }; await echec(appel(C1), 429, "quota");
});
await t("administrateur : offre Max, seulement si l'adresse est confirmée", async () => {
  neuf(); const h = Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(qui.email))).toString("hex"), e = { ...env, ADMINS: h };
  assert.equal((await appel(C1, { e })).reste, QUOTA.max - 1); qui = { ...qui, verifie: false }; neuf(); assert.equal((await appel(C1, { e })).reste, QUOTA.basique - 1); qui = { ...qui, verifie: true };
});
await t("limite de tout le site : la demande du client est rendue", async () => { neuf(); const e = { ...env, ARCHITECTE_MAX_JOUR: "1" }; await appel(C1, { e }); await echec(appel(C1, { e }), 503); assert.equal(DB["architecte/u1"].nb, 1); });
await t("demandes envoyées en même temps : toutes comptées", async () => { neuf(); const R = await Promise.allSettled([1, 2, 3, 4].map(() => appel(C1))); assert.ok(R.filter((r) => r.status === "fulfilled").length <= QUOTA.basique); assert.equal(DB["architecte/u1"].nb, R.filter((r) => r.status === "fulfilled").length); });
await t("panne de l'IA : second modèle, puis message simple, demande rendue", async () => {
  neuf(); SUITE = [new Error("3040: Capacity temporarily exceeded"), message(PRET)]; assert.equal((await appel(C1)).statut, "pret"); assert.notEqual(RECU[0].modele, RECU[1].modele);
  neuf(); SUITE = [new Error("secret")]; const e = await echec(appel(C1), 503, "indisponible"); assert.ok(!/secret/.test(e.public)); assert.equal(RECU.length, 2); assert.equal(DB["architecte/u1"].nb, 0);
});
await t("études gratuites finies : dit clairement, pas de second essai, demande rendue", async () => { neuf(); SUITE = [new Error("3036: You have used up your daily free allocation of 10,000 neurons")]; const e = await echec(appel(C1), 429, "epuise"); assert.match(e.public, /demain/); assert.equal(RECU.length, 1); assert.equal(DB["architecte/u1"].nb, 0); });
await t("réponses imparfaites : lues quand c'est possible, sinon redemandées", async () => {
  neuf(); SUITE = [message("Voici : ```json\n" + JSON.stringify(PRET) + "\n```")]; assert.equal((await appel(C1)).reglages.area, 300); assert.equal(RECU.length, 1);
  neuf(); SUITE = [{ response: { ...PRET, reglages: { area: 250, bureau: true, piscine: false, sauna: true } } }]; assert.deepEqual((await appel(C1)).reglages, { area: 250, bureau: true, piscine: false });
  neuf(); SUITE = [message('{"statut":"pret","compre'), message(PRET)]; await appel(C1); assert.equal(RECU.length, 2);
  neuf(); SUITE = [message({ bonjour: 1 })]; await echec(appel(C1), 503); assert.equal(RECU.length, 2);
  neuf(); SUITE = [message({ statut: "pret", comprehension: "ok", reglages: null, places: "x", pistes: [null, 3], tailles: [null], non_suivi: [null] })]; const r = await appel(C1); assert.deepEqual([r.reglages, r.places, r.pistes, r.tailles, r.non_suivi], [{}, [], [], [], []]);
});
const K = { etape: "choisir", texte: "x y", compris: "", candidats: [{ id: "plan-1", admissible: true, cout_fcfa: 1 }, { id: "plan-2", admissible: false }] };
await t("choix : jamais un plan inventé ni un plan écarté par le site", async () => {
  const S = (choix) => { SUITE = [message({ choix, pourquoi: "Parce que.", points_forts: ["a"], a_savoir: [], idee: "Agrandir la cuisine" })]; };
  neuf(); await appel(C1); S("plan-1"); assert.equal((await appel(K)).choix, "plan-1");
  neuf(); await appel(C1); S("plan-2"); let r = await appel(K); assert.equal(r.choix, null); assert.equal(r.pourquoi, "");
  neuf(); await appel(C1); S("plan-9"); assert.equal((await appel(K)).choix, null);
  neuf(); S("plan-1"); await echec(appel(K), 429, "quota");
});
await t("demandes illisibles, vides ou trop longues", async () => { neuf(); await echec(appel("{"), 400); await echec(appel({ ...C1, texte: " " }), 400, "vide"); await echec(appel({ ...C1, etape: "pirate" }), 400); await echec(appel({ ...C1, projet: "x".repeat(61000) }), 413); await echec(appel({ ...K, candidats: [] }), 400); await appel({ ...C1, texte: "a".repeat(5000) }); assert.equal(JSON.parse(RECU[0].corps.messages[1].content).texte.length, 1500); });
await t("valeurs limites", () => { assert.equal(valeur("area", "99"), undefined); assert.equal(valeur("fw", "12,5"), 12.5); assert.equal(valeur("type", "villa"), undefined); assert.equal(valeur("constructor", "oui"), undefined); assert.equal(valeur("n", "3.4"), 3); });
await t("formes de réponse : tout est obligatoire et fermé", () => { const f = (s) => { if (s.type === "object") { assert.equal(s.additionalProperties, false); assert.deepEqual(s.required, Object.keys(s.properties)); Object.values(s.properties).forEach(f); } if (s.items) f(s.items); }; f(F_COMPRENDRE); f(F_CHOISIR); assert.ok(Object.keys(REGLAGES).length > 30); });
await t("adresse /api/architecte : branchée, avec le code d'erreur", async () => { const r = await worker.fetch(new Request("https://x/api/architecte", { method: "POST", headers: { Origin: "https://truthone-hue.github.io" }, body: JSON.stringify(C1) }), { ...env, AI: undefined }, {}); assert.equal(r.status, 503); assert.equal((await r.json()).code, "indisponible"); assert.equal(r.headers.get("Access-Control-Allow-Origin"), "https://truthone-hue.github.io"); });
await t("mots clairs oubliés par l'IA : rattrapés, jamais contre le client", () => {
  const L = { type: "rn", aptType: "f2" };
  assert.deepEqual(rattraper("pour louer, trois étages avec des appartements de deux chambres et des boutiques en bas", L), { type: "rn", aptType: "f3", rdc: "commerces" });
  assert.equal(rattraper("I want a small pool", {}).piscine, true); assert.equal(rattraper("3 chambres, pas de piscine", {}).piscine, undefined); assert.equal(rattraper("une piscine intérieure", {}, [{ demande: "Piscine intérieure" }]).piscine, undefined);
  assert.deepEqual(rattraper("maison de 3 chambres", { type: "pp" }), { type: "pp" }); assert.equal(rattraper("immeuble sans boutique", { type: "rn" }).rdc, undefined);
});
await t("noms sur une image : l'image part seule, les numéros inconnus et les noms inventés tombent", async () => {
  const I = { etape: "noms", image: "data:image/jpeg;base64,AAAA", nombre: 3 };
  neuf(); SUITE = [message({ pieces: [{ no: 1, nom: "Salle de bain", ecrit: true }, { no: 2, nom: "autre" }, { no: 3, nom: "chambre parentale" }, { no: 9, nom: "wc" }], manque: ["wc", "jardin"] })];
  const r = await appel(I); assert.deepEqual(r, { pieces: [{ no: 1, k: "sdb", ecrit: true }, { no: 3, k: "chp", ecrit: false }], manque: ["wc"] });
  assert.equal(RECU.length, 1); assert.equal(RECU[0].corps.messages[0].content[1].image_url.url, I.image); assert.equal(RECU[0].corps.chat_template_kwargs.enable_thinking, false);
  neuf(); await echec(appel({ ...I, image: "https://ailleurs/x.jpg" }), 400); await echec(appel({ ...I, nombre: 0 }), 400); await echec(appel({ ...I, image: I.image + "A".repeat(702000) }), 413); assert.equal(RECU.length, 0);
  neuf(); SUITE = [message({ bonjour: 1 })]; await echec(appel(I), 503, "indisponible");
  neuf(); for (let i = 0; i < 40; i++) { SUITE = [message({ pieces: [], manque: [] })]; try { await appel(I); } catch (e) { assert.equal(e.code, "quota"); assert.ok([5, 15, 30].includes(i)); break; } assert.ok(i < 31); }
});
await t("croquis de terrain : noms et places nettoyés, rien d'inventé ne passe", async () => {
  const I = { etape: "masse", image: "data:image/jpeg;base64,AAAA", nombre: 3 };
  neuf(); SUITE = [message({ formes: [{ no: 1, nom: "<b>WC</b> 1" }, { no: 2, nom: "" }, { no: 7, nom: "maison" }], autres: [{ nom: "Parking", box_2d: [500, 100, 750, 400] }, { nom: "x", box_2d: [9, 9, 5, 5] }, { nom: "y", box_2d: [0, 0, 2000, 1] }], rue: "nord", portails: ["ici", "gauche"] })];
  const r = await appel(I); assert.deepEqual(r, { formes: [{ no: 1, nom: "b WC b 1" }], autres: [{ nom: "Parking", x0: .1, y0: .5, x1: .4, y1: .75 }], rue: "", portail: "gauche" });
  neuf(); await echec(appel({ ...I, image: "https://ailleurs/x.jpg" }), 400); assert.equal(RECU.length, 0);
  neuf(); SUITE = [message({ bonjour: 1 })]; await echec(appel(I), 503, "indisponible");
});
console.log(`\n${ok} tests réussis`);
