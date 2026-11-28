(function(){
"use strict";
const KEYS={favorites:"boker-store-favorites-v1",recent:"boker-store-recent-v1"};
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
function getFavorites(){const value=read(KEYS.favorites,[]);return Array.isArray(value)?value:[]}
function isFavorite(id){return getFavorites().includes(id)}
function toggleFavorite(id){const list=getFavorites();const next=list.includes(id)?list.filter(x=>x!==id):[id,...list];write(KEYS.favorites,next);return next.includes(id)}
function getRecent(){const value=read(KEYS.recent,[]);return Array.isArray(value)?value:[]}
function addRecent(id){const next=[id,...getRecent().filter(x=>x!==id)].slice(0,8);write(KEYS.recent,next);return next}
window.BokerStore={getFavorites,isFavorite,toggleFavorite,getRecent,addRecent};
const id=document.body&&document.body.dataset.appId;
if(id){
 addRecent(id);
 const hero=document.querySelector("main .hero");
 if(hero){
  const actions=document.createElement("div");
  actions.className="store-detail-actions";
  actions.innerHTML='<button type="button" class="store-action" data-store-favorite aria-pressed="false">♡ <span data-store-favorite-label>إضافة للمفضلة</span></button><button type="button" class="store-action" data-store-share>↗ <span>مشاركة التطبيق</span></button>';
  hero.appendChild(actions);
  const fav=actions.querySelector("[data-store-favorite]");
  const label=actions.querySelector("[data-store-favorite-label]");
  function paint(){const active=isFavorite(id);fav.setAttribute("aria-pressed",String(active));fav.classList.toggle("is-favorite",active);label.textContent=document.documentElement.lang==="en"?(active?"Remove from favourites":"Add to favourites"):(active?"إزالة من المفضلة":"إضافة للمفضلة")}
  fav.addEventListener("click",()=>{toggleFavorite(id);paint()});
  actions.querySelector("[data-store-share]").addEventListener("click",async()=>{
   const data={title:document.title,text:document.querySelector("main h1")?.textContent||document.title,url:location.href};
   try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);const button=actions.querySelector("[data-store-share]");button.textContent=document.documentElement.lang==="en"?"Link copied":"تم نسخ الرابط"}}catch{}
  });
  paint();
  const langButton=document.getElementById("lang");
  if(langButton)langButton.addEventListener("click",()=>setTimeout(paint,0));
 }
}
})();