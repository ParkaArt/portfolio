const A = (file, title, kind, shape = "span-6", alt = title, background = "dark") => ({ file, title, kind, shape, alt, background });
const media = {
  "spine-feature": [
    A("assets/spine/Alma-e.gif", "Alma · Four facial expressions", "Spine · Facial animation", "span-8", "Alma expressing four distinct facial emotions")
  ],
  "spine-characters": [
    A("assets/spine/character-animation/big_animacion_idle_000.gif", "Big · Idle", "Spine · Character animation", "span-4", "Big character idle animation", "white"),
    A("assets/spine/character-animation/burns_animacion_idle_000.gif", "Burns · Idle", "Spine · Character animation", "span-4", "Burns character idle animation", "white"),
    A("assets/spine/character-animation/ghouljorobado_animacion_idle_000.gif", "Hunchback Ghoul · Idle", "Spine · Character animation", "span-4", "Hunchback ghoul idle animation", "white"),
    A("assets/spine/character-animation/skeleton-mano-animation_000.gif", "Skeleton Hand · Movement", "Spine · Character animation", "span-7", "Skeleton hand animation", "white"),
    A("assets/spine/character-animation/whiteface_animation_scream_000---a.gif", "Whiteface · Scream", "Spine · Character animation", "span-5", "Whiteface scream animation", "white")
  ],
  "tunche-art": [
    A("assets/game-art/tunche/art/rio.png", "River environment", "Environment art", "span-8"),
    A("assets/game-art/tunche/art/f.png", "Jungle environment", "Environment art", "span-4"),
    A("assets/game-art/tunche/art/Tunche assets a.png", "Vegetation and tree assets", "Environment assets", "span-5"),
    A("assets/game-art/tunche/art/Jungle background.png", "Jungle background", "Environment art", "span-7"),
    A("assets/game-art/tunche/art/k.png", "Creature and plant concepts", "Character & enemy design", "span-5"),
    A("assets/game-art/tunche/art/sd.png", "Creature exploration", "Concept art", "span-7"),
    A("assets/game-art/tunche/art/c.png", "Forest panorama", "Environment art", "span-8"),
    A("assets/game-art/tunche/art/sprite sheet.png", "Character and enemy actions", "Animation sprite sheet", "span-6"),
    A("assets/game-art/tunche/art/sprite sheet 2.png", "Character and enemy poses", "Animation sprite sheet", "span-6")
  ],
  "tunche-motion": [
    A("assets/game-art/tunche/animation/Naira_AirMelee-Completo.gif", "Naira · Air melee", "Traditional game animation · Combat", "span-7"),
    A("assets/game-art/tunche/animation/Efectos-yakuruna-esfera-rayos.gif", "Energy sphere", "Game VFX", "span-5"),
    A("assets/game-art/tunche/animation/lianas.gif", "Vines emerging", "Environmental VFX", "span-5"),
    A("assets/game-art/tunche/animation/rio-destruccion_360.gif", "Reactive river", "Environmental VFX", "span-7"),
    A("assets/game-art/tunche/animation/rayo.gif", "Energy projectile", "Game VFX", "span-4"),
    A("assets/game-art/tunche/animation/skorpi_att2.gif", "Enemy attack study", "Rough animation study", "span-4"),
    A("assets/game-art/tunche/animation/skorpi_move.gif", "Enemy movement study", "Rough animation study", "span-4")
  ],
  "odi-chat": [
    A("assets/game-art/odi-chat/A.png", "Character pose exploration", "Character design", "span-7"),
    A("assets/game-art/odi-chat/B.png", "Character expressions", "Character design", "span-5"),
    A("assets/game-art/odi-chat/C.png", "Costume variations", "Character design", "span-8"),
    A("assets/game-art/odi-chat/PERFIL.png", "Character expressions", "Character design", "span-4"),
    A("assets/game-art/odi-chat/stickers.png", "Mascot sticker set", "Game art · UI assets", "span-6"),
    A("assets/game-art/odi-chat/mascot.png", "Odi Chat mascot", "Character illustration", "span-6")
  ],
  "rob-game": [
    A("assets/game-art/rob-game/Main.png", "Playable character lineup", "Character design", "span-6"),
    A("assets/home/Boss.png", "Boss and enemy lineup", "Enemy design", "span-6")
  ],
  "cooking": [
    A("assets/game-art/juego-de-cocina/costa.png", "Coastal market", "Environment art", "span-7"),
    A("assets/game-art/juego-de-cocina/selva.png", "Jungle market", "Environment art", "span-5"),
    A("assets/game-art/juego-de-cocina/sierra.png", "Highland market", "Environment art", "span-5"),
    A("assets/game-art/juego-de-cocina/comida a.png", "Prepared ingredients", "Game asset · Food", "span-4"),
    A("assets/game-art/juego-de-cocina/comida b.png", "Plated dish", "Game asset · Food", "span-4"),
    A("assets/game-art/juego-de-cocina/comida c.png", "Plated meal", "Game asset · Food", "span-4")
  ],
  "philip-animation": [
    A("assets/game-art/philip-games/Taplaton-animaciones.gif", "Taplaton · Movement", "Traditional game animation", "span-7"),
    A("assets/game-art/philip-games/toposycuyes_loseanimation_a_00.gif", "Defeat reaction", "Traditional game animation · Acting", "span-5"),
    A("assets/game-art/philip-games/filipo.gif", "Character transformation", "Traditional game animation", "span-8")
  ],
  "philip-vfx": [
    A("assets/game-art/philip-games/MICHAUFITA-FA.gif", "Projectile burst", "Game VFX", "span-4"),
    A("assets/game-art/philip-games/ajibomba.gif", "Bomb effect", "Game VFX", "span-4"),
    A("assets/game-art/philip-games/Estrellas-TD.gif", "Reward star", "Game VFX", "span-4"),
    A("assets/game-art/topos-y-cuyes/Toposycuyes_fx.gif", "Character and impact effects", "Game VFX", "span-8")
  ],
  "philip-assets": [A("assets/game-art/turbo-delivery/TurboDelivery.gif", "Game icons and objects", "Game asset presentation", "span-8")],
  "alma-feature": [A("assets/illustration/alma/Alma portrait 2.png", "Alma · Character portrait", "Character art", "span-12")],
  "alma-design": [
    A("assets/illustration/alma/outfita.png", "Alma · Outfit variations", "Original character design", "span-7"),
    A("assets/illustration/alma/Alma-chibis.gif", "Alma · Chibi poses and expressions", "Personal character artwork", "span-5")
  ],
  "alma-scenes": [
    A("assets/illustration/alma/Alma-portrait-2.gif", "Alma · Animated portrait", "Illustration · Motion", "span-7"),
    A("assets/illustration/alma/alma halloween low res.png", "Alma · Halloween illustration", "Character illustration", "span-5")
  ],
  "fan-art": [
    A("assets/illustration/personal/made1.png", "Made in Abyss · Character scene", "Fan art", "span-7", "Fan art featuring characters from Made in Abyss"),
    A("assets/illustration/personal/made2.png", "Made in Abyss · Character illustration", "Fan art", "span-5", "Made in Abyss character illustration"),
    A("assets/illustration/personal/made3.png", "Made in Abyss · Character study", "Fan art", "span-5", "Made in Abyss character study"),
    A("assets/illustration/personal/Miku.png", "Miku · Character illustration", "Fan art", "span-7", "Miku fan art")
  ],
  "personal-illustration": [],
  "commissions": [
    A("assets/illustration/personal/Mecha alice.png", "Alice · Mecha character design", "Commission · Character art", "span-7"),
    A("assets/illustration/personal/Mugen A.png", "Alice · Character select concept", "Commission · Game character art", "span-12"),
    A("assets/illustration/commissions/Tami comision.png", "Character scene", "Commission · Illustration", "span-5"),
    A("assets/illustration/commissions/REF SHEET comission.png", "Character reference sheet", "Commission · Character design", "span-7"),
    A("assets/illustration/commissions/Comision 25-09 logo .png", "Character emblem", "Commission · Graphic art", "span-5")
  ]
};
function makeCard(item){
  const figure=document.createElement("figure"); figure.className=`artwork ${item.shape||"span-6"}`;
  if(item.background==="white") figure.classList.add("on-white");
  const button=document.createElement("button"); button.className="art-open"; button.type="button"; button.dataset.open=item.file; button.dataset.caption=`${item.title} · ${item.kind}`; button.setAttribute("aria-label",`Open ${item.title} at full size`);
  const img=document.createElement("img"); img.src=item.file; img.alt=item.alt||item.title; img.loading="lazy"; img.decoding="async"; button.append(img);
  const caption=document.createElement("figcaption"); const kind=document.createElement("span"); kind.className="caption-kind"; kind.textContent=item.kind;
  const title=document.createElement("span"); title.className="caption-title"; title.textContent=item.title; caption.append(kind,title); figure.append(button,caption); return figure;
}
document.querySelectorAll("[data-gallery]").forEach((container)=>{(media[container.dataset.gallery]||[]).forEach((item)=>container.append(makeCard(item)))});
const modal=document.querySelector(".lightbox"), modalImage=modal.querySelector("img"), modalCaption=modal.querySelector("p");
function openArtwork(path,caption){modalImage.src=path;modalImage.alt=caption;modalCaption.textContent=caption;modal.showModal()}
document.addEventListener("click",(event)=>{const button=event.target.closest("[data-open]");if(button)openArtwork(button.dataset.open,button.dataset.caption)});
document.querySelector(".lightbox-close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",(event)=>{if(event.target===modal)modal.close()});
modal.addEventListener("close",()=>modalImage.removeAttribute("src"));
