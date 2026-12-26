# Modeleur 3D d'ArchitMind — code source

Le fichier `modeler.js` (chargé par le site) est **fabriqué** à partir du dossier `src/`. Ne modifiez pas `modeler.js` à la main.

## Construire
```
cd modeler
npm install three@0.170.0 zustand@5.0.2 esbuild@0.24.0 typescript@5.7.2 @types/three@0.170.0
npm run check   # vérifie les types
npm run build   # écrit modeler.js
```
Tests de la géométrie : `npx esbuild test/geo.ts --bundle --platform=node --outfile=test/geo.cjs && node test/geo.cjs`

## Organisation
| Dossier | Rôle |
|---|---|
| `src/scene` | Scène three.js : rendu à la demande, caméras perspective / parallèle, grille, axes, lumière, ombres, navigation (clic molette = orbite, Maj + clic molette = déplacer, molette = zoom vers le curseur), vues prédéfinies |
| `src/geometry` | Modèle B-rep simplifié (sommets, arêtes, faces avec trous) : faces créées quand un contour se ferme, faces coupées par une ligne, fenêtres = trous, Pousser/Tirer, fusion des faces dans le prolongement ; affichage en un seul maillage |
| `src/snapping` | Accrochage : extrémités, milieux, arêtes, faces, sol, inférences d'axe (rouge X, vert Y, bleu Z), verrouillage d'axe |
| `src/tools` | Un outil = une classe (`activate`, `deactivate`, `onPointerDown/Move/Up`, `onKeyDown`, `onVCB` pour les cotes tapées) |
| `src/history` | Annuler / Rétablir illimité (Ctrl + Z / Ctrl + Y) : chaque commande garde l'état avant et après |
| `src/io` | Enregistrer / ouvrir en JSON, export OBJ, image PNG, brouillon automatique dans le navigateur |
| `src/ui` | Barre d'outils, vues, fichier, barre d'état avec saisie des cotes, panneau Propriétés, style |
| `src/store.ts` | État central (Zustand) |

## Raccourcis
Espace sélection · L ligne · R rectangle · C cercle / polygone · P pousser / tirer · T mètre · E gomme · B peinture · O orbite · H main · Maj + Z tout voir · Ctrl + Z / Ctrl + Y · Ctrl + S enregistrer · Ctrl + O ouvrir · Suppr effacer la sélection · flèches ou X / Y / Z : verrouiller un axe pendant le tracé.
Cotes : tapez la valeur puis Entrée (« 2,5 », « 250cm », « 4;3 » pour un rectangle, « 12c » pour 12 côtés).

## Fenêtres et portes (v77)

Outils `F` et `D` (`src/tools/opening.ts`, `placeOpening` / `removeOpening` dans `model.ts`). Un élément posé = plusieurs faces qui portent le même `g`, plus une entrée dans `openings` (clé `o` du JSON, absente des anciens fichiers). Tests : même commande que ci-dessus avec `test/openings.ts`.

## Poteaux et garde-corps (v78)

Outils `K` et `G` (`src/tools/items.ts`). Éléments autonomes gardés dans `items` (clé `i` du JSON) : leurs faces sont reconstruites à partir de leurs points (`itemBoxes`), et leurs sommets ne sont jamais soudés au reste du dessin. Tests : `test/items.ts`.

## Déplacer (v79)

Outil `M` (`src/tools/move.ts`) : fenêtres, portes, poteaux, garde-corps (et bouts de garde-corps). La nouvelle place est cherchée sur une copie du modèle sans l'élément. Les murs et volumes ne se déplacent pas encore. Tests : `test/move.ts`.

## Matériaux (v80)

`src/geometry/materials.ts` : huit motifs dessinés par le code (aucune image), à l'échelle réelle. Une face garde `mat:brique` à la place de `#rrggbb`. L'affichage (`view.ts`) fait un groupe de triangles par matériau. L'export OBJ ne contient pas les couleurs ni les matériaux.

## Plan 2D et PDF (v81)

`src/plan` : `section.ts` coupe le modèle à 1,20 m au-dessus de chaque niveau ; `sheet.ts` met en page (A4 paysage, mm) ; `pdf.ts` écrit le PDF sans bibliothèque ; `panel.ts` est la fenêtre. Le modèle n'a pas d'épaisseur de mur : elle est choisie dans la fenêtre et dessinée vers l'intérieur. Tests : `test/plan.ts`.

## Cloisons et pièces (v82)

Éléments `wall` (cloison, avec ses portes `doors`) et `room` (nom d'une pièce) dans `items`. `src/plan/rooms.ts` calcule les pièces et leurs surfaces ; `edit.ts` contient les règles de pose (calage à 5 cm, bouts prolongés) ; `draw.ts` gère le doigt et la souris sur le plan. Vue « Intérieur » : `ModelView.setCut`. Tests : `test/rooms.ts`.

## Étapes
1. Scène, navigation, grille — fait
2. Ligne, Rectangle (et Cercle), faces automatiques, division des faces — fait
3. Pousser / Tirer — fait
4. Accrochage et saisie des cotes — fait
5. Déplacer / Rotation / Échelle — à faire
6. Annuler / Rétablir et sauvegarde JSON — fait (avec brouillon automatique)
7. Groupes et composants, matériaux, calques, export GLB, import GLTF / OBJ — à faire (peinture de faces et export OBJ / PNG déjà là)
