// Style du modeleur, accordé à ArchitMind (couleurs du site si elles sont définies : --ink, --card, --muted, --hair).
// Chaque règle commence par .amod pour ne pas être modifiée par le style du site.
export const CSS = `
.amod :is(button,select,input,label,div,span){all:revert;box-sizing:border-box}
.amod :is(button,select,input){font:inherit;color:inherit;letter-spacing:normal;text-transform:none;min-height:0;min-width:0;margin:0;box-shadow:none}
.amod{container-type:size;position:relative;width:100%;height:100%;overflow:hidden;font:14px/1.35 inherit;font-family:inherit;color:var(--ink,#111);background:#eef1f4;outline:none;touch-action:none;user-select:none;-webkit-user-select:none}
.amod .amod-stage,.amod .amod-layer{position:absolute;inset:0}.amod-canvas{display:block;width:100%;height:100%}
.amod .amod-layer{pointer-events:none;overflow:hidden}
.amod .amod-panel{position:absolute;background:var(--card,#fff);border:1px solid var(--hair,#e3e0da);border-radius:14px;box-shadow:0 8px 24px -14px rgba(0,0,0,.35);z-index:2}
.amod button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;border-radius:9px}
.amod button:focus-visible,.amod select:focus-visible,.amod input:focus-visible{outline:2px solid #2f6fdf;outline-offset:1px}
.amod .amod-tools{left:10px;top:10px;padding:5px;display:flex;flex-direction:column;gap:2px;max-height:calc(100% - 74px);overflow:auto;scrollbar-width:none}
.amod .amod-tools>*{flex:0 0 auto}
.amod .amod-tools button{position:relative;width:38px;height:38px;display:grid;place-items:center}
.amod .amod-tools button svg{width:21px;height:21px}
.amod .amod-tools button:hover{background:rgba(0,0,0,.06)}
.amod .amod-tools button[aria-pressed=true]{background:var(--ink,#111);color:var(--card,#fff)}
.amod .amod-tools button:disabled{opacity:.32;cursor:not-allowed}
.amod .amod-tools button i{position:absolute;right:2px;bottom:1px;font:600 8.5px/1 system-ui;font-style:normal;opacity:.55}
.amod .amod-tools .sep{height:1px;background:var(--hair,#e3e0da);margin:3px 4px}
.amod .amod-sw{display:grid;grid-template-columns:repeat(2,16px);gap:3px;padding:4px 7px}
.amod .amod-sw button{width:16px!important;height:16px!important;border-radius:5px;border:1px solid rgba(0,0,0,.15)!important}
.amod .amod-sw button[aria-pressed=true]{outline:2px solid #2f6fdf;outline-offset:1px}
.amod .amod-sw .mat{padding:0;overflow:hidden}.amod .amod-sw .mat canvas{display:block;width:100%;height:100%}
.amod .amod-views{top:10px;left:78px;padding:4px;display:flex;gap:2px;align-items:center;flex-wrap:nowrap;max-width:calc(100% - 88px);overflow:auto;scrollbar-width:none}
.amod .amod-views button{flex:0 0 auto}
.amod .amod-views button,.amod .amod-file button{padding:6px 10px;white-space:nowrap;font-size:13px}
.amod .amod-views button:hover,.amod .amod-file button:hover{background:rgba(0,0,0,.06)}
.amod .amod-views button[aria-pressed=true]{background:var(--ink,#111);color:var(--card,#fff)}
.amod .sp{width:1px;align-self:stretch;background:var(--hair,#e3e0da);margin:3px 3px}
.amod .amod-file{top:10px;right:10px;padding:4px;display:flex;gap:2px}
.amod .amod-file span{display:none}
.amod .amod-file button{display:flex;align-items:center;gap:5px;padding:6px 8px}.amod-file svg{width:18px;height:18px}
.amod .amod-file button:disabled{opacity:.35;cursor:default}
.amod .amod-status{left:10px;right:10px;bottom:10px;padding:6px 10px;display:flex;gap:12px;align-items:center;font-size:13px;flex-wrap:wrap}
.amod .amod-status .msg{flex:1 1 260px;min-width:0;color:var(--muted,#555)}
.amod .amod-status .vcb{display:flex;align-items:center;gap:6px}.amod-status .vcb[hidden]{display:none}
.amod .amod-status .vcb input{width:118px;font:inherit;padding:4px 8px;border:1px solid var(--hair,#d8d4cc);border-radius:8px;background:#fff;color:inherit}
.amod .amod-status .xyz{font-variant-numeric:tabular-nums;color:var(--muted,#555)}.amod-status .xyz i{font-style:normal;font-weight:700}
.amod .amod-status .x{color:#d23c3c}.amod-status .y{color:#2f9e44}.amod-status .z{color:#2b62c9}
.amod .amod-status select{font:inherit;padding:3px 6px;border-radius:8px;border:1px solid var(--hair,#d8d4cc);background:#fff;color:inherit}
.amod .amod-info{right:10px;bottom:62px;padding:8px 12px;font-size:13px;max-width:260px}.amod-info b{font-weight:600}.amod-info[hidden]{display:none}
.amod .amod-help{left:78px;bottom:62px;padding:10px 32px 10px 12px;font-size:12.5px;max-width:300px}
.amod .amod-help button{position:absolute;top:4px;right:6px;width:24px;height:24px;font-size:17px}
.amod .amod-mark{position:absolute;left:-6px;top:-6px;width:12px;height:12px;border-radius:50%;background:var(--c);border:2px solid #fff;box-shadow:0 0 0 1px var(--c)}
.amod .amod-mark[data-k=midpoint]{border-radius:2px}.amod-mark[data-k=edge],.amod-mark[data-k=face]{width:8px;height:8px;left:-4px;top:-4px}
.amod .amod-tip{position:absolute;left:0;top:0;padding:2px 7px;border-radius:6px;background:#fff;color:var(--c);font:600 11.5px/1.4 system-ui;box-shadow:0 2px 6px rgba(0,0,0,.18);white-space:nowrap}
.amod .amod-dim{position:absolute;left:0;top:0;padding:2px 8px;border-radius:7px;background:rgba(17,17,17,.86);color:#fff;font:600 12px/1.5 system-ui;white-space:nowrap;margin:-26px 0 0 -30px;font-variant-numeric:tabular-nums}
.amod .amod-box{position:absolute;border:1.5px solid #2f6fdf;background:rgba(47,111,223,.08)}.amod-box.cross{border-style:dashed;border-color:#2f9e44;background:rgba(47,158,68,.08)}
.amod .amod-mark[hidden],.amod .amod-tip[hidden],.amod .amod-dim[hidden],.amod .amod-box[hidden]{display:none}
.amod .amod-toast{position:absolute;left:50%;top:58px;transform:translateX(-50%);background:rgba(17,17,17,.9);color:#fff;padding:7px 14px;border-radius:999px;font-size:13px;z-index:5;pointer-events:none}
@container (min-width:1410px){.amod .amod-file span{display:inline}}
@container (max-width:900px){.amod .amod-file{top:58px;left:78px;right:auto}.amod .amod-help{display:none}}
@container (max-height:960px){.amod .amod-tools button:disabled{display:none}}
@container (max-height:860px) and (min-width:601px){
/* ordinateur, tablette et téléphone en paysage : outils sur deux colonnes, tous visibles */
.amod .amod-tools{display:grid;grid-template-columns:38px 38px}.amod .amod-tools .sep,.amod .amod-tools button:disabled{display:none}
.amod .amod-tools button{height:38px}.amod .amod-sw{grid-column:1/-1;grid-template-columns:repeat(4,1fr);padding:4px 2px}.amod .amod-sw button{width:auto!important}
.amod .amod-views{left:106px;max-width:calc(100% - 116px)}.amod .amod-help{left:106px}
}
@container (max-height:860px) and (min-width:601px) and (max-width:1140px){.amod .amod-file{top:58px;left:106px;right:auto}.amod .amod-help{display:none}}
.amod .amod-file button:last-child span{display:inline}
@container (max-height:480px) and (min-width:601px){.amod .amod-tools{grid-template-columns:repeat(3,38px)}.amod .amod-sw{display:none;grid-template-columns:repeat(6,1fr)}.amod[data-tool=paint] .amod-sw{display:grid}.amod .amod-sw button{height:20px!important}.amod .amod-views{left:146px;max-width:calc(100% - 156px)}.amod .amod-file{left:146px!important}}
@media (pointer:coarse){.amod .amod-views button,.amod .amod-file button{min-height:36px;min-width:36px;justify-content:center}}
@container (max-width:600px){
/* téléphone : fichier puis vues en haut, outils en grille en bas (à portée de pouce), aucune barre ne se chevauche */
.amod .amod-file{top:8px;left:8px;right:8px;justify-content:space-between;padding:3px}
.amod .amod-file button{flex:1 1 0;height:38px;padding:0;justify-content:center}.amod .amod-file button:last-child svg{display:none}
.amod .amod-views{top:60px;left:8px;right:8px;max-width:none;padding:3px;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),rgba(0,0,0,.25));mask-image:linear-gradient(90deg,#000 calc(100% - 28px),rgba(0,0,0,.25))}
.amod .amod-views button{height:36px;padding:0 11px}.amod .amod-views button:last-child{margin-right:24px}
.amod .amod-tools{top:auto;left:8px;right:8px;bottom:62px;max-height:none;padding:4px;display:grid;grid-template-columns:repeat(8,1fr);gap:1px;overflow:visible}
.amod .amod-tools button{width:auto;height:40px}.amod .amod-tools button i,.amod .amod-tools .sep,.amod .amod-tools button:disabled{display:none}
.amod .amod-sw{display:none;grid-column:1/-1;grid-row:3;grid-template-columns:repeat(8,1fr);gap:5px;padding:5px 3px 3px}
.amod[data-tool=paint] .amod-sw{display:grid}.amod .amod-sw button{width:auto!important;height:30px!important;border-radius:8px}
.amod .amod-status{left:8px;right:8px;bottom:8px;height:48px;padding:4px 10px;gap:8px;flex-wrap:nowrap}
.amod .amod-status .msg{flex:1 1 0;font-size:12px;line-height:1.25;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.amod .amod-status .xyz{display:none}.amod .amod-status .vcb span{display:none}.amod .amod-status .vcb input{width:92px;font-size:16px;height:36px}.amod .amod-status select{font-size:16px;height:36px}
.amod .amod-info{right:8px;bottom:160px;max-width:calc(100% - 16px);padding:6px 10px;font-size:12px}.amod[data-tool=paint] .amod-info{bottom:236px}
.amod .amod-toast{top:112px;max-width:calc(100% - 24px)}
}
@container (max-height:520px){.amod .amod-help{display:none}}
/* plan 2D */
.amod .amod-plan{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;background:#e4e7ea;outline:none}
.amod .pbar{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px;background:var(--card,#fff);border-bottom:1px solid var(--hair,#e3e0da)}
.amod .ptabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;min-width:0}.amod .pact{display:flex;gap:4px;align-items:center;flex:none}
.amod .pbar button{min-height:36px;min-width:36px;padding:0 11px;white-space:nowrap;font-size:13px}.amod .pbar button:hover{background:rgba(0,0,0,.06)}
.amod .pbar button[aria-pressed=true],.amod .pbar button.main{background:var(--ink,#111);color:var(--card,#fff)}
.amod .pbar button.ic{font-size:22px;line-height:1;padding:0 10px}.amod .pbar label{font-size:13px;white-space:nowrap}.amod .pbar select{height:36px;border:1px solid var(--hair,#d9d6d0);border-radius:9px;padding:0 6px;background:var(--card,#fff)}
.amod .pbody{flex:1;min-height:0;overflow:auto;touch-action:pan-x pan-y;padding:12px}.amod .ppage{width:100%;margin:0 auto}
.amod .ppage svg{display:block;width:100%;height:auto;box-shadow:0 6px 24px -12px rgba(0,0,0,.4);border-radius:3px}
.amod .pedit,.amod .popt{display:flex;gap:4px 8px;align-items:center;padding:5px 8px;background:var(--card,#fff);border-bottom:1px solid var(--hair,#e3e0da);flex:none}.amod .pedit[hidden],.amod .popt[hidden]{display:none}
.amod .pedit{gap:2px;overflow-x:auto;scrollbar-width:none}.amod .popt{flex-wrap:wrap;min-height:46px;box-sizing:border-box;font-size:13px}
.amod .pedit button,.amod .popt button{flex:none;min-height:36px;min-width:36px;padding:0 11px;white-space:nowrap;font-size:13px}.amod .pedit button:hover,.amod .popt button:hover{background:rgba(0,0,0,.06)}.amod .pedit button.ic{font-size:20px;line-height:1;padding:0 8px}.amod .pedit button:disabled{opacity:.3}
.amod .pedit button[aria-pressed=true]{background:#2f6fdf;color:#fff}.amod .popt label{white-space:nowrap}.amod .popt select,.amod .popt input{height:34px;border:1px solid var(--hair,#d9d6d0);border-radius:9px;padding:0 6px;background:var(--card,#fff);color:inherit;font:inherit;font-size:16px;width:auto}.amod .popt input{width:130px}.amod .popt input.n{width:58px;text-align:right}
.amod .pnames{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;max-width:100%}.amod .pnames button{border:1px solid var(--hair,#d9d6d0)}.amod .pmsg{color:#555;line-height:1.3}
@container (max-width:600px){.amod .pbar{flex-direction:column;align-items:stretch;gap:6px}.amod .pact{justify-content:space-between}.amod .pbar select{font-size:16px}.amod .pbody{padding:8px}.amod .pedit{justify-content:space-between;gap:0}.amod .pedit button{padding:0 8px}.amod .pedit button.ic{padding:0 4px;min-width:32px}.amod .popt{min-height:86px;align-content:flex-start}.amod .amod-file button{min-width:0}}
@container (max-width:340px){.amod .pedit button{padding:0 5px}.amod .pedit button.ic{padding:0 2px;min-width:28px}}
@media (prefers-reduced-motion:reduce){.amod *{transition:none!important}}
`;
