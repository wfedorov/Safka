(function(){
  var stage=document.getElementById('pack3d');
  try{var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;600&family=Fira+Sans+Extra+Condensed:ital,wght@0,400;0,600&display=swap';document.head.appendChild(fl);}catch(e){}
  var W=0.95,H=1.65,D=0.64;
  var FIT=0.792; /* общий масштаб модели: пачка целиком помещается между заголовком и вкладками */
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(30,1,0.1,50);
  camera.position.set(0,0.75,5.0); camera.lookAt(0,0.05,0);
  var renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.outputEncoding=THREE.sRGBEncoding;
  stage.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff,0xbfb8aa,0.5));
  var key=new THREE.DirectionalLight(0xfff6e6,0.45); key.position.set(-3,3.5,5); scene.add(key);
  var rim=new THREE.DirectionalLight(0xf0f4ff,0.2); rim.position.set(4,2,-3); scene.add(rim);

  var maxAniso=renderer.capabilities.getMaxAnisotropy();
  function tex(img){var t=new THREE.Texture(img);t.encoding=THREE.sRGBEncoding;t.anisotropy=maxAniso;t.needsUpdate=true;return t;}

  var pack=new THREE.Group(); scene.add(pack);
  var yellow=0xffe323;


  var YEL='#efc13a', INK='#111';
  function wrap(g,text,x,y,maxW,lh){
    var words=text.split(' '),line='';
    for(var i=0;i<words.length;i++){
      var t=line?line+' '+words[i]:words[i];
      if(g.measureText(t).width>maxW&&line){g.fillText(line,x,y);y+=lh;line=words[i];}else line=t;
    }
    if(line){g.fillText(line,x,y);y+=lh;}
    return y;
  }
  function sideCanvas(textOnly){ // узкая грань, как у заказчика: английский текст внизу
    var c=document.createElement('canvas'); c.width=455; c.height=1174;
    var g=c.getContext('2d');
    g.fillStyle=YEL; if(!textOnly)g.fillRect(0,0,455,1174);
    /* складка-ушко: нарисована на грани, поднятых деталей нет */
    g.globalAlpha=textOnly?0:1; g.save(); g.beginPath(); g.moveTo(0,0); g.lineTo(455,0); g.lineTo(237,210); g.closePath(); g.clip();
    var tg=g.createLinearGradient(0,0,455,213); tg.addColorStop(0,'rgba(110,80,0,0.10)'); tg.addColorStop(1,'rgba(255,255,255,0.06)'); g.fillStyle=tg; g.fillRect(0,0,455,213);
    g.restore();
    g.lineCap='round'; g.strokeStyle='rgba(110,80,0,0.22)'; g.lineWidth=3; g.beginPath(); g.moveTo(0,2); g.lineTo(237,210); g.stroke();
    g.strokeStyle='rgba(255,240,150,0.30)'; g.lineWidth=2; g.beginPath(); g.moveTo(0,8); g.lineTo(231,210); g.stroke();
    g.strokeStyle='rgba(110,80,0,0.14)'; g.lineWidth=2; g.beginPath(); g.moveTo(455,2); g.lineTo(237,210); g.stroke();
    g.fillStyle='#16130a'; g.font='700 64px Oswald, sans-serif'; g.textAlign='center'; g.fillText('b',360,92); g.globalAlpha=1;
    g.fillStyle='#16130a'; g.textAlign='left'; g.textBaseline='alphabetic';
    var L=38, MW=455-2*L, y=300, F='"Fira Sans Extra Condensed", "Noto Sans Georgian", "Arial Narrow", sans-serif';
    function para(label,body){
      var lh=24; g.font='400 19px '+F;
      var x=L, words=body.split(' ');
      if(label){ g.font='600 19px '+F; g.fillText(label,L,y); x=L+g.measureText(label).width+6; g.font='400 19px '+F; }
      var line='', first=true, maxW=MW-(label?(x-L):0);
      for(var i=0;i<words.length;i++){
        var t=line?line+' '+words[i]:words[i];
        if(g.measureText(t).width>maxW&&line){ g.fillText(line,first?x:L,y); y+=lh; line=words[i]; first=false; maxW=MW; } else line=t;
      }
      if(line){ g.fillText(line,first?x:L,y); y+=lh; }
      y+=12;
    }
    function para2(){}
    var LG=[
      ['Бульон куриный жидкий Safka стерилизованный охлаждённый, упакован в потребительскую упаковку.','Состав:','питьевая вода, курица, морковь, лук репчатый, соль, перец чёрный горошком.','Дату производства смотрите на упаковке. Срок годности не более 12 месяцев с даты производства. Хранить при температуре от 0 до +25 °C и относительной влажности воздуха не более 75%.'],
      ['Safka сұйық тауық сорпасы, зарарсыздандырылған, салқындатылған, тұтынушылық қаптамаға оралған.','Құрамы:','ауыз су, тауық еті, сәбіз, пияз, тұз, қара бұрыш.','Өндірілген күні қаптамада көрсетілген. Жарамдылық мерзімі өндірілген күннен бастап 12 айдан аспайды. 0-ден +25 °C-қа дейінгі температурада және ауаның салыстырмалы ылғалдылығы 75%-дан аспайтын жағдайда сақтаңыз.'],
      ['Safka-ს თხევადი ქათმის ბულიონი, სტერილიზებული, გაცივებული, შეფუთულია სამომხმარებლო შეფუთვაში.','შემადგენლობა:','სასმელი წყალი, ქათამი, სტაფილო, ხახვი, მარილი, შავი პილპილის მარცვლები.','წარმოების თარიღი იხილეთ შეფუთვაზე. ვარგისიანობის ვადა — წარმოების თარიღიდან არაუმეტეს 12 თვე. შეინახეთ 0-დან +25 °C-მდე ტემპერატურაზე და ჰაერის ფარდობითი ტენიანობა არაუმეტეს 75%.']
    ];
    LG.forEach(function(t){ para('',t[0]); para(t[1],t[2]); para('',t[3]); y+=16; });
    para2('','Бульон куриный жидкий Safka стерилизованный охлаждённый, упакован в потребительскую упаковку.');
    para2('Состав:','питьевая вода, курица, морковь, лук репчатый, соль, перец чёрный горошком.');
    para2('','Дату производства смотрите на упаковке. Срок годности не более 12 месяцев с даты производства. Хранить при температуре от 0 до +25 °C и относительной влажности воздуха не более 75%.');
    return c;
  }
  function topCanvas(){ // верх/низ: плоский запаянный шов по центру
    var c=document.createElement('canvas'); c.width=512; c.height=Math.round(512*D/W); var g=c.getContext('2d');
    g.fillStyle=YEL; g.fillRect(0,0,c.width,c.height);
    return c;
  }
  function earCanvas(mark){ // складка-ушко: тень по левой кромке, диагональ справа, знак «b»
    var c=document.createElement('canvas'); c.width=300; c.height=150; var g=c.getContext('2d');
    g.fillStyle='#f3d21c'; g.fillRect(0,0,300,150);
    var gr=g.createLinearGradient(0,0,300,150); gr.addColorStop(0,'rgba(120,85,0,0.12)'); gr.addColorStop(1,'rgba(255,255,255,0.10)'); g.fillStyle=gr; g.fillRect(0,0,300,150);
    g.save(); g.shadowColor='rgba(60,35,0,0.3)'; g.shadowBlur=26; g.strokeStyle='rgba(120,85,0,0.3)'; g.lineWidth=22; g.lineCap='round';
    g.beginPath(); g.moveTo(10,-4); g.lineTo(168,142); g.stroke(); g.restore();
    g.strokeStyle='rgba(255,235,140,0.35)'; g.lineWidth=5; g.beginPath(); g.moveTo(34,-2); g.lineTo(190,138); g.stroke();
    g.strokeStyle='rgba(110,80,0,0.45)'; g.lineWidth=2; g.beginPath(); g.moveTo(292,6); g.lineTo(190,142); g.stroke();
    if(mark){ g.fillStyle='#16130a'; g.font='700 56px Oswald, sans-serif'; g.textAlign='center'; g.fillText('b',236,64); }
    return c;
  }
  function backCanvas(){ // wide face, 0.95 x 1.65
    var c=document.createElement('canvas'); c.width=768; c.height=1334;
    var g=c.getContext('2d');
    g.fillStyle=YEL; g.fillRect(0,0,768,1334);
    g.fillStyle=INK; g.textAlign='left'; g.textBaseline='alphabetic';
    var L=60, MW=648, y=150;
    function block(h,body){
      g.font='700 28px Oswald, sans-serif'; g.fillText(h,L,y); y+=18;
      g.font='500 25px Manrope, sans-serif'; y=wrap(g,body,L,y+22,MW,34); y+=26;
    }
    block('СОСТАВ','Питьевая вода, мясо курицы, морковь, лук репчатый, соль, перец чёрный горошком. Без консервантов и ароматизаторов.');
    block('ПРИГОТОВЛЕНИЕ','Взболтать перед употреблением. Подогреть до 70 °C. Подавать как напиток или использовать как основу для супов, соусов и каш.');
    block('ХРАНЕНИЕ','Хранить при температуре от 0 до +25 °C. Срок годности 12 месяцев с даты производства, дата указана на упаковке. После вскрытия хранить в холодильнике не более 3 суток.');
    block('ПРОИЗВОДИТЕЛЬ','ООО «Сафка», Самарская область, г. Тольятти. safka.ru');
    // barcode placeholder
    var by=y+8, bh=130, bx=L; g.fillStyle='#fff'; g.fillRect(L,by,300,bh+44);
    g.fillStyle=INK; var seed=7;
    for(var x=L+16;x<L+284;){ seed=(seed*37+11)%97; var w=1+(seed%4); g.fillRect(x,by+14,w,bh); x+=w+1+(seed%3); }
    g.font='500 22px Manrope, sans-serif'; g.textAlign='center'; g.fillText('4 600000 000000',L+150,by+bh+36);
    g.textAlign='left'; g.font='500 21px Manrope, sans-serif';
    wrap(g,'ТР ЕАЭС 051/2021. Упаковка подлежит переработке.',L+330,by+34,MW-330,30);
    return c;
  }
  // ---- бумажная фактура ----
  function rnd(seed){var x=seed;return function(){x=(x*16807)%2147483647;return x/2147483647;};}
  function paperBump(){
    var c=document.createElement('canvas'); c.width=c.height=512; var g=c.getContext('2d'); var r=rnd(12345);
    g.fillStyle='#808080'; g.fillRect(0,0,512,512);
    for(var i=0;i<90000;i++){var v=118+Math.floor(r()*20); g.fillStyle='rgb('+v+','+v+','+v+')'; g.fillRect(r()*512,r()*512,1+r()*1.5,1+r()*1.5);}
    g.lineWidth=1;
    for(var j=0;j<2600;j++){var x=r()*512,y=r()*512,a=r()*6.28,l=4+r()*14,v2=r()<0.5?138:122; g.strokeStyle='rgba('+v2+','+v2+','+v2+',0.55)'; g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l); g.stroke();}
    var t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(2,3); t.anisotropy=maxAniso; return t;
  }
  var BUMP=paperBump();
  /* реальная бумажная фактура из фото: оставляем только мелкое зерно, зеркальный тайлинг без швов */
  (function(){var bi=new Image();bi.onload=function(){
    var S=512,c=document.createElement('canvas');c.width=c.height=S;var g=c.getContext('2d');g.drawImage(bi,0,0,S,S);
    var d=g.getImageData(0,0,S,S),b=document.createElement('canvas');b.width=b.height=S;var bg=b.getContext('2d');bg.filter='blur(5px)';bg.drawImage(c,0,0);
    var bd=bg.getImageData(0,0,S,S),o=g.createImageData(S,S);
    for(var i=0;i<d.data.length;i+=4){var a=d.data[i]*0.3+d.data[i+1]*0.59+d.data[i+2]*0.11,l=bd.data[i]*0.3+bd.data[i+1]*0.59+bd.data[i+2]*0.11,v=Math.max(0,Math.min(255,128+(a-l)*3));o.data[i]=o.data[i+1]=o.data[i+2]=v;o.data[i+3]=255;}
    g.putImageData(o,0,0);BUMP.image=c;BUMP.wrapS=BUMP.wrapT=THREE.MirroredRepeatWrapping;BUMP.repeat.set(3.5,6);BUMP.needsUpdate=true;};
  bi.src='assets/paper-bump.jpg';})();
  // лёгкая «бумажность» поверх рисунка: зерно, волокна, затемнение к рёбрам, глянцевый перелив
  function finish(c,opts){
    opts=opts||{}; var g=c.getContext('2d'), w=c.width, h=c.height, r=rnd(opts.seed||7);
    for(var i=0;i<w*h/22;i++){g.fillStyle=r()<0.5?'rgba(0,0,0,0.012)':'rgba(255,255,255,0.012)'; g.fillRect(r()*w,r()*h,1+r()*1.4,1+r()*1.4);}
    g.lineWidth=1;
    for(var j=0;j<w*h/900;j++){var x=r()*w,y=r()*h,a=r()*6.28,l=5+r()*16; g.strokeStyle=r()<0.5?'rgba(0,0,0,0.02)':'rgba(255,255,255,0.035)'; g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l); g.stroke();}
    var e=Math.round(w*0.035), gr;
    gr=g.createLinearGradient(0,0,e,0); gr.addColorStop(0,'rgba(60,40,0,0.07)'); gr.addColorStop(1,'rgba(60,40,0,0)'); g.fillStyle=gr; g.fillRect(0,0,e,h);
    gr=g.createLinearGradient(w,0,w-e,0); gr.addColorStop(0,'rgba(60,40,0,0.07)'); gr.addColorStop(1,'rgba(60,40,0,0)'); g.fillStyle=gr; g.fillRect(w-e,0,e,h);
    var e2=Math.round(h*0.02);
    gr=g.createLinearGradient(0,0,0,e2); gr.addColorStop(0,'rgba(60,40,0,0.07)'); gr.addColorStop(1,'rgba(60,40,0,0)'); g.fillStyle=gr; g.fillRect(0,0,w,e2);
    gr=g.createLinearGradient(0,h,0,h-e2); gr.addColorStop(0,'rgba(60,40,0,0.07)'); gr.addColorStop(1,'rgba(60,40,0,0)'); g.fillStyle=gr; g.fillRect(0,h-e2,w,e2);
    // мягкий диагональный блик, как на плотном картоне
    gr=g.createLinearGradient(0,0,w,h); gr.addColorStop(0,'rgba(255,255,255,0.07)'); gr.addColorStop(0.5,'rgba(255,255,255,0)'); gr.addColorStop(1,'rgba(0,0,0,0.05)'); g.fillStyle=gr; g.fillRect(0,0,w,h);
    if(opts.seam){ // продольный шов упаковки
      var sw=Math.round(w*0.05); g.fillStyle='rgba(255,255,255,0.10)'; g.fillRect(0,0,sw,h);
      g.strokeStyle='rgba(60,40,0,0.18)'; g.lineWidth=1;
      for(var k=0;k<h;k+=6){g.beginPath(); g.moveTo(0,k); g.lineTo(sw,k); g.stroke();}
      g.fillStyle='rgba(60,40,0,0.22)'; g.fillRect(sw,0,2,h);
    }
    return c;
  }
  function mat(canvasOrColor){
    var o={roughness:0.9,metalness:0.0,bumpMap:BUMP,bumpScale:0.007,clearcoat:0,envMapIntensity:0.2};
    if(typeof canvasOrColor==='number') o.color=canvasOrColor; else o.map=tex(canvasOrColor);
    return new THREE.MeshPhysicalMaterial(o);
  }
  // студийное окружение: мягкие софтбоксы для бликов на лаке и пластике
  (function(){
    var c=document.createElement('canvas'); c.width=1024; c.height=512; var g=c.getContext('2d');
    var gr=g.createLinearGradient(0,0,0,512); gr.addColorStop(0,'#ffffff'); gr.addColorStop(0.55,'#cfd5db'); gr.addColorStop(1,'#8b9097'); g.fillStyle=gr; g.fillRect(0,0,1024,512);
    g.fillStyle='rgba(255,255,255,0.95)'; g.fillRect(120,90,220,150); g.fillRect(640,70,260,120); g.fillStyle='rgba(255,255,255,0.7)'; g.fillRect(420,40,120,200);
    var t=new THREE.CanvasTexture(c); t.mapping=THREE.EquirectangularReflectionMapping; t.encoding=THREE.sRGBEncoding;
    var pm=new THREE.PMREMGenerator(renderer); scene.environment=pm.fromEquirectangular(t).texture; pm.dispose();
  })();
  // скруглённый параллелепипед с лёгким «подушечным» вздутием больших граней (как у налитой пачки)
  function roundedBox(w,h,d,r,bulge){
    var g=new THREE.BoxGeometry(w,h,d,40,64,30), p=g.attributes.position, n=g.attributes.normal;
    var hw=w/2,hh=h/2,hd=d/2, v=new THREE.Vector3(), inner=new THREE.Vector3(), dir=new THREE.Vector3();
    for(var i=0;i<p.count;i++){
      v.set(p.getX(i),p.getY(i),p.getZ(i));
      var nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);
      inner.set(Math.max(-hw+r,Math.min(hw-r,v.x)),Math.max(-hh+r,Math.min(hh-r,v.y)),Math.max(-hd+r,Math.min(hd-r,v.z)));
      dir.subVectors(v,inner); var len=dir.length();
      if(len>1e-6){dir.normalize(); v.copy(inner).addScaledVector(dir,r); nx=dir.x;ny=dir.y;nz=dir.z;}
      // вздутие на лице и спинке
      var bz=(1-Math.pow(v.x/hw,2))*(1-Math.pow(v.y/hh,2)); if(bz<0)bz=0;
      if(Math.abs(n.getZ(i))>0.5) v.z+=Math.sign(n.getZ(i))*bulge*bz;
      p.setXYZ(i,v.x,v.y,v.z); n.setXYZ(i,nx,ny,nz);
    }
    p.needsUpdate=true; n.needsUpdate=true; return g;
  }
  // рифлёный шов (запаянный гребень) — полосы вдоль ширины
  function ridgeTex(w,h,vertical){
    var c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d');
    g.fillStyle='#f0d21a'; g.fillRect(0,0,w,h);
    for(var i=0;i<(vertical?w:h);i+=6){
      g.fillStyle='rgba(70,50,0,0.30)'; if(vertical) g.fillRect(i,0,2,h); else g.fillRect(0,i,w,2);
      g.fillStyle='rgba(255,255,255,0.22)'; if(vertical) g.fillRect(i+3,0,1,h); else g.fillRect(0,i+3,w,1);
    }
    return finish(c,{seed:21});
  }
  var front=new Image();
  front.onload=function(){
    var fc=document.createElement('canvas'); fc.width=front.naturalWidth; fc.height=front.naturalHeight;
    fc.getContext('2d').drawImage(front,0,0); (function(){var g=fc.getContext('2d');g.save();g.globalCompositeOperation='multiply';g.fillStyle='#f5d7ff';g.fillRect(0,0,fc.width,fc.height);g.restore();})();
    finish(fc,{seed:3});
    var frontMat=mat(fc);
    var sideMat=mat(finish(sideCanvas(),{seed:5}));
    var backMat=mat(finish(backCanvas(),{seed:9,seam:true}));
    var plain=mat(finish(topCanvas(),{seed:11}));
    var topMat=mat(finish(topCanvas(),{seed:12}));
    function photoTex(src,m,post){var im=new Image();im.onload=function(){var s2=im;if(post){var cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;var cg=cv.getContext('2d');cg.drawImage(im,0,0);post(cg,cv);s2=cv;}m.map=tex(s2);m.bumpMap=BUMP;m.bumpScale=0.007;m.roughness=0.8;m.color.setRGB(1.0,1.04,1.12);m.needsUpdate=true;};im.src=src;}
    photoTex('assets/pack-top.jpg',topMat);
    photoTex('assets/pack-side.jpg',sideMat,function(g,cv){g.drawImage(sideCanvas(true),0,0,cv.width,cv.height);});
    // box face order: +x,-x,+y,-y,+z,-z
    var body=new THREE.Mesh(roundedBox(W,H,D,0.02,0.004),[sideMat,sideMat,topMat,plain,frontMat,backMat]);
    pack.add(body);
    /* шов сверху и снизу: плоская ступенька, лежащая на передней половине грани */
    [1,-1].forEach(function(s){
      if(s){ return; }
      var fg=new THREE.BoxGeometry(W*1.008,0.022,D*0.38,1,1,1);
      var fm=new THREE.Mesh(fg,plain); fm.position.set(0,s*(H/2+0.008),s*D*0.31); pack.add(fm);
      /* закруглённый валик на заднем крае шва */
      var rg=new THREE.CylinderGeometry(0.012,0.012,W*1.008,20,1); rg.rotateZ(Math.PI/2);
      var rm=new THREE.Mesh(rg,plain); rm.position.set(0,s*(H/2+0.008),s*D*0.12); pack.add(rm);
      /* тёмная складка у края шва */
      var cg=new THREE.BoxGeometry(W*0.975,0.002,0.006);
      var cm=new THREE.Mesh(cg,new THREE.MeshBasicMaterial({color:0x7a5f00,transparent:true,opacity:0.45}));
      cm.position.set(0,s*(H/2+0.001),s*(D*0.12-0.014)); pack.add(cm);
    });
    /* язычки на ушках узких граней */
    [1,-1].forEach(function(sx){
      if(sx){ return; }
      var tg=new THREE.BoxGeometry(0.012,0.27,D*0.17,1,1,1);
      var tm=new THREE.Mesh(tg,plain); tm.position.set(sx*(W/2+0.004),H/2-0.135,sx*D*0.065); pack.add(tm);
    });
    // --- ушки на узких гранях (как у заказчика: треугольная складка вниз) ---
    function ear(sign,top,mark){
      var EW=0.30, EH=0.30, sh=new THREE.Shape();
      var y0=top?0:0, y1=top?-EH:EH;
      sh.moveTo(-EW,0); sh.lineTo(EW,0); sh.lineTo(0.04,y1); sh.lineTo(-EW,0);
      var g=new THREE.ShapeGeometry(sh), p=g.attributes.position, uv=g.attributes.uv;
      for(var i=0;i<p.count;i++){ uv.setXY(i,(p.getX(i)+EW)/(2*EW), top?(1+p.getY(i)/EH):(1-p.getY(i)/EH)); }
      uv.needsUpdate=true;
      var m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex(earCanvas(mark)),roughness:0.9,metalness:0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,polygonOffset:true}));
      m.rotation.y=sign>0?Math.PI/2:-Math.PI/2;
      m.position.set(sign*(W/2+0.003),top?H/2-0.026:-H/2+0.026,0);
      pack.add(m);
    }
    var L=pack.clone(),R=pack.clone(); scene.add(L); scene.add(R); window.__ex=[L,R];
    start();
  };

  var fontsReady=(document.fonts&&document.fonts.load)?Promise.all([document.fonts.load('700 50px Oswald'),document.fonts.load('500 24px Manrope'),document.fonts.load('400 100px "Marck Script"'),document.fonts.load('400 26px "Fira Sans Extra Condensed"'),document.fonts.load('400 26px "Fira Sans Extra Condensed"','әғқңөұүһі'),document.fonts.load('400 19px "Noto Sans Georgian"','ქათამი'),document.fonts.load('600 19px "Noto Sans Georgian"','ქათამი')]).catch(function(){}):Promise.resolve();
  fontsReady.then(function(){front.onerror=function(){front.onerror=null;front.src='assets/pack-front.jpg';};front.src='assets/pack-front.svg';});
  function resize(){
    var w=stage.clientWidth,h=stage.clientHeight; if(!w||!h)return;
    renderer.setSize(w,h,false); camera.aspect=w/h;
    camera.position.z = w/h<0.9 ? 7.6 : 5.0;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize',resize); resize();
  // позы под вкладки: поворот Y, наклон X, масштаб, сдвиг по X
  var POSES=[
    {ry:0,    rx:0.05, s:1.45, y:-0.20, side:0},
    {ry:-0.3, rx:0.03, s:1.9,  y:-0.05, side:0},
    {ry:-1.25,rx:0.05, s:0.9,  y:0,     side:1},
    {ry:6.283,rx:0.30, s:1.7,  y:-0.40, side:0}
  ];
  var OUTV=1,OUTT=1,OUTP=1; var cur={ry:0,rx:0.05,s:1.45,y:-0.20,side:0}, tgt=POSES[0], tiltX=0,tiltY=0,dx=0,dy=0,drag=false,lx=0,ly=0,idle=0;
  var el=renderer.domElement;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var t0=performance.now(),running=true;
  if('IntersectionObserver' in window){new IntersectionObserver(function(en){running=en[0].isIntersecting;}).observe(stage);}
  var intro=reduce?1:0,introT=reduce?1:0;
  if('IntersectionObserver' in window&&!reduce){new IntersectionObserver(function(en){var r=en[0].intersectionRatio;if(r>=0.55){if(!window.__introTm&&!introT)window.__introTm=setTimeout(function(){introT=1;window.__introTm=0;},300);}else if(r<0.05){clearTimeout(window.__introTm);window.__introTm=0;introT=0;}},{threshold:[0,0.05,0.55]}).observe(stage.parentNode);}
  function start(){(function loop(){
    requestAnimationFrame(loop); if(!running)return;
    var t=(performance.now()-t0)/1000, k0=reduce?1:0.07;
    ['ry','rx','s','y','side'].forEach(function(k){cur[k]+=(tgt[k]-cur[k])*k0;});
    var _n=performance.now(),_dt=Math.min(0.05,(_n-(window.__plt||_n))/1000); window.__plt=_n; intro=Math.max(0,Math.min(1,intro+(introT?_dt/1.25:-_dt/0.5))); var ie=intro*intro*intro*(intro*(intro*6-15)+10), iy=0, ir=0;
    var es=renderer.domElement.style; OUTP=Math.max(0,Math.min(1,OUTP+(OUTT>0.5?_dt/1.25:-_dt/0.8))); OUTV=OUTP*OUTP*OUTP*(OUTP*(OUTP*6-15)+10); var ie2=ie*OUTV; es.opacity=ie2; es.visibility=ie2<0.005?'hidden':'visible';
    es.filter=ie2>0.995?'none':'blur('+((1-ie2)*20).toFixed(1)+'px)';
    es.transform=ie2>0.995?'none':'scale('+(0.95+0.05*ie2).toFixed(4)+')';
    var SC=cur.s*FIT; pack.scale.setScalar(SC); pack.rotation.y=cur.ry+ir; pack.rotation.x=cur.rx;
    var bob=reduce?0:Math.sin(t*1.2)*0.04; pack.position.set(0,(cur.y+bob)*FIT+iy,0);
    var ex=window.__ex; if(ex){[[0,1],[1,-1]].forEach(function(p){var g=ex[p[0]],sd=p[1],v=Math.max(0.001,cur.side);
      g.visible=cur.side>0.01; g.scale.setScalar(SC*v); g.position.set(sd*1.5*FIT*cur.side,(cur.y+bob)*FIT+iy,-0.3*cur.side); g.rotation.set(cur.rx,cur.ry+sd*0.45*cur.side,0);});}
    renderer.render(scene,camera);
  })();}
  window.Pack3D={setOut:function(v){OUTT=v>0.999?1:0;},setProgress:function(p){var f=Math.max(0,Math.min(1,p))*(POSES.length-1),i=Math.min(POSES.length-2,Math.floor(f)),u=f-i,a=POSES[i],b=POSES[i+1],e=u*u*(3-2*u);
    tgt={};['ry','rx','s','y','side'].forEach(function(k){tgt[k]=a[k]+(b[k]-a[k])*e;});}};
})();
