/* 홈과 work 목록의 윙키 카드.
   Framer가 화면을 다시 그려도 유지되도록 카드 제목으로 찾아 링크, 이미지, 표시를 붙인다.
   사례를 더하려면 CASES에 한 줄을 더한다. 되돌리려면 홈과 work의 script 태그만 지우면 된다. */
(function(){
  var CASES=[
    {id:'class',find:/윙키\s*내\s*수업/,to:'/wingkey-class/',img:'/wingkey-class/img/cover.jpg',at:'85%'},
    {id:'match',find:/윙키\s*빠른매칭/,to:'/wingkey-match/'},
    {id:'referral',title:'윙키 친구추천 현황 개선',to:'/wingkey-referral/',img:'/wingkey-referral/img/cover.jpg',at:'98%'},
    {id:'style',title:'윙키 디자인 스타일 개편',to:'/wingkey-style/',img:'/wingkey-style/img/cover.jpg',at:'95%'}
  ];
  var css='a[data-wk]{cursor:pointer}'+
    'a[data-wk] [data-framer-name="Wrap"]::after{content:"윙키 사례 · 총 '+CASES.length+'개";position:absolute;z-index:3;top:16px;left:16px;'+
    'padding:8px 16px;border-radius:999px;background:#1a1a1a;color:#fff;font:600 15px/1.4 "Spoqa Han Sans Neo Regular","Apple SD Gothic Neo","Noto Sans KR",sans-serif;pointer-events:none}';
  /* 복제한 순간의 등장 효과(투명, 이동)가 굳지 않게 한다. */
  css+='[data-wk-added],[data-wk-added] [class*="-container"]:has(>a){opacity:1!important;transform:none!important}';
  CASES.forEach(function(c){if(c.img)css+='a[data-wk="'+c.id+'"] [data-framer-name="Image"]{background:url('+c.img+') '+c.at+' 50%/cover no-repeat}'+
    'a[data-wk="'+c.id+'"] [data-framer-name="Image"]>*{visibility:hidden}'});
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function set(a,c){
    if(a.getAttribute('data-wk')!==c.id)a.setAttribute('data-wk',c.id);
    if(a.getAttribute('href')!==c.to)a.setAttribute('href',c.to);
  }
  function apply(){
    CASES.forEach(function(c){
      if(!c.find)return;
      document.querySelectorAll('a[name="Project Card"],a[data-wk]').forEach(function(a){
        if(!a.closest('[data-wk-added]')&&c.find.test(a.textContent))set(a,c)});
    });
    var keep=[];
    /* Framer에 없는 사례는 바로 앞 카드를 복제해 뒤에 놓는다. */
    document.querySelectorAll('a[data-wk="match"]').forEach(function(m){
      if(m.closest('[data-wk-added]'))return;
      var src=item(m);if(!src)return;
      var after=src,sig=src.className+'|'+m.className;  /* PC와 모바일에서 카드 모양이 달라지면 다시 복제한다 */
      CASES.forEach(function(c){
        if(c.find)return;
        var n=after.nextElementSibling;
        if(!(n&&n.getAttribute('data-wk-added')===c.id&&n.getAttribute('data-wk-sig')===sig)){
          n=src.cloneNode(true);n.setAttribute('data-wk-sig',sig);n.setAttribute('data-wk-added',c.id);
          n.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id')});
          var h=n.querySelector('h3');if(h)h.textContent=c.title;
          n.querySelectorAll('[data-framer-name="Image"] img').forEach(function(i){i.remove()});
          after.parentNode.insertBefore(n,after.nextSibling);
        }
        set(n.querySelector('a'),c);keep.push(n);after=n;
      });
    });
    /* 화면 폭이 바뀌어 원래 카드가 다시 그려지면 남은 복제본을 지운다. */
    document.querySelectorAll('[data-wk-added]').forEach(function(n){if(keep.indexOf(n)<0)n.remove()});
  }
  /* 카드 하나를 감싼 목록 칸: 형제로 다른 프로젝트 카드가 있는 가장 가까운 조상 */
  function item(a){
    for(var e=a;e.parentElement&&e.id!=='main';e=e.parentElement)
      if(e.parentElement.querySelectorAll('a[name="Project Card"]').length>1)return e;
    return null;
  }
  var wait=0;
  function later(){if(!wait)wait=setTimeout(function(){wait=0;apply()},60)}
  addEventListener('load',function(){
    setTimeout(function(){apply();
      new MutationObserver(later).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href','class']});
    },300);
  });
  /* Framer의 클릭 처리보다 먼저 이동한다. */
  addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    if(!a.hasAttribute('data-wk'))apply();
    var c=CASES.filter(function(c){return c.id===a.getAttribute('data-wk')})[0];if(!c)return;
    set(a,c);e.stopImmediatePropagation();
    if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();location.assign(c.to);
  },true);
})();
