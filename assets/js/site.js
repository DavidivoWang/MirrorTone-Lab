(()=>{
  'use strict';
  const questions=[["系統能做到什麼？", "在指定條件下觀察系統的認知與執行能力，另行確認授權、證據與驗收範圍。", "CAPABILITY / 能力"], ["誰授權它採取行動？", "確認行動的授權來源、範圍與有效時間；可行性不會自動擴張權限。", "AUTHORITY / 授權"], ["憑什麼相信這個判斷？", "區分來源、主張與驗證結果，確認資料是否適用於當前判斷。", "EVIDENCE / 證據"], ["錯誤發生後如何修復？", "辨識失效影響範圍，修正受影響的結果，並讀回修復後的實際狀態。", "ROLLBACK / 回退"], ["由誰確認任務完成？", "依原始目標核對實際成果、適用驗收條件與完成證據。", "COMPLETION / 完成"]];
  const tabs=[...document.querySelectorAll('.principle-tab')];
  const panel=document.getElementById('principlePanel');
  const panelTitle=document.getElementById('panelTitle');
  const panelDescription=document.getElementById('panelDescription');
  const panelEnglish=document.getElementById('panelEnglish');
  const panelNumber=document.getElementById('panelNumber');
  function selectQuestion(index,moveFocus=false){
    if(!questions[index])return;
    tabs.forEach((tab,i)=>{
      const selected=i===index;
      tab.classList.toggle('active',selected);
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex=selected?0:-1;
    });
    panelTitle.textContent=questions[index][0];
    panelDescription.textContent=questions[index][1];
    panelEnglish.textContent=questions[index][2];
    panelNumber.textContent=String(index+1).padStart(2,'0')+' / 05';
    panel.setAttribute('aria-labelledby','tab-'+index);
    if(moveFocus)tabs[index].focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>selectQuestion(i));
    tab.addEventListener('keydown',event=>{
      let next=i;
      if(event.key==='ArrowRight')next=(i+1)%tabs.length;
      else if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=tabs.length-1;
      else return;
      event.preventDefault();
      selectQuestion(next,true);
    });
  });
  const menu=document.getElementById('nav');
  const toggle=document.getElementById('menuToggle');
  const openLabel='開啟選單',closeLabel='關閉選單';
  const setMenuState=(open)=>{
    if(!menu||!toggle)return;
    menu.classList.toggle('open',open);
    document.body.classList.toggle('menu-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?closeLabel:openLabel);
  };
  const closeMenu=()=>setMenuState(false);
  if(menu&&toggle){
    toggle.addEventListener('click',()=>setMenuState(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
    window.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
    window.addEventListener('resize',()=>{if(window.innerWidth>860)closeMenu();},{passive:true});
  }
  let queued=false;
  function scrollUpdate(){
    queued=false;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const progress=document.getElementById('readProgress');
    const header=document.getElementById('siteHeader');
    if(progress)progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
    if(header)header.classList.toggle('scrolled',window.scrollY>26);
  }
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(scrollUpdate);}},{passive:true});
  scrollUpdate();
})();