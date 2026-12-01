"use strict";
// 🛋️ 비오르 59A 홈스타일링 위시리스트 카드: 개인 탭에서만 보여준다.
// 개인 취향 기록이라, 가족 공유 키(fam_)로 연 화면과 연결 전 화면에서는 숨긴다(pickle-office.js와 같은 규칙).
// 접었다 편 상태는 기기별로 기억해서 다시 열어도 그대로 두고, 기본값은 펼친 상태다.
(()=>{
const el=document.getElementById("wishlist");
if(!el)return;
const det=document.getElementById("wl-det");
const STORE="subin-assistant-wishlist-open-v1";

if(det){
  try{if(localStorage.getItem(STORE)==="0")det.open=false}catch(e){}
  det.addEventListener("toggle",()=>{try{localStorage.setItem(STORE,det.open?"1":"0")}catch(e){}});
}

function mayShow(){
  const key=typeof getApiKey==="function"?getApiKey():"";
  if(!key||key.startsWith("fam_"))return false;
  return !(window.SUBIN_LOCK&&window.SUBIN_LOCK.locked);
}
function sync(){el.hidden=!(mayShow()&&document.body.dataset.tab==="personal")}
sync();
// app-render.js의 render()가 body[data-tab]을 바꿀 때마다, lock.js가 class를 바꿀 때마다 다시 판단한다.
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["data-tab","class"]});
// 연결 키를 나중에 넣는 경우(연결 화면에서 저장)에도 한 번 더 확인한다.
setTimeout(sync,1200);
})();
