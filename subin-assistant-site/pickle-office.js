"use strict";
// 🧩 피클 비서실 카드: 사이트를 열었을 때 처음 보이는 화면(부동산 탭) 맨 위에만 보여준다.
// 개인 일정·세무·건강검진이 담겨 있어서, 가족 공유 키(fam_)로 연 화면과 연결 전 화면에서는 숨긴다.
// D-day는 열 때마다 오늘 날짜로 다시 계산해서 카드가 낡지 않게 한다.
(()=>{
const el=document.getElementById("pickle-office");
if(!el)return;
const seoulToday=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const daysBetween=(from,to)=>Math.round((new Date(to+"T12:00:00+09:00")-new Date(from+"T12:00:00+09:00"))/86400000);

// 건강검진 D-day — 날짜가 지나면 배지만 감춘다(카드 내용은 그대로).
const exam="2026-12-07";
function paintDday(){
  const pill=document.getElementById("po-dday");
  if(!pill)return;
  const n=daysBetween(seoulToday(),exam);
  if(n>0){pill.hidden=false;pill.textContent="D-"+n;pill.title="미래의료재단 위·대장내시경까지 "+n+"일"}
  else if(n===0){pill.hidden=false;pill.textContent="오늘";pill.title="미래의료재단 위·대장내시경 당일"}
  else pill.hidden=true;
}

function mayShow(){
  const key=typeof getApiKey==="function"?getApiKey():"";
  return !!key&&!key.startsWith("fam_");
}
function sync(){
  el.hidden=!(mayShow()&&document.body.dataset.tab==="realestate");
}
paintDday();
sync();
// app-render.js의 render()가 body[data-tab]을 바꿀 때마다 다시 판단한다.
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["data-tab","class"]});
// 연결 키를 나중에 넣는 경우(연결 화면에서 저장)에도 한 번 더 확인한다.
setTimeout(sync,1200);
})();
