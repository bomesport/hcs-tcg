/* Booster 3D partagé par l'accueil (nui/accueil.html) et l'ouverture (nui/ouverture.html) :
   même modèle, mêmes lumières, même mouvement, pour passer de l'un à l'autre sans coupure. */
function u8(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
var RATES=[[60,25,10,4,1],[0,60,28,10,2]],RARN=['COMMUNE','PEU COMMUNE','TRÈS RARE','LÉGENDAIRE','MYTHIQUE'],RARC=['#aeb4bc','#5b9bff','#F23220','#D4AF37','#fff1c9'];
function packGeo(T,d){var pos=new Float32Array(u8(d.P)),nr=new Int8Array(u8(d.N)),idx=d.u32?new Uint32Array(u8(d.I)):new Uint16Array(u8(d.I));
 var n=pos.length/3,nf=new Float32Array(n*3),uv=new Float32Array(n*2),x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,i;
 for(i=0;i<n;i++){var x=pos[i*3],y=pos[i*3+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 for(i=0;i<n;i++){var a=nr[i*3]/127,b=nr[i*3+1]/127,c=nr[i*3+2]/127,l=Math.hypot(a,b,c)||1;nf[i*3]=a/l;nf[i*3+1]=b/l;nf[i*3+2]=c/l;
  var u=(pos[i*3]-x0)/(x1-x0);if(pos[i*3+2]<0)u=1-u;uv[i*2]=u;uv[i*2+1]=(pos[i*3+1]-y0)/(y1-y0)}
 var fr=[],bk=[];for(i=0;i<idx.length;i+=3){var p=idx[i],q=idx[i+1],r=idx[i+2];((pos[p*3+2]+pos[q*3+2]+pos[r*3+2])>=0?fr:bk).push(p,q,r)}
 var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nf,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));
 g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(fr.concat(bk)):new Uint16Array(fr.concat(bk)),1));g.addGroup(0,fr.length,0);g.addGroup(fr.length,bk.length,1);return g}

function boxGeo(T,d){var pos=new Float32Array(u8(d.P)),nr=new Int8Array(u8(d.N)),idx=d.u32?new Uint32Array(u8(d.I)):new Uint16Array(u8(d.I));
 var n=pos.length/3,nf=new Float32Array(n*3),uv=new Float32Array(n*2),mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9],i,k;
 for(i=0;i<n;i++)for(k=0;k<3;k++){mn[k]=Math.min(mn[k],pos[i*3+k]);mx[k]=Math.max(mx[k],pos[i*3+k])}
 function nm(i,k){return (pos[i*3+k]-mn[k])/(mx[k]-mn[k])}
 for(i=0;i<n;i++){var a=nr[i*3]/127,b=nr[i*3+1]/127,c=nr[i*3+2]/127,l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;nf[i*3]=a;nf[i*3+1]=b;nf[i*3+2]=c;
  var A=Math.abs(a),B=Math.abs(b),C=Math.abs(c);if(A>=B&&A>=C){uv[i*2]=a>0?1-nm(i,2):nm(i,2);uv[i*2+1]=nm(i,1)}else if(C>=A&&C>=B){uv[i*2]=c>0?nm(i,0):1-nm(i,0);uv[i*2+1]=nm(i,1)}else{uv[i*2]=nm(i,0);uv[i*2+1]=nm(i,2)}}
 var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nf,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(new T.BufferAttribute(idx,1));return g}
function loadImg(src,cb){var im=new Image();im.onload=function(){cb(im)};im.src=src}
function avgCol(im){var c=document.createElement('canvas');c.width=c.height=16;var x=c.getContext('2d');x.drawImage(im,im.width*.15,im.height*.2,im.width*.7,im.height*.6,0,0,16,16);var d=x.getImageData(0,0,16,16).data,r=0,g=0,b=0;for(var i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}var n=d.length/4;return [r/n,g/n,b/n]}
function shade(c,k){return 'rgb('+c.map(function(v){return Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))))}).join(',')+')'}
function drawBackCanvas(bc,s,col,logo){var x=bc.getContext('2d'),W=bc.width,H=bc.height,lum=(col[0]*.3+col[1]*.59+col[2]*.11)/255,dark=lum<.45;
 var gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,shade(col,dark?.08:.25));gr.addColorStop(.5,shade(col,dark?-.15:0));gr.addColorStop(1,shade(col,dark?-.45:-.18));x.fillStyle=gr;x.fillRect(0,0,W,H);
 var ink=dark?'#f3efe4':'#1a1016',sub=dark?'rgba(243,239,228,.65)':'rgba(26,16,22,.65)',band=dark?'rgba(255,255,255,.07)':'rgba(0,0,0,.07)';
 for(var yy=0;yy<34;yy+=5){x.fillStyle=yy%10?'rgba(255,255,255,.12)':'rgba(0,0,0,.12)';x.fillRect(0,yy,W,2);x.fillRect(0,H-yy-2,W,2)}
 x.setLineDash([10,8]);x.strokeStyle=sub;x.lineWidth=2;x.beginPath();x.moveTo(20,110);x.lineTo(W-20,110);x.stroke();x.setLineDash([]);
 x.fillStyle='#14101a';x.beginPath();if(x.roundRect)x.roundRect(52,92,150,36,18);else x.rect(52,92,150,36);x.fill();x.fillStyle='#ff9ad5';x.font='bold 22px "Bebas Neue",Impact,sans-serif';x.textAlign='center';x.fillText('GLISSE  ›››',127,118);
 x.fillStyle=ink;x.font='bold 96px "Bebas Neue",Impact,sans-serif';x.fillText('HCS TCG',W/2,230);
 x.font='600 26px "Barlow Condensed",sans-serif';x.fillStyle=sub;x.fillText(s.name.toUpperCase()+' · BOOSTER 5 CARTES',W/2,268);
 x.font='bold 20px "Barlow Condensed",sans-serif';x.fillStyle=sub;x.textAlign='right';x.fillText('CARTES 1-4',W-170,312);x.fillText('5ᵉ CARTE',W-62,312);
 for(var r=4;r>=0;r--){var y2=330+(4-r)*62;x.fillStyle=band;x.fillRect(60,y2,W-120,52);
  x.save();x.translate(88,y2+26);x.rotate(Math.PI/4);x.fillStyle=RARC[r];x.fillRect(-9,-9,18,18);x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=2;x.strokeRect(-9,-9,18,18);x.restore();
  x.textAlign='left';x.fillStyle=ink;x.font='bold 30px "Bebas Neue",Impact,sans-serif';x.fillText(RARN[r],112,y2+37);
  x.textAlign='right';x.font='bold 28px "Bebas Neue",Impact,sans-serif';x.fillText(RATES[0][r]+' %',W-170,y2+37);x.fillText(RATES[1][r]?RATES[1][r]+' %':'—',W-62,y2+37)}
 x.textAlign='center';x.font='600 18px "Barlow Condensed",sans-serif';x.fillStyle=sub;x.fillText('5ᵉ carte garantie Peu commune ou mieux · taux indicatifs',W/2,660);
 var bx0=120,seed=s.n*977;x.fillStyle=ink;for(var b=0;b<90;b++){seed=(seed*9301+49297)%233280;var w=1+Math.floor(seed/233280*4);if(b%2===0)x.fillRect(bx0,690,w*2,80);bx0+=w*2+2;if(bx0>W-120)break}
 x.font='600 18px "Barlow Condensed",sans-serif';x.fillText('3 760'+s.n+'12 · BoM TCG · '+(1000+s.n*137),W/2,796);
 if(logo){var lw=104,lh=lw*logo.height/logo.width;if(!dark)x.filter='invert(1)';x.drawImage(logo,W/2-lw/2,822,lw,Math.min(lh,120));x.filter='none'}}
function backTex(T,s,src){var bc=document.createElement('canvas');bc.width=608;bc.height=960;var tx=new T.CanvasTexture(bc);tx.colorSpace=T.SRGBColorSpace;
 loadImg(src,function(im){var col=avgCol(im);loadImg('../img/bom-white.png',function(lg){drawBackCanvas(bc,s,col,lg);tx.needsUpdate=true})});return tx}
/* images des boosters : une texture par série, sinon celle du TCG 02 recolorée avec le nom de la série */
function packTex(s){var HD={1:1,2:1,4:1,5:1,6:1,7:1},HUE={5:150,3:-40};
 if(HD[s.n])return Promise.resolve('tx'+s.n+'.jpg');
 return new Promise(function(res){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.filter='hue-rotate('+(HUE[s.n]||90)+'deg) saturate(1.2)';x.drawImage(im,0,0);x.filter='none';
  x.fillStyle='rgba(0,0,0,.55)';var h=c.height*.09;x.fillRect(0,c.height*.8,c.width,h);x.fillStyle='#fff';x.textAlign='center';x.font='bold '+Math.round(h*.8)+'px "Bebas Neue",Impact,sans-serif';x.fillText(String(s.name).toUpperCase(),c.width/2,c.height*.8+h*.8);
  res(c.toDataURL('image/webp',.9))};im.onerror=function(){res('pk4.webp')};im.src='pk4.webp'})}
/* o : {cv, geo, series(), cur(), tex{n:url}, layout() -> {W,h,cy}, zone, busy(), snd(k), backs, fps, dpr}
   zone = hauteur du dessin en nombre de boosters ; h = hauteur du booster en pixels */
function Pack3D(T,o){
 var CAMZ=1.7/(2*Math.tan(15*Math.PI/180)),ZN=o.zone||1.7,snd=o.snd||function(){},busy=o.busy||function(){return false};
 var g=packGeo(T,o.geo),cv=o.cv,R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'}),PR=Math.min(o.dpr||2,window.devicePixelRatio||1);
 R.setPixelRatio(PR);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 var S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,30);cam.position.set(0,0,CAMZ);
 var es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(5,32,16),new T.MeshBasicMaterial({color:0x0a0b10,side:T.BackSide})));
 function panel(w,h,col,x,y,z){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col,side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}
 panel(3,1.2,0xffffff,0,3,2);panel(1.2,3,0xffd27a,-3.2,0,1.2);panel(1,3,0x6aa0ff,3.2,.4,1);panel(2,.5,0xffffff,0,-2.5,3);panel(3,1,0xffffff,0,0,-4);
 S.environment=new T.PMREMGenerator(R).fromScene(es,.03).texture;
 S.add(new T.AmbientLight(0xffffff,.35));var key=new T.DirectionalLight(0xffffff,1.3);key.position.set(1.5,2,3);S.add(key);var rim=new T.DirectionalLight(0xffffff,.8);rim.position.set(-1,1,-3);S.add(rim);
 var gl=new T.PointLight(0xffd27a,6,6);S.add(gl);
 var TL=new T.TextureLoader(),TX={},BK={},PK=[],SIG='';
 function mkMat(map,c){return new T.MeshPhysicalMaterial({map:map||null,color:c||0xffffff,metalness:.35,roughness:.32,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.15})}
 function tex(s,cb){if(TX[s.n]){if(cb)cb();return TX[s.n]}var tx=TX[s.n]=TL.load(o.tex[s.n],function(){try{R.initTexture(tx)}catch(e){}if(cb)cb()},undefined,cb);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return tx}
 function build(){var L=o.series(),c=o.cur();SIG=L.map(function(s){return s.n}).join();PK.forEach(function(p){S.remove(p.grp);p.mf.dispose();p.mb.dispose()});
  PK=L.map(function(s,i){if(o.backs&&!BK[s.n])BK[s.n]=backTex(T,s,o.tex[s.n]);
   var mf=mkMat(tex(s)),mb=o.backs?mkMat(BK[s.n]):mkMat(null,0x1a1c24),m=new T.Mesh(g,[mf,mb]),grp=new T.Group(),inner=new T.Group();inner.add(m);grp.add(inner);S.add(grp);
   return {grp:grp,inner:inner,mf:mf,mb:mb,x:0,z:0,s:1,by:0,dim:1,ry:0,rx:0,vy:0,vx:0,gy:0,gx:0}});jump()}
 /* place les boosters tout de suite, sans animation */
 function jump(){var c=o.cur();PK.forEach(function(p,i){var d=i-c,a=Math.abs(d);p.x=tx(d);p.z=-a*.55;p.s=1-a*.08;p.by=-d*.6;p.dim=dim(d)})}
 function tx(d){return d*.6+(Math.abs(d)>1?(d>0?.1:-.1):0)}
 function dim(d){return d?Math.max(.15,.5-Math.abs(d)*.15):1}
 var cx_=0,cy_=0,tx_=0,ty_=0,run=false,held=false,settled=true,ti=0,tj=0,onLand=null,last=0,step=o.fps?1000/o.fps-3:0,GEO={W:1,H:1,x:0,y:0};
 function cp(){return PK[o.cur()]}
 function lerp(a,b,k){return a+(b-a)*k}
 function place(){var L=o.layout();if(!L||!(L.h>0)||!(L.W>0))return;var W=L.W,H=L.h*ZN;GEO={W:W,H:H,x:0,y:L.cy-H/2};
  cv.style.left='0px';cv.style.top=GEO.y+'px';cv.style.width=W+'px';cv.style.height=H+'px';R.setSize(W,H,false);cam.aspect=W/H;cam.fov=2*Math.atan(ZN/2/CAMZ)*180/Math.PI;cam.updateProjectionMatrix();if(run)draw()}
 /* le balancement suit l'horloge : il est identique sur l'accueil et sur l'ouverture */
 function draw(k){k=k||1;var s=(Date.now()%6e6)/1000,q=function(v){return 1-Math.pow(1-v,k)},c0=o.cur();cx_+=(tx_-cx_)*q(.08);cy_+=(ty_-cy_)*q(.08);
  PK.forEach(function(p,i){var d=i-c0,a=Math.abs(d);
   p.x=lerp(p.x,tx(d),q(.12));p.z=lerp(p.z,-a*.55,q(.12));p.s=lerp(p.s,1-a*.08,q(.12));p.by=lerp(p.by,-d*.6,q(.12));p.dim=lerp(p.dim,dim(d),q(.1));
   p.grp.visible=a<=2;p.grp.position.set(p.x,d?0:Math.sin(s*1.6)*.015,p.z);p.grp.scale.setScalar(p.s);p.mf.color.setScalar(p.dim);p.mb.color.setScalar(o.backs?p.dim:.1);
   for(var n=0;n<Math.round(k);n++)if(d!==0||!held){p.vy+=(p.gy-p.ry)*.09;p.vy*=.8;p.ry+=p.vy;p.vx+=(p.gx-p.rx)*.09;p.vx*=.8;p.rx+=p.vx}
   if(d!==0){p.gy=Math.round(p.ry/(2*Math.PI))*2*Math.PI;p.gx=Math.round(p.rx/(2*Math.PI))*2*Math.PI}
   var sw=(d===0&&settled&&!held)?1:0;
   p.grp.rotation.set(0,p.by+(d===0?cx_*.45:0)+Math.sin(s*.7)*.12*sw,0);p.inner.rotation.set(p.rx+(d===0?-cy_*.3:0)+Math.sin(s*.9)*.03*sw,p.ry,0)});
  var c=cp();if(!c)return;var a1=Math.floor(c.ry/(Math.PI/6)),b1=Math.floor(c.rx/(Math.PI/6));if((a1!==ti||b1!==tj)&&(held||!settled)){snd('tick')}ti=a1;tj=b1;
  if(!held&&!settled&&Math.abs(c.gy-c.ry)<.015&&Math.abs(c.gx-c.rx)<.015&&Math.abs(c.vy)<.004&&Math.abs(c.vx)<.004){settled=true;snd('land');if(onLand)onLand(st())}
  gl.position.set(Math.sin(s*.8)*1.4+cx_*1.5,Math.cos(s*.5)*.8-cy_,1.2);R.render(S,cam)}
 function frame(t){if(!run)return;requestAnimationFrame(frame);if(busy()||document.hidden)return;var dt=t-last;if(dt<step)return;last=t;draw(Math.max(1,Math.min(3,dt/16.7)))}
 function st(){var c=cp(),a=Math.round(c.rx/Math.PI),b=Math.round(c.ry/Math.PI);return {front:(((a+b)%2)+2)%2===0,up:((a%2)+2)%2===1}}
 build();
 return {place:place,state:st,onLand:function(f){onLand=f},jump:jump,
  /* prêt quand la texture du booster affiché est chargée */
  ready:function(cb){var s=o.series()[o.cur()];if(!s)return cb();var t=TX[s.n];if(t&&t.image)return cb();var n=0,iv=setInterval(function(){if((t&&t.image)||++n>80){clearInterval(iv);cb()}},50)},
  warm:function(){try{R.compile(S,cam)}catch(e){}},
  sync:function(){if(o.series().map(function(s){return s.n}).join()!==SIG)build();else jump()},
  /* la liste des séries a pu changer (booster offert) : on ne reconstruit que dans ce cas */
  follow:function(){if(o.series().map(function(s){return s.n}).join()!==SIG)build()},
  run:function(b){if(b&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!b)run=false},
  drag:function(dx,dy){var c=cp();c.ry+=dx*.013;c.rx+=dy*.013},
  grab:function(b,vx,vy){var c=cp();held=b;settled=false;if(!b){var py=c.ry+(vx||0)*.35,px=c.rx+(vy||0)*.35;c.gy=Math.round(py/Math.PI)*Math.PI;c.gx=Math.round(px/Math.PI)*Math.PI;c.vy=(vx||0)*.03;c.vx=(vy||0)*.03}},
  reset:function(){PK.forEach(function(p){p.ry=p.rx=p.gy=p.gx=p.vy=p.vx=0});settled=true;tx_=ty_=0;if(onLand)onLand(st())},
  tilt:function(px,py){tx_=Math.max(-1,Math.min(1,(px-.5)*2));ty_=Math.max(-1,Math.min(1,(py-.5)*2))},
  settle:function(){settled=true},
  /* photo du booster affiché (zone b en pixels, même repère que le canvas) : sert à le déchirer sans repasser en 2D */
  snap:function(b){var c=cp();draw();PK.forEach(function(p){if(p!==c)p.grp.visible=false});R.render(S,cam);
   var k=document.createElement('canvas');k.width=Math.round(b.w*PR);k.height=Math.round(b.h*PR);k.getContext('2d').drawImage(cv,(b.x-GEO.x)*PR,(b.y-GEO.y)*PR,b.w*PR,b.h*PR,0,0,k.width,k.height);return k},
  envScene:es};
}
