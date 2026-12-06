(function () {
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var stats = [].slice.call(document.querySelectorAll('.stat__item'));
  var dots = [].slice.call(document.querySelectorAll('.stat__bar button'));
  var DUR = 6000, cur = 0, timer;
  document.querySelector('.stat__bar').style.setProperty('--dur', DUR / 1000 + 's');

  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === cur); });
    document.querySelector('.slider').classList.toggle('no-ruler-h', cur === 2);
    stats.forEach(function (s, k) { s.classList.toggle('is-active', k === cur); });
    dots.forEach(function (d, k) {
      d.classList.remove('is-active', 'is-done');
      if (k < cur) d.classList.add('is-done');
    });
    void dots[cur].offsetWidth;
    dots[cur].classList.add('is-active');
    clearTimeout(timer);
    timer = setTimeout(function () { go(cur + 1); }, DUR);
  }
  dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
  go(0);
})();


(function () {
  var cards = document.querySelectorAll('.card');
  function pos(card, e) {
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
  [].forEach.call(cards, function (card) {
    card.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      card.classList.add('no-move');
      pos(card, e);
      setTimeout(function () { card.classList.remove('no-move'); }, 80);
    });
    card.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') pos(card, e); });
  });
})();

(function(){
  var wrap=document.getElementById('p3dWrap'),root=document.getElementById('p3d'); if(!wrap)return;
  var tabs=[].slice.call(root.querySelectorAll('.p3d__tab')),box=root.querySelector('.p3d__text'),
      as=root.querySelector('.p3d__aside'),ab=as.querySelector('b'),asp=as.querySelector('span'),ti=root.querySelector('.p3d__title'),de=root.querySelector('.p3d__desc'),cur=-1,NB=' ';
  var AS=[['100%','органический'],['98%','усвояемость коллагена'],['12','месяцев срок годности'],['1:00','до готовности']];
  var D=[
    ['Органический'+NB+'продукт','100%'+NB+'органический продукт: простой, честный состав, который подходит для'+NB+'ежедневного рациона.'],
    ['Усваивается'+NB+'на'+NB+'98%','Коллаген в'+NB+'составе усваивается на'+NB+'98%: бульон работает как'+NB+'полезная часть рациона.'],
    ['Всегда'+NB+'под рукой','Тетрапак хранится долго: пачка ждёт своего часа и'+NB+'не'+NB+'требует холодильника.'],
    ['Готово'+NB+'за'+NB+'минуту','Откройте пачку, прогрейте бульон и'+NB+'получите основу для'+NB+'любимых блюд.']];
  var baseH=0;function base(){if(!root.style.height)baseH=root.offsetHeight;return baseH||root.offsetHeight;}
  function range(){var r=wrap.getBoundingClientRect(),m=wrap.offsetHeight-base();return {top:window.scrollY+r.top,m:m};}
  function upd(){
    var r=range(),p=Math.max(0,Math.min(1,(window.scrollY-r.top+parseFloat(getComputedStyle(root).top||0))/r.m));
    var f=p*tabs.length,i=Math.min(tabs.length-1,Math.floor(f));
    tabs.forEach(function(t,k){var w=k<i?1:k===i?f-i:0;t.querySelector('i').style.width=(w*100)+'%';t.classList.toggle('is-active',k===i);});
    if(i!==cur){cur=i;box.classList.add('is-out');as.classList.add('is-out');setTimeout(function(){if(cur===i){ab.textContent=AS[i][0];asp.textContent=AS[i][1];as.classList.remove('is-out');ti.textContent=D[i][0];de.textContent=D[i][1];box.classList.remove('is-out');}},200);}
    var u=f-i;
    if(i===1)ab.textContent=Math.round(98*Math.min(1,u*1.6))+'%';
    if(i===2)ab.textContent=Math.round(12*Math.min(1,u*1.6));
    if(i===3){var sec=Math.round(60*(1-Math.min(1,u*1.2)));ab.textContent=Math.floor(sec/60)+':'+('0'+sec%60).slice(-2);}
    if(window.Pack3D){Pack3D.setProgress(Math.max(0,Math.min(1,(f-.5)/(tabs.length-1))));if(Pack3D.setOut)Pack3D.setOut(1-Math.max(0,Math.min(1,(f-(tabs.length-.3))/.3)));}
    /* в конце экран схлопывается: пустая середина уходит, следующий блок поднимается */
    var e=Math.max(0,Math.min(1,(f-(tabs.length-.3))/.3)); root.style.setProperty('--e',e.toFixed(3));root.style.setProperty('--H0',base()+'px');
    if(e>0){var H0=base(),h2=root.querySelector('.h2'),tb=root.querySelector('.p3d__tabs'),cs=getComputedStyle(root),
      hf=Math.min(H0,Math.round(h2.offsetHeight+tb.offsetHeight+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+window.innerWidth*0.07)),
      ee=e*e*(3-2*e),h=Math.round(H0-ee*(H0-hf));
      root.style.height=h+'px';root.style.setProperty('--hh',h+'px'); wrap.style.marginBottom=-(H0-h)+'px';}
    else if(root.style.height){root.style.height='';root.style.removeProperty('--hh');wrap.style.marginBottom='';}
  }
  tabs.forEach(function(t,k){t.addEventListener('click',function(){var r=range();window.scrollTo({top:r.top-parseFloat(getComputedStyle(root).top||0)+r.m*(k+.5)/tabs.length,behavior:'smooth'});});});
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
  var tries=0;(function w(){if(window.Pack3D||tries++>50)upd();else setTimeout(w,100);})();
})();

/* Масштаб декора первого экрана: холст 1920px подгоняется под ширину слайдера */
(function(){
  var sl=document.querySelector('.slider'); if(!sl)return;
  function fit(){
    var root=document.documentElement.style;
    root.setProperty('--sx', (sl.offsetWidth/1920).toFixed(4));
    root.setProperty('--sy', (sl.offsetHeight/780).toFixed(4));
    placeFocus();
  }
  /* рамка объекта считается в координатах фото (cover, по центру), поэтому всегда обрамляет объект */
  function placeFocus(){
    var IW=2576, IH=1438, sw=sl.offsetWidth, sh=sl.offsetHeight;
    var k=Math.max(sw/IW, sh/IH), ox=(sw-IW*k)/2, oy=(sh-IH*k)/2;
    var q=sw/1888; /* длины линий в макете заданы для ширины 1888 */
    [].forEach.call(sl.querySelectorAll('.focus'), function(f){
      var b=f.getAttribute('data-box').split(',').map(parseFloat);
      var L=ox+IW*k*b[0]/100, T=oy+IH*k*b[1]/100, W=IW*k*b[2]/100, H=IH*k*b[3]/100;
      f.style.left=L+'px'; f.style.top=T+'px'; f.style.width=W+'px'; f.style.height=H+'px';
      function q1(s){return f.querySelector(s);}
      /* вертикали — по краям рамки, на всю высоту слайда */
      [['.fv-l',0],['.fv-r',W]].forEach(function(p){
        var e=q1(p[0]); e.style.left=p[1]+'px'; e.style.top=(-T)+'px'; e.style.height=sh+'px';
      });
      var xv=q1('.fv-x'), dx=parseFloat(f.getAttribute('data-xv'));
      if(xv){ if(isNaN(dx)){ xv.style.display='none'; } else { xv.style.left=(dx*q)+'px'; xv.style.top=(-T)+'px'; xv.style.height=sh+'px'; } }
      /* горизонтали — по верху и низу рамки с выступами влево и вправо */
      [['.fh-t','data-top',0],['.fh-b','data-bot',H]].forEach(function(p){
        var e=q1(p[0]), v=f.getAttribute(p[1]); e.style.top=p[2]+'px';
        if(v==='full'){
          e.style.left=(-L)+'px'; e.style.width=sw+'px';
          /* линия плавно уходит в прозрачность не доходя до головы на фото (координаты маски — от левого края самой линии) */
          var fd=f.getAttribute('data-fade');
          if(fd){
            var z=fd.split(',').map(parseFloat);
            var x0=(ox+IW*k*z[0]/100), x1=(ox+IW*k*z[1]/100);
            var m='linear-gradient(90deg,#000 0,#000 '+x0+'px,transparent '+x1+'px)';
            e.style.webkitMaskImage=m; e.style.maskImage=m;
          }
        }
        else { var a=v.split(',').map(parseFloat); e.style.left=(-a[0]*q)+'px'; e.style.width=(W+(a[0]+a[1])*q)+'px'; }
      });
    });
  }
  fit();
  window.addEventListener('resize',fit);
})();
