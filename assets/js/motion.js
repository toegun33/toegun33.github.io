(function(){
  var d=document.documentElement;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  d.classList.add('js');
  var sel=['.hero-img','.statement','.tags','.pill','.history','.core h2','.card','.projects h2','.projects .lede','.book',
           '.case h1','.case .meta','.case .scope','.case .desc','.slot','.sect','.band','.figcap'];
  var els=[].slice.call(document.querySelectorAll(sel.join(',')));
  els.forEach(function(el,i){
    el.classList.add('reveal');
    var sib=el.parentNode?[].indexOf.call(el.parentNode.children,el):0;
    el.style.setProperty('--d',Math.min(sib%4,3)*70+'ms');
  });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{rootMargin:'0px 0px -8% 0px',threshold:.06});
  els.forEach(function(el){io.observe(el)});
  // safety: never leave content hidden
  setTimeout(function(){els.forEach(function(el){el.classList.add('in')})},4000);
})();
