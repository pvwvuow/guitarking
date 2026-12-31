/* ── کتابخانه‌ی تو (Spotify-like library, localStorage) ──────────────
   Folders/playlists and followed artists live only in the browser,
   like likes (gk-likes) and recent (gk-recent). */

import { resolveSlug } from "./slug-aliases";

export interface GkFolder {
  id: string;
  name: string;
  /** song slugs, in the order the user added them */
  songs: string[];
  createdAt: number;
}

export const FOLDERS_KEY = "gk-folders";
export const ARTISTS_KEY = "gk-followed-artists";

export function loadFolders(): GkFolder[] {
  try {
    const raw = JSON.parse(localStorage.getItem(FOLDERS_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(
        (f): f is GkFolder =>
          f && typeof f.id === "string" && typeof f.name === "string" && Array.isArray(f.songs)
      )
      .map((f) => ({ ...f, songs: [...new Set(f.songs.map(resolveSlug))] }));
  } catch {
    return [];
  }
}

export function saveFolders(folders: GkFolder[]) {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  } catch {}
}

export function loadFollowedArtists(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(ARTISTS_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveFollowedArtists(names: string[]) {
  try {
    localStorage.setItem(ARTISTS_KEY, JSON.stringify(names));
  } catch {}
}

export function newFolderId(): string {
  return `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/* ── درگ‌ودراپ به کتابخانه ── */
export const GK_DRAG = "application/x-guitarking";
export type GkDragPayload = { kind: "song"; slug: string } | { kind: "artist"; name: string };
export function setGkDrag(e: React.DragEvent, payload: GkDragPayload) {
  /* Artist name sits inside the draggable song card: without this the
     dragstart bubbles to the card and its song payload/ghost overwrite
     the artist's, so dragging the singer dragged the song too. */
  e.stopPropagation();
  e.dataTransfer.effectAllowed = "copy";
  e.dataTransfer.setData(GK_DRAG, JSON.stringify(payload));
  e.dataTransfer.setData("text/plain", payload.kind === "song" ? payload.slug : payload.name);
  /* Custom drag ghost (Mohammad): floating poster, subtle glow, Persian
     name beside it — no animation, no label pill. Native drag image must
     not show behind it: use an in-DOM transparent image as drag image
     (a detached canvas is ignored by Chrome, leaving the native ghost). */
  try {
    const src = e.currentTarget as HTMLElement;
    /* Song page: title/artist text sit beside the poster, not inside a
       card with it, so walk up a few ancestors to find that poster —
       same two drag states (song / artist), same ghost as everywhere. */
    let img: HTMLImageElement | null = src.querySelector("img");
    for (let node: HTMLElement | null = src, depth = 0; !img && node && node !== document.body && depth < 6; node = node.parentElement, depth++) {
      const imgs = [...node.querySelectorAll("img")].filter((i) => !i.hasAttribute("aria-hidden"));
      img = imgs.find((i) => /^(پوستر|Poster)/.test(i.getAttribute("alt") || "")) || imgs[0] || null;
    }
    const alt = (img?.getAttribute("alt") || "").replace(/^(?:پوستر\s*|Poster for\s*)/, "");
    const [altTitle, altArtist] = alt.split(" — ").map((x) => x.trim());
    const root = src.closest("[draggable]") || src.parentElement || src;
    const texts = [...root.querySelectorAll("button,h3,p,span")].map((x) => x.textContent?.trim() || "").filter(Boolean);
    const title = payload.kind === "artist" ? payload.name
      : (altTitle || src.querySelector("h3")?.textContent?.trim() || src.textContent?.trim()
        || (src.getAttribute("aria-label") || "").replace(/^(?:دیدن اکورد|آکورد)\s*/, "").split(" از ")[0]
        || texts[0] || payload.slug).slice(0, 32);
    const artist = payload.kind === "song"
      ? (altArtist || texts.find((t) => t !== title && t.length < 40 && !/^(کلید|BPM|[A-G][#b]?m?)$/.test(t)) || "")
      : "";
    const ghost = document.createElement("div");
    ghost.className = `gk-drag-ghost ${payload.kind === "artist" ? "gk-drag-artist" : "gk-drag-song"}`;
    /* build via DOM, never innerHTML: img.src is page data and must
       not be interpolated into markup (XSS hardening) */
    if (img) {
      const gi = document.createElement("img");
      gi.src = (img as HTMLImageElement).src;
      gi.alt = ""; gi.draggable = false;
      ghost.appendChild(gi);
    }
    const gspan = document.createElement("span");
    gspan.appendChild(document.createElement("strong"));
    if (artist) gspan.appendChild(document.createElement("small"));
    ghost.appendChild(gspan);
    ghost.querySelector("strong")!.textContent = title;
    if (artist) ghost.querySelector("small")!.textContent = artist.slice(0, 32);
    document.body.appendChild(ghost);
    const place = (x: number, y: number) => { ghost.style.transform = `translate(${x - 28}px, ${y - 28}px)`; };
    place(e.clientX, e.clientY);
    const blank = document.createElement("img");
    blank.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    blank.style.cssText = "position:fixed;left:-10px;top:-10px;width:1px;height:1px;opacity:.01;pointer-events:none";
    document.body.appendChild(blank);
    e.dataTransfer.setDragImage(blank, 0, 0);
    setTimeout(() => blank.remove(), 0);
    document.body.classList.add("gk-dragging");
    const move = (ev: DragEvent) => { if (ev.clientX || ev.clientY) place(ev.clientX, ev.clientY); };
    const done = () => {
      ghost.remove(); document.body.classList.remove("gk-dragging");
      document.removeEventListener("dragover", move, true);
      document.removeEventListener("dragend", done, true);
      document.removeEventListener("drop", done, true);
    };
    document.addEventListener("dragover", move, true);
    document.addEventListener("dragend", done, true);
    document.addEventListener("drop", done, true);
  } catch {}
}
export function getGkDrag(e: React.DragEvent): GkDragPayload | null {
  try { const v = JSON.parse(e.dataTransfer.getData(GK_DRAG)); return v?.kind ? v : null; } catch { return null; }
}
export const isGkDrag = (e: React.DragEvent) => e.dataTransfer.types.includes(GK_DRAG);

/* ── موبایل: درگ لمسی با نگه‌داشتن (HTML5 drag روی تاچ کار نمی‌کند) ──
   Long-press روی هر عنصر data-gk-drag درگ را شروع می‌کند؛ اسکرول عادی
   دست‌نخورده می‌ماند. مقصد: آیتم Library نوبار پایین
   [data-gk-library-drop] که حین درگ قرمز می‌شود و کنارش «Add» می‌آید.

   gk-v172 root cause (Mohammad: «خیلی اوقات لایبری روشن نمیشه»): the
   cards are draggable=true for desktop HTML5 drag, and on Android a
   long-press/move on them starts the browser's NATIVE drag (or the
   long-press callout/context menu), which fires pointercancel — our
   cancel handler then cleaned up and removed the highlight before it
   was ever seen. A small finger drift (>10px) during the 380ms wait
   also aborted the press, so a natural grab often never started.
   Fixes: native draggable is disabled on the pressed element and its
   draggable ancestors for the duration of the touch, context menu /
   callout are suppressed, the press is 300ms with 18px drift room,
   and the ready state is re-asserted on the drop element itself on
   every move (not only via a body class a re-render could strand). */
export function installGkTouchDrag(onDrop:(p:GkDragPayload)=>void){
  let timer:ReturnType<typeof setTimeout>|null=null;
  let start:{x:number;y:number;el:HTMLElement;payload:GkDragPayload;id:number;t:number}|null=null;
  let ghost:HTMLElement|null=null, dragging=false, over=false;
  let disabled:HTMLElement[]=[];
  let cancelTimer:ReturnType<typeof setTimeout>|null=null;
  let dropCached:HTMLElement|null=null, dropRect:DOMRect|null=null;
  let raf=0, lastX=0, lastY=0;
  const dropEl=()=>dropCached&&dropCached.isConnected?dropCached:(dropCached=document.querySelector<HTMLElement>("[data-gk-library-drop]"));
  const setOver=(v:boolean)=>{over=v;dropEl()?.classList.toggle("gk-drop-over",v);};
  const setReady=(v:boolean)=>{document.body.classList.toggle("gk-dragging",v);
    document.body.classList.toggle("gk-touch-dragging",v);
    dropEl()?.classList.toggle("gk-drop-ready",v);};
  const restoreDraggable=()=>{disabled.forEach(el=>{el.draggable=true;});disabled=[];};
  const cleanup=()=>{if(timer)clearTimeout(timer);timer=null;if(cancelTimer)clearTimeout(cancelTimer);cancelTimer=null;if(raf)cancelAnimationFrame(raf);raf=0;dropRect=null;ghost?.remove();ghost=null;
    setReady(false);setOver(false);dragging=false;start=null;restoreDraggable();};
  const place=(x:number,y:number)=>{if(ghost)ghost.style.transform=`translate3d(${x-28}px,${y-28}px,0)`;};
  /* rect cached once at drag start: no layout read per pointermove */
  const checkOver=(x:number,y:number)=>{const r=dropRect;if(!r){setOver(false);return;}
    const pad=22,hit=x>=r.left-pad&&x<=r.right+pad&&y>=r.top-pad&&y<=r.bottom+pad;
    if(hit!==over)setOver(hit);};
  const frame=()=>{raf=0;place(lastX,lastY);checkOver(lastX,lastY);};
  const begin=()=>{
    if(!start||dragging)return;dragging=true;
    const {el,payload}=start;
    try{navigator.vibrate?.(12);}catch{}
    setReady(true);
    ghost=document.createElement("div");
    ghost.className=`gk-drag-ghost ${payload.kind==="artist"?"gk-drag-artist":"gk-drag-song"}`;
    const img=el.querySelector("img")||el.closest("[data-gk-drag]")?.querySelector("img");
    if(img){const gi=document.createElement("img");gi.src=(img as HTMLImageElement).src;gi.alt="";gi.draggable=false;ghost.appendChild(gi);}
    const span=document.createElement("span"),strong=document.createElement("strong");
    strong.textContent=(payload.kind==="artist"?payload.name:(el.querySelector("h3")?.textContent?.trim()||el.textContent?.trim()||payload.slug)).slice(0,32);
    span.appendChild(strong);ghost.appendChild(span);document.body.appendChild(ghost);
    dropRect=dropEl()?.getBoundingClientRect()||null;
    lastX=start.x;lastY=start.y;place(lastX,lastY);checkOver(lastX,lastY);
  };
  const down=(e:PointerEvent)=>{
    if(e.pointerType==="mouse"||dragging||start)return;
    const el=(e.target as HTMLElement).closest<HTMLElement>("[data-gk-drag]");
    if(!el)return;
    let payload:GkDragPayload;try{payload=JSON.parse(el.dataset.gkDrag||"");}catch{return;}
    if(!payload?.kind)return;
    start={x:e.clientX,y:e.clientY,el,payload,id:e.pointerId,t:Date.now()};
    /* kill native HTML5 drag + callout for this touch (see above) */
    disabled=[];
    for(let n:HTMLElement|null=el;n&&n!==document.body;n=n.parentElement){
      if(n.draggable){n.draggable=false;disabled.push(n);}
    }
    timer=setTimeout(begin,300);
  };
  const move=(e:PointerEvent)=>{
    if(!start||e.pointerId!==start.id)return;
    if(!dragging){
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      /* held a beat and now pulling down toward the nav: that is a
         grab, not a scroll — start now instead of aborting */
      if(Date.now()-start.t>170&&dy>14&&dy>Math.abs(dx)*1.2){begin();}
      else if(Math.hypot(dx,dy)>18){cleanup();return;}
      else return;
    }
    e.preventDefault();
    if(cancelTimer){clearTimeout(cancelTimer);cancelTimer=null;}
    /* re-assert if a re-render stranded it (cheap class check only) */
    if(!document.body.classList.contains("gk-dragging"))setReady(true);
    /* rAF-throttle: transform-only ghost, at most one paint per frame */
    lastX=e.clientX;lastY=e.clientY;
    if(!raf)raf=requestAnimationFrame(frame);
  };
  const up=(e:PointerEvent)=>{
    if(!start||e.pointerId!==start.id)return;
    if(dragging){lastX=e.clientX;lastY=e.clientY;checkOver(lastX,lastY);}
    const was=dragging,payload=start.payload,hit=over;
    cleanup();
    if(was){const sup=(ev:Event)=>{ev.preventDefault();ev.stopPropagation();};
      document.addEventListener("click",sup,true);setTimeout(()=>document.removeEventListener("click",sup,true),350);
      if(hit)onDrop(payload);}
  };
  const cancel=(e:PointerEvent)=>{
    if(!start||e.pointerId!==start.id)return;
    /* pointercancel after the drag has begun is the browser trying to
       take the gesture (scroll/native drag); the finger is still down,
       so keep dragging — pointerup will finish it. Only a cancel
       during the press wait aborts. */
    if(!dragging){cleanup();return;}
    if(cancelTimer)clearTimeout(cancelTimer);
    cancelTimer=setTimeout(()=>{if(dragging)cleanup();},700);
  };
  const blockScroll=(e:TouchEvent)=>{if(dragging)e.preventDefault();};
  const blockMenu=(e:Event)=>{if(start&&(e.target as HTMLElement).closest?.("[data-gk-drag]"))e.preventDefault();};
  const blockNativeDrag=(e:Event)=>{if(start)e.preventDefault();};
  document.addEventListener("pointerdown",down,true);
  document.addEventListener("pointermove",move,{capture:true,passive:false});
  document.addEventListener("pointerup",up,true);
  document.addEventListener("pointercancel",cancel,true);
  document.addEventListener("touchmove",blockScroll,{passive:false});
  document.addEventListener("contextmenu",blockMenu,true);
  document.addEventListener("dragstart",blockNativeDrag,true);
  return ()=>{cleanup();
    document.removeEventListener("pointerdown",down,true);
    document.removeEventListener("pointermove",move,true);
    document.removeEventListener("pointerup",up,true);
    document.removeEventListener("pointercancel",cancel,true);
    document.removeEventListener("touchmove",blockScroll);
    document.removeEventListener("contextmenu",blockMenu,true);
    document.removeEventListener("dragstart",blockNativeDrag,true);};
}
