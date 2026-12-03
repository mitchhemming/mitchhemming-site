// Analytics: clicks, outbound links and scroll depth (Vercel Web Analytics custom events)
(function(){
  function ev(n,p){try{window.va&&va('event',Object.assign({name:n},p||{}));}catch(_){}}
  function label(el){return ((el.getAttribute('aria-label')||el.textContent||el.value||'').replace(/\s+/g,' ').trim()||el.getAttribute('href')||'unlabelled').slice(0,60);}
  document.addEventListener('click',function(e){
    var el=e.target.closest&&e.target.closest('a,button,summary');if(!el)return;
    var href=el.getAttribute&&el.getAttribute('href');
    if(el.tagName==='SUMMARY'){ev('FAQ opened',{question:label(el)});return;}
    if(href&&/^https?:/i.test(href)&&el.host!==location.host){ev('Outbound click',{label:label(el),url:href.slice(0,120)});return;}
    if(href&&/^(mailto|tel):/i.test(href)){ev('Contact click',{label:label(el),url:href.slice(0,120)});return;}
    var sec=el.closest('section[id],header,footer,nav');
    ev('Click',{label:label(el),section:sec?(sec.id||sec.tagName.toLowerCase()):'page'});
  },true);
  var marks=[25,50,75,100],hit={};
  function sc(){var h=document.documentElement,max=h.scrollHeight-innerHeight;if(max<=0)return;var p=Math.round(scrollY/max*100);
    marks.forEach(function(m){if(p>=m&&!hit[m]){hit[m]=1;ev('Scroll depth',{percent:String(m)});}});}
  addEventListener('scroll',sc,{passive:true});
  var t0=Date.now();[30,60,180].forEach(function(s){setTimeout(function(){if(!document.hidden)ev('Time on page',{seconds:String(s)});},s*1000);});
})();
