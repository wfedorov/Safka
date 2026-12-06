(function(){
var NS='http://www.w3.org/2000/svg',G='#9a9a9a',GR='#87d14a',DK='#222';
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function svg(host,w,h){var s=el('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',preserveAspectRatio:'xMidYMid meet'});host.appendChild(s);return s}
var uid=0;
function fadeMask(s,w,h,id,bottom,sides){
  var d=el('defs',{},s),g=el('linearGradient',{id:id+'g',x1:0,y1:0,x2:0,y2:1},d);
  el('stop',{offset:'0',color:'#fff','stop-color':'#fff'},g);
  el('stop',{offset:(bottom||.45),'stop-color':'#fff'},g);
  el('stop',{offset:'1','stop-color':'#000'},g);
  var m=el('mask',{id:id,maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h},d);
  el('rect',{width:w,height:h,fill:'url(#'+id+'g)'},m);
  return id;
}

/* Неделя: 36 колонок × 7 строк точек, первые 5 «дней» тёмные, последние 2 светлые */
document.querySelectorAll('[data-g=week]').forEach(function(h){
  var W=228,H=70,s=svg(h,W,H),cols=36,rows=7,px=W/cols,py=H/rows;
  for(var c=0;c<cols;c++)for(var r=0;r<rows;r++){
    var day=Math.floor(c/(cols/7)),on=day<5;
    el('circle',{cx:px*(c+.5),cy:py*(r+.5),r:1.5,fill:on?DK:G,opacity:on?1:.45},s);
  }
});
/* Температура: матрица точек, уходит в зелёный к «+25» */
document.querySelectorAll('[data-g=temp]').forEach(function(h){
  var W=228,H=96,s=svg(h,W,H),p=6.4,cols=Math.floor(W/p),rows=Math.floor(H/p);
  for(var c=0;c<cols;c++)for(var r=0;r<rows;r++){
    var t=c/(cols-1),sc=.4+t*1.1;
    var col=t>.62?GR:G;
    var op=(1-r/rows*.55)*(.35+t*.65);
    el('circle',{cx:p*(c+.5),cy:p*(r+.5),r:1.5*Math.min(1,sc),fill:col,opacity:op.toFixed(2)},s);
  }
});
/* Штрихкод */
document.querySelectorAll('[data-g=barcode]').forEach(function(h){
  var W=228,H=64,s=svg(h,W,H);
  var L=[[44,1],[48,3],[52,1],[55,1],[61,2],[65,1],[69,4],[74,1],[79,2],[83,1],[90,1],[93,3],[97,1],[102,2],[106,1],[110,1],[112,4],[121,2],[125,1],[128,1],[132,3],[136,1],[141,2],[145,1],[149,1],[155,2],[158,4],[164,1],[169,1],[172,2],[175,1],[179,3],[184,1],[190,1],[193,2],[196,1],[201,4],[207,1],[211,2],[214,1],[220,1],[223,3],[231,1],[233,2],[238,1],[240,3],[245,2],[248,1]];
  var id='bc'+(uid++);fadeMask(s,W,H,id,.3);
  var g=el('g',{mask:'url(#'+id+')'},s);
  L.forEach(function(l){el('rect',{x:l[0]-32,y:0,width:l[1],height:H,fill:DK},g)});
});
/* Карта России из вертикальных линий */
document.querySelectorAll('[data-g=russia]').forEach(function(h){
  var W=817,H=476,s=svg(h,W,H);
  var P=[[.04,.50],[.07,.38],[.10,.30],[.16,.22],[.22,.17],[.28,.10],[.36,.08],[.44,.12],[.52,.07],[.62,.09],[.72,.06],[.82,.10],[.92,.12],[.98,.20],[.95,.32],[.98,.42],[.93,.55],[.88,.66],[.84,.74],[.80,.62],[.74,.60],[.70,.66],[.62,.62],[.52,.66],[.44,.70],[.36,.66],[.28,.64],[.20,.70],[.14,.66],[.10,.60]].map(function(a){return[a[0]*W,a[1]*H]});
  var d=el('defs',{},s),cp=el('clipPath',{id:'ru'},d);
  el('path',{d:'M'+P.map(function(a){return a.join(' ')}).join('L')+'Z'},cp);
  var id='rm'+(uid++),gid=id+'g',gr=el('linearGradient',{id:gid,x1:0,y1:0,x2:1,y2:0},d);
  el('stop',{offset:0,'stop-color':'#000'},gr);el('stop',{offset:.12,'stop-color':'#fff'},gr);el('stop',{offset:.78,'stop-color':'#fff'},gr);el('stop',{offset:1,'stop-color':'#000'},gr);
  var m=el('mask',{id:id,maskUnits:'userSpaceOnUse',x:0,y:0,width:W,height:H},d);el('rect',{width:W,height:H,fill:'url(#'+gid+')'},m);
  var g=el('g',{'clip-path':'url(#ru)',mask:'url(#'+id+')'},s);
  for(var x=0;x<W;x+=4)el('rect',{x:x,y:0,width:1,height:H,fill:G,opacity:.9},g);
  el('circle',{cx:.17*W,cy:.5*H,r:7,fill:GR},s);
  el('circle',{cx:.17*W,cy:.5*H,r:14,fill:'none',stroke:GR,'stroke-opacity':.5},s);
});
/* Перо из вертикальных линий */
document.querySelectorAll('[data-g=feather]').forEach(function(h){
  var W=661,H=776,s=svg(h,W,H);
  var d=el('defs',{},s),cp=el('clipPath',{id:'fe'},d);
  /* контур пера: острый кончик вверху-справа, закруглённое основание внизу-слева */
  el('path',{d:'M610 20 C520 120 470 260 440 420 C415 560 330 680 120 760 C150 640 140 520 200 380 C270 230 440 100 610 20Z'},cp);
  var gid='fg',gr=el('linearGradient',{id:gid,x1:0,y1:0,x2:0,y2:1},d);
  el('stop',{offset:0,'stop-color':'#000'},gr);el('stop',{offset:.25,'stop-color':'#fff'},gr);el('stop',{offset:.6,'stop-color':'#fff'},gr);el('stop',{offset:1,'stop-color':'#000'},gr);
  var m=el('mask',{id:'fm',maskUnits:'userSpaceOnUse',x:0,y:0,width:W,height:H},d);el('rect',{width:W,height:H,fill:'url(#'+gid+')'},m);
  var g=el('g',{'clip-path':'url(#fe)',mask:'url(#fm)'},s);
  for(var x=0;x<W;x+=4)el('rect',{x:x,y:0,width:1,height:H,fill:G,opacity:.55},g);
  /* стержень */
  el('path',{d:'M610 20 C470 110 300 330 150 760',fill:'none',stroke:G,'stroke-width':1.5,opacity:.8,mask:'url(#fm)'},s);
});

/* Аккордеон */
document.querySelectorAll('.q').forEach(function(q){
  q.querySelector('.q__h').addEventListener('click',function(){
    var o=q.classList.toggle('is-open');
    q.querySelector('.q__h').setAttribute('aria-expanded',o);
  });
});
})();

/* Яндекс.Карта (JS API 3.0) со стилем из customization.json; без ключа остаётся нарисованная подложка */
(function(){
  var key=window.SAFKA_YMAPS_KEY, host=document.getElementById('ymap');
  if(!key||!host)return;
  var s=document.createElement('script');
  s.src='https://api-maps.yandex.ru/v3/?apikey='+encodeURIComponent(key)+'&lang=ru_RU';
  s.onload=function(){
    ymaps3.ready.then(function(){
      return fetch('assets/map-style.json').then(function(r){return r.json()}).then(function(style){
        var pt=[49.3461,53.5303];
        var map=new ymaps3.YMap(host,{location:{center:[pt[0]-0.0326,pt[1]],zoom:14},behaviors:['drag','pinchZoom','dblClick']});
        map.addChild(new ymaps3.YMapDefaultSchemeLayer({customization:style}));
        map.addChild(new ymaps3.YMapDefaultFeaturesLayer({}));
        var el=document.createElement('div');el.className='ymap-pin';el.innerHTML='<img src="assets/logo.svg" alt="Safka">';
        map.addChild(new ymaps3.YMapMarker({coordinates:pt},el));
        host.parentNode.classList.add('is-live');
      });
    }).catch(function(){});
  };
  document.head.appendChild(s);
})();


/* Появление блоков при прокрутке */
(function(){
  if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var groups=[
    '.mission__label, .mission__text',
    '.benefits .card',
    '.sec > h2, .sec h2.h2',
    '.why .t48',
    '.news .t48, .news .n-big, .news .n-row, .news .btn-d',
    '.faq .t48, .faq .t18:not(.q__b *), .faq .q',
    '.c-card, .pin',
    '.foot__in'
  ];
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
  groups.forEach(function(sel){
    [].forEach.call(document.querySelectorAll(sel),function(el,i){
      el.classList.add('rv'); el.style.setProperty('--d',(Math.min(i,5)*0.05).toFixed(2)+'s'); io.observe(el);
    });
  });
})();

/* Появление блока «Продукт» */
(function(){
  var p=document.querySelector('.p3d'); if(!p||!('IntersectionObserver' in window))return;
  p.classList.add('js-rv');
  var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){p.classList.add('in');io.disconnect();}},{threshold:0.35});
  io.observe(p);
})();


/* Векторная графика: встраиваем SVG и рисуем элементы волной */
(function(){
  if(!window.fetch)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var jobs=[['.bento img.map','bars-up'],['.bento img.dots','dots'],['.bento img.b-bar','bars-mid'],['.foot__feather','draw']];
  var io='IntersectionObserver' in window?new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target);}});},{threshold:0.3}):null;
  function prep(svg,k){
    var vb=svg.viewBox.baseVal, W=vb.width||1, H=vb.height||1;
    if(k==='bars-up'||k==='bars-mid'){
      [].forEach.call(svg.querySelectorAll('rect'),function(r){var x=parseFloat(r.getAttribute('x'))||0;r.style.setProperty('--d',((x/W)*1.1).toFixed(2)+'s');});
    }else if(k==='dots'){
      [].forEach.call(svg.querySelectorAll('path'),function(p){var b=p.getBBox();p.style.setProperty('--d',((b.x/W)*0.9+(b.y/H)*0.3).toFixed(2)+'s');});
    }else if(k==='draw'){
      [].slice.call(svg.querySelectorAll('path')).forEach(function(p){
        var parts=p.getAttribute('d').split(/(?=M)/), par=p.parentNode;
        parts.forEach(function(seg){
          if(!seg.trim())return;
          var n=p.cloneNode(false); n.setAttribute('d',seg); n.setAttribute('pathLength','1');
          var m=seg.match(/M\s*([-\d.]+)[ ,]([-\d.]+)/), y=m?parseFloat(m[2]):0;
          n.style.setProperty('--d',(Math.max(0,Math.min(1,(y+120)/780))*1.2).toFixed(2)+'s');
          par.insertBefore(n,p);
        });
        par.removeChild(p);
      });
    }
  }
  jobs.forEach(function(job){
    [].forEach.call(document.querySelectorAll(job[0]),function(img){
      fetch(img.getAttribute('src')).then(function(r){return r.text();}).then(function(txt){
        var t=document.createElement('div'); t.innerHTML=txt.trim(); var svg=t.firstChild;
        if(!svg||svg.nodeName.toLowerCase()!=='svg')return;
        svg.setAttribute('class',img.className+' vg'); svg.setAttribute('data-k',job[1]); svg.setAttribute('aria-hidden','true');
        svg.removeAttribute('width'); svg.removeAttribute('height');
        img.parentNode.replaceChild(svg,img);
        if(reduce||!io)return;
        prep(svg,job[1]); io.observe(svg);
      }).catch(function(){});
    });
  });
})();


/* Прелоадер: логотип пишется от руки (буквы проявляются вслед за пером), затем улетает в шапку */
(function(){
  var root=document.documentElement, pl=document.getElementById('preloader');
  function top(){try{window.scrollTo({top:0,left:0,behavior:'instant'});}catch(e){window.scrollTo(0,0);}}
  function done(){root.classList.remove('preload','pl-wait'); if(pl)pl.classList.add('is-done');}
  if(!pl){done();return;}
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){done();return;}
  top(); window.addEventListener('load',function(){if(root.classList.contains('preload'))top();}); window.addEventListener('pageshow',function(){top();});
  var cv=pl.querySelector('.pl__logo'), hdr=document.querySelector('.header__logo img'), s1=document.querySelector('.slide.is-active');
  if(s1)s1.classList.remove('is-active'); /* слайдер стартует после прелоадера */
  var d0=document.querySelector('.stat__bar button'); if(d0)d0.classList.remove('is-active'); /* полоска стоит, пока идёт анимация */
  function startBar(){if(d0)d0.click();} /* запуск полоски и таймера смены кадра */
  var started=false;
  function fly(){
    if(started)return; started=true;
    var c=cv.getBoundingClientRect(), t=hdr.getBoundingClientRect();
    var k=t.width/c.width, dx=(t.left+t.width/2)-(c.left+c.width/2), dy=(t.top+t.height/2)-(c.top+c.height/2);
    cv.style.transition='translate .85s cubic-bezier(.7,0,.2,1), scale .85s cubic-bezier(.7,0,.2,1)';
    cv.style.translate=dx+'px '+dy+'px'; cv.style.scale=k;
    pl.classList.add('is-out');
    root.classList.remove('preload'); /* запускаются анимации первого экрана */
    if(s1)s1.classList.add('is-active'); /* кадр виден сразу, полоска ждёт конца анимации первого экрана */
    setTimeout(startBar,1600);
    setTimeout(function(){root.classList.remove('pl-wait'); pl.classList.add('is-done');},900);
  }
  function load(src){return new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i);};i.onerror=rej;i.src=src;});}
  var guard=setTimeout(function(){started=true;done(); if(s1)s1.classList.add('is-active'); startBar();},4000); /* если картинки не загрузились — без прелоадера */
  Promise.all([load('assets/logo.svg'),load('assets/logo-time.png')]).then(function(r){
    if(started)return; clearTimeout(guard);
    var W=cv.width, H=cv.height, ctx=cv.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(r[0],0,0,W,H);
    var A8=ctx.getImageData(0,0,W,H).data, n=W*H, A=new Uint8Array(n), T=new Uint8Array(n), i;
    for(i=0;i<n;i++)A[i]=A8[i*4+3];
    var tc=document.createElement('canvas'); tc.width=W; tc.height=H;
    var tx=tc.getContext('2d'); tx.drawImage(r[1],0,0,W,H); var td=tx.getImageData(0,0,W,H).data;
    for(i=0;i<n;i++)T[i]=td[i*4];
    var out=ctx.createImageData(W,H), od=out.data, SOFT=7, DUR=1900, t0=null;
    ctx.clearRect(0,0,W,H);
    function frame(ts){
      if(t0===null)t0=ts;
      var q=Math.min(1,(ts-t0)/DUR), p=0.5-0.5*Math.cos(Math.PI*q), cut=p*(254+SOFT);
      for(var j=0;j<n;j++){var d=cut-T[j]; od[j*4+3]=d<=0?0:(d>=SOFT?A[j]:(A[j]*d/SOFT)|0);}
      ctx.putImageData(out,0,0);
      if(q<1)requestAnimationFrame(frame); else setTimeout(fly,250);
    }
    requestAnimationFrame(frame);
  }).catch(function(){started=true;done();});
})();

/* Тег первого экрана следует за активным слайдом */
(function(){
  var tg=[].slice.call(document.querySelectorAll('.slider__tag .tg')), sl=[].slice.call(document.querySelectorAll('.slide'));
  if(!tg.length||!sl.length)return;
  function sync(){var i=0; sl.forEach(function(s,k){if(s.classList.contains('is-active'))i=k;}); tg.forEach(function(t,k){t.classList.toggle('is-active',k===i);});}
  sl.forEach(function(s){new MutationObserver(sync).observe(s,{attributes:true,attributeFilter:['class']});}); sync();
})();
