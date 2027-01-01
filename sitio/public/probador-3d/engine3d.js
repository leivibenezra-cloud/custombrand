/* Motor 3D de productos: modelos, impresión del logo, luz de estudio y visor. */
import * as THREE from './vendor/three.module.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {RGBELoader} from './vendor/RGBELoader.js';
import {DecalGeometry} from './vendor/DecalGeometry.js';

const GOLD='#D2A43A',CREAM='#EFE5CF';
const U=p=>new URL(p,import.meta.url).href;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;


const M={
 ceramic:c=>new THREE.MeshPhysicalMaterial({color:new THREE.Color(c).multiplyScalar(.78),roughness:.32,clearcoat:1,clearcoatRoughness:.06,ior:1.5}),
 glaze:c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.12,clearcoat:.6,clearcoatRoughness:.05}),
 matte:c=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.15}),
 fabric:c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.88,sheen:.6,sheenRoughness:.7,sheenColor:new THREE.Color(c).lerp(new THREE.Color('#ffffff'),.12)}),
 paper:c=>new THREE.MeshStandardMaterial({color:c,roughness:.75}),
 gold:()=>new THREE.MeshStandardMaterial({color:GOLD,roughness:.28,metalness:.95}),
 steel:()=>new THREE.MeshStandardMaterial({color:'#C9CDD4',roughness:.3,metalness:.95}),
 cream:()=>new THREE.MeshStandardMaterial({color:CREAM,roughness:.35})
};
function dark(c,k){return new THREE.Color(c).multiplyScalar(k)}


const IMGS={};
function loadImg(src){return IMGS[src]||(IMGS[src]=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src}))}
/* Impresión: solo logo, solo texto, o logo + texto. El logo conserva sus proporciones. */
function contain(x,img,bx,by,bw,bh,z=1){bx+=bw*(1-z)/2;by+=bh*(1-z)/2;bw*=z;bh*=z;const iw=img.naturalWidth||img.width||512,ih=img.naturalHeight||img.height||512,k=Math.min(bw/iw,bh/ih),w=iw*k,h=ih*k;x.drawImage(img,bx+(bw-w)/2,by+(bh-h)/2,w,h)}
/* Logo en un solo color: claro u oscuro según la prenda */
function tint(img,ink){const c=document.createElement('canvas');c.width=img.naturalWidth||512;c.height=img.naturalHeight||512;const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=ink;x.fillRect(0,0,c.width,c.height);return c}
async function logoTex(B,ink,mode){
 const fam=B.font||'system-ui,sans-serif',row=mode==='row',sq=mode==='sq',W=sq?1536:row?3072:2048,H=row?576:1536;
 try{await document.fonts.load(`700 80px ${fam}`)}catch(e){}
 const z=B.scale||1;let img=B.logo?await loadImg(B.logo).catch(()=>null):null;if(img&&B.mono)img=tint(img,ink);const name=(B.name||'').trim();
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';
 const text=(cx,cy,max,wmax)=>{let s=max;const f=()=>{x.font=`700 ${s}px ${fam}`};f();while(x.measureText(name).width>wmax&&s>20){s-=4;f()}x.fillText(name,cx,cy)};
 if(img&&name){if(row){contain(x,img,W*.04,H*.1,W*.3,H*.8,z);text(W*.67,H/2,H*.55,W*.56)}else{contain(x,img,W*.08,H*.04,W*.84,H*.64,z);text(W/2,H*.84,H*.17,W*.9)}}
 else if(img)contain(x,img,W*.06,H*.06,W*.88,H*.88,z);
 else if(name)text(W/2,H/2,row?H*.6:H*.3,W*.9);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;t.minFilter=THREE.LinearMipmapLinearFilter;return t}
function printMat(tex,foil){return new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:.5,metalness:0,polygonOffset:true,polygonOffsetFactor:-4,depthWrite:false})}


function arcPrint(rTop,rBot,h,arc,mat){return new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBot,h,64,1,true,-arc/2,arc),mat)}
function planePrint(w,h,mat){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat)}
function tube(points,r,mat){return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),48,r,12,false),mat)}
function rounded(w,h,d,r,mat){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
 const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:d*.25,bevelSize:d*.25,bevelSegments:5,curveSegments:16});g.translate(0,0,-d/2);return new THREE.Mesh(g,mat)}


function bend(g,axis,k,ax2){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);if(axis==='z')P.setZ(i,P.getZ(i)-k*x*x);else P.setY(i,P.getY(i)-k*x*x)}P.needsUpdate=true;g.computeVertexNormals();return g}

const TXL=new THREE.TextureLoader(),TX={};
function tex(src,srgb){return TX[src]||(TX[src]=TXL.loadAsync(U(src)).then(t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t}).catch(()=>null))}
async function jersey(c){const n=await tex('img/tex/jersey_nor.webp'),r=await tex('img/tex/jersey_arm.webp');
 return new THREE.MeshPhysicalMaterial({color:c,roughness:1,roughnessMap:r,normalMap:n,normalScale:new THREE.Vector2(.7,.7),sheen:.8,sheenRoughness:.6,sheenColor:new THREE.Color(c).lerp(new THREE.Color('#fff'),.25),side:THREE.DoubleSide})}
const GL={},GLTF=import('./vendor/GLTFLoader.js').then(m=>new m.GLTFLoader()).catch(()=>null);
async function bin(src,magic){const r=await fetch(U(src));if(!r.ok)throw new Error(src+' '+r.status);const b=await r.arrayBuffer();if(!new TextDecoder().decode(new Uint8Array(b,0,4)).startsWith(magic))throw new Error('Archivo no válido: '+src);return b}
function glb(src){return GL[src]||(GL[src]=bin(src,'glTF').then(async b=>{const L=await GLTF;return L?L.parseAsync(b,''):null}).catch(()=>null))}
const TSF=1;

const CREDIT={hoodie:['Modelo de buzo: ioptic · CC BY 4.0','https://sketchfab.com/3d-models/hoodie-black-f49c50a56e7b4d42a86d1f24d095a51b'],bomber:['Campera adaptada del buzo de ioptic · CC BY 4.0','https://sketchfab.com/3d-models/hoodie-black-f49c50a56e7b4d42a86d1f24d095a51b'],tshirt:['Modelo de remera: Pieter Ferreira · CC BY 4.0','https://sketchfab.com/3d-models/standard-t-shirt-1815c01895bd4538bc0bd05c3394698d'],cap:['Modelo de gorra: Scott VanArsdale · CC BY 4.0','https://sketchfab.com/3d-models/baseball-cap-1c1d34d73fd94e6b9e8f82b1eb7194a0'],tote:['Modelo de bolsa: MoonOctopus · CC BY 4.0','https://sketchfab.com/3d-models/tote-bag-a0e7535ca3464ff183d66e70b4cab3e4'],pen:['Modelo de bolígrafo: dylanheyes · CC BY 4.0','https://sketchfab.com/3d-models/luxury-pen-11c3a825d8cd4c16ab2edc3f5613fd84']};

/* ---------- Buzo canguro y campera bomber ---------- */
/* Relieve de tejido acanalado: una canaleta por cada unidad de u */
const RIB={};
function ribTex(sombra){if(RIB[sombra])return RIB[sombra];const n=32,c=document.createElement('canvas');c.width=n;c.height=1;const x=c.getContext('2d'),d=x.createImageData(n,1);
 for(let i=0;i<n;i++){const nx=-.75*Math.sin(i/n*Math.PI*2),nz=Math.sqrt(1-nx*nx),v=150+105*Math.pow(.5+.5*Math.cos(i/n*Math.PI*2),.6);d.data.set(sombra?[v,v,v,255]:[(nx*.5+.5)*255,128,(nz*.5+.5)*255,255],i*4)}
 x.putImageData(d,0,0);const t=RIB[sombra]=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=16;if(sombra)t.colorSpace=THREE.SRGBColorSpace;return t}
function ribMat(c){const k=new THREE.Color(c);return new THREE.MeshPhysicalMaterial({color:k,roughness:.95,map:ribTex(1),normalMap:ribTex(0),normalScale:new THREE.Vector2(.8,.8),sheen:.6,sheenRoughness:.6,sheenColor:k.clone().lerp(new THREE.Color('#fff'),.2),side:THREE.DoubleSide})}
/* Puntadas sobre el logo, para que parezca bordado */
function stitch(t){const c=t.image,x=c.getContext('2d');x.save();x.globalCompositeOperation='source-atop';x.lineWidth=3;
 for(let i=-c.height;i<c.width;i+=9){x.strokeStyle='rgba(0,0,0,.26)';x.beginPath();x.moveTo(i,c.height);x.lineTo(i+c.height*.45,0);x.stroke();x.strokeStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(i+4,c.height);x.lineTo(i+4+c.height*.45,0);x.stroke()}
 x.restore();t.needsUpdate=true;return t}
/* Carga la prenda, le pone materiales por nombre de malla e imprime el logo en at=[x,y] con el tamaño dado (medidas del archivo .glb) */
async function garment(file,mats,B,{at,size,height,sew}){
 const gl=await glb(file);if(!gl)throw new Error('No se pudo cargar '+file);
 const g=new THREE.Group(),src=gl.scene.clone(true),tela=[];
 src.traverse(m=>{if(!m.isMesh)return;const n=m.material.name;m.material=mats[n]||mats.tela;if(n==='tela')tela.push(m)});
 const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=height/sz.y,c=box.getCenter(new THREE.Vector3());
 src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(src);g.updateMatrixWorld(true);
 const o=new THREE.Vector3((at[0]-c.x)*k,(at[1]-c.y)*k,3),hit=new THREE.Raycaster(o,new THREE.Vector3(0,0,-1)).intersectObjects(tela,false)[0];
 if(hit){const t=await logoTex(B,B.inkL,'sq'),pm=printMat(sew?stitch(t):t);pm.roughness=sew?.55:.75;pm.polygonOffsetFactor=-6;const s=size*k;
  /* el logo mira hacia donde mira la tela, sin seguir cada pliegue */
  const N=new THREE.Vector3();for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const h=new THREE.Raycaster(new THREE.Vector3(o.x+a*s*.3,o.y+b*s*.3,3),new THREE.Vector3(0,0,-1)).intersectObjects(tela,false)[0];if(h){const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.z<0)n.negate();N.add(n)}}
  const e=new THREE.Object3D();e.position.copy(hit.point);e.lookAt(hit.point.clone().add(N.normalize()));
  for(const m of tela){const dg=new DecalGeometry(m,hit.point,e.rotation,new THREE.Vector3(s,s,s*.45));if(dg.attributes.position.count)g.add(new THREE.Mesh(dg,pm))}}
 return g}

const BUILD={
 async hoodie(B,base){const c=new THREE.Color(base).multiplyScalar(.85),tela=await jersey(c);tela.normalScale.set(.35,.35);
  return garment('models/canguro.glb',{tela,rib:ribMat(c)},B,{at:[0,1.3],size:.5,height:1.5})},
 async bomber(B,base){const c=new THREE.Color(base).multiplyScalar(.85);
  const tela=new THREE.MeshPhysicalMaterial({color:c,roughness:.52,sheen:.35,sheenRoughness:.4,sheenColor:c.clone().lerp(new THREE.Color('#fff'),.4),specularIntensity:.8,side:THREE.DoubleSide});
  const cinta=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.45),roughness:.9,side:THREE.DoubleSide}),metal=new THREE.MeshStandardMaterial({color:'#8E9096',roughness:.35,metalness:.95});
  return garment('models/bomber.glb',{tela,rib:ribMat(c.clone().multiplyScalar(.9)),cinta,metal},B,{at:[.2,1.34],size:.26,height:1.5,sew:true})},
 async mug(B,base){const g=new THREE.Group(),body=M.ceramic(base),inner=M.glaze('#F4EEDF');
  
  const R=.52,H=1.1,T=.035,P=[];
  P.push(new THREE.Vector2(0,-H/2+.012),new THREE.Vector2(R-.07,-H/2+.012),new THREE.Vector2(R-.06,-H/2),new THREE.Vector2(R-.025,-H/2+.004));
  for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;P.push(new THREE.Vector2(R-.03+Math.cos(a)*.03,-H/2+.034+Math.sin(a)*.03))}
  P.push(new THREE.Vector2(R,H/2-.02));
  for(let i=0;i<=10;i++){const a=i/10*Math.PI;P.push(new THREE.Vector2(R-T/2+Math.cos(a)*T/2,H/2-.02+Math.sin(a)*T/2*1.1))}
  const outer=new THREE.Mesh(new THREE.LatheGeometry(P,128),body);g.add(outer);
  const Q=[new THREE.Vector2(R-T,H/2-.02),new THREE.Vector2(R-T,-H/2+.1)];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;Q.push(new THREE.Vector2((R-T-.06)+Math.cos(a)*.06,-H/2+.1-Math.sin(a)*.06))}Q.push(new THREE.Vector2(0,-H/2+.04));
  const inn=new THREE.Mesh(new THREE.LatheGeometry(Q.reverse(),128),inner);inn.material.side=THREE.DoubleSide;g.add(inn);
  
  const cv=new THREE.CatmullRomCurve3([[R-.03,.36,0],[R+.14,.38,0],[R+.29,.27,0],[R+.33,.04,0],[R+.28,-.2,0],[R+.13,-.3,0],[R-.03,-.28,0]].map(p=>new THREE.Vector3(...p)));
  const hg=new THREE.TubeGeometry(cv,96,.044,24,false),hp=hg.attributes.position;
  for(let i=0;i<hp.count;i++){hp.setZ(i,hp.getZ(i)*1.5)}hg.computeVertexNormals();
  const h=new THREE.Mesh(hg,body);h.userData.side=1;g.add(h);
  const pm=printMat(await logoTex(B,B.inkL,'sq'),true);
  const p=arcPrint(R+.003,R+.003,.8,1.54,pm);p.position.y=-.01;g.add(p);return g},
 async thermo(B,base){const g=new THREE.Group(),V2=(x,y)=>new THREE.Vector2(x,y),L=(pts,mat)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts,128),mat);g.add(m);return m};
  
  const acc=new THREE.Color('#26272B'),plas=new THREE.MeshPhysicalMaterial({color:acc,roughness:.4,clearcoat:.35,clearcoatRoughness:.2,specularIntensity:.5}),
   coat=new THREE.MeshPhysicalMaterial({color:new THREE.Color(base).multiplyScalar(.8),roughness:.46,metalness:.45,clearcoat:.25,clearcoatRoughness:.5});
  const rAt=y=>.305+(y+.8)/1.23*.05;
  const foot=[V2(0,-.9)];for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI/2;foot.push(V2(.282+Math.cos(a)*.022,-.878+Math.sin(a)*.022))}foot.push(V2(.307,-.8));L(foot,plas);
  L([V2(.29,-.802),V2(rAt(-.8),-.8),V2(rAt(.43),.43),V2(.34,.432)],coat);
  L([V2(.35,.428),V2(.359,.432),V2(.362,.44),V2(.362,.495),V2(.356,.502),V2(.34,.502)],M.steel());
  const lid=[V2(.34,.5),V2(.372,.503)];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;lid.push(V2(.352+Math.cos(a)*.02,.7+Math.sin(a)*.02))}lid.push(V2(.3,.722),V2(.29,.712),V2(0,.712));L(lid,plas);
  const groove=new THREE.Mesh(new THREE.TorusGeometry(.373,.004,8,128),new THREE.MeshStandardMaterial({color:new THREE.Color(acc).multiplyScalar(.6),roughness:.5}));groove.rotation.x=Math.PI/2;groove.position.y=.6;g.add(groove);
  const sl=rounded(.2,.09,.018,.03,plas);sl.rotation.x=-Math.PI/2;sl.position.set(0,.724,.2);g.add(sl);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(.03,24),new THREE.MeshStandardMaterial({color:'#222',roughness:.6}));hole.rotation.x=-Math.PI/2;hole.position.set(.13,.714,.22);g.add(hole);
  const y0=-.44,y1=.3,p=arcPrint(rAt(y1)+.002,rAt(y0)+.002,y1-y0,(y1-y0)/rAt((y0+y1)/2),printMat(await logoTex(B,B.inkL,'sq'),true));p.position.y=(y0+y1)/2;g.add(p);return g},
 async toteProc(B,base){const g=new THREE.Group(),cl=M.fabric(base);
  g.add(rounded(1.0,1.1,.04,.01,cl));
  for(const z of [.05,-.05])g.add(tube([[-.24,.52,z],[-.22,.95,z],[0,1.18,z],[.22,.95,z],[.24,.52,z]],.022,cl));
  const p=planePrint(.82,.62,printMat(await logoTex(B,B.inkD),false));p.position.set(0,-.08,.036);g.add(p);return g},
 
 async tote(B,base){const gl=await glb('models/tote.glb');if(!gl)return BUILD.toteProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true),n=await tex('img/tex/jersey_nor.webp');
  const cv=new THREE.MeshPhysicalMaterial({color:new THREE.Color(base).multiplyScalar(.92),roughness:.95,normalMap:n,normalScale:new THREE.Vector2(.9,.9),sheen:.5,sheenRoughness:.8,sheenColor:new THREE.Color('#fff'),side:THREE.DoubleSide});
  src.traverse(m=>{if(m.isMesh)m.material=cv});
  const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=1.6/sz.y,c=box.getCenter(new THREE.Vector3());
  src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(src);g.updateMatrixWorld(true);
  const ray=new THREE.Raycaster(new THREE.Vector3(0,-.25,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(src,true)[0];
  if(hit){const pm=printMat(await logoTex(B,B.inkD,'sq'),false);pm.roughness=.9;pm.polygonOffsetFactor=-6;
   const outer=new Set();for(let x=-.3;x<=.3;x+=.05)for(const y of [-.55,-.25,.05]){ray.set(new THREE.Vector3(x,y,3),new THREE.Vector3(0,0,-1));const h=ray.intersectObject(src,true)[0];if(h)outer.add(h.object)}
   outer.forEach(m=>{const dg=new DecalGeometry(m,hit.point,new THREE.Euler(0,0,0),new THREE.Vector3(.62,.62,.2));if(dg.attributes.position.count)g.add(new THREE.Mesh(dg,pm))})}
  return g},
 async bag(B,base){const g=new THREE.Group(),W=1.0,H=1.0,D=.36,c=new THREE.Color(base).multiplyScalar(.66);
  
  const pap=new THREE.MeshPhysicalMaterial({color:c,roughness:.62,clearcoat:.2,clearcoatRoughness:.6,side:THREE.DoubleSide}),inn=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.55),roughness:.9,side:THREE.DoubleSide});
  const quad=(pts,mat)=>{const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));gg.setIndex([0,1,2,0,2,3]);gg.computeVertexNormals();const m=new THREE.Mesh(gg,mat);g.add(m);return m};
  const x=W/2,z=D/2,y0=-H/2,y1=H/2,k=.07;
  quad([[-x,y0,z],[x,y0,z],[x,y1,z],[-x,y1,z]],pap);quad([[x,y0,-z],[-x,y0,-z],[-x,y1,-z],[x,y1,-z]],pap);
  for(const sx of [-1,1]){const X=sx*x,Xi=sx*(x-k);
   quad([[X,y0,z],[X,y0,0],[Xi,y1,0],[X,y1,z]].map(p=>sx<0?p:p),pap);quad([[X,y0,0],[X,y0,-z],[X,y1,-z],[Xi,y1,0]],pap)}
  quad([[-x,y0,z],[-x,y0,-z],[x,y0,-z],[x,y0,z]],pap);
  
  const rimH=.09;quad([[-x+.002,y1-rimH,z-.004],[x-.002,y1-rimH,z-.004],[x-.002,y1,z-.004],[-x+.002,y1,z-.004]],inn);quad([[x-.002,y1-rimH,-z+.004],[-x+.002,y1-rimH,-z+.004],[-x+.002,y1,-z+.004],[x-.002,y1,-z+.004]],inn);
  
  const rope=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.85),roughness:.75});
  for(const zz of [z,-z]){const pts=[[-.17,y1-.06,zz*1.01],[-.2,y1+.18,zz*1.05],[-.1,y1+.4,zz*.95],[0,y1+.44,zz*.9],[.1,y1+.4,zz*.95],[.2,y1+.18,zz*1.05],[.17,y1-.06,zz*1.01]].map(p=>new THREE.Vector3(...p));
   const cv=new THREE.CatmullRomCurve3(pts),tg=new THREE.TubeGeometry(cv,160,.016,10,false),tp=tg.attributes.position,nr=tg.attributes.normal;
   for(let a=0;a<tp.count;a++){const seg=Math.floor(a/11),ring=a%11,tw=.0045*Math.sin(ring/10*Math.PI*2*3+seg*.9);tp.setXYZ(a,tp.getX(a)+nr.getX(a)*tw,tp.getY(a)+nr.getY(a)*tw,tp.getZ(a)+nr.getZ(a)*tw)}tg.computeVertexNormals();
   g.add(new THREE.Mesh(tg,rope));
   for(const hx of [-.17,.17]){const gr=new THREE.Mesh(new THREE.TorusGeometry(.024,.006,10,28),M.gold());gr.position.set(hx,y1-.06,zz*1.005);g.add(gr)}}
  const p=planePrint(.7,.7,printMat(await logoTex(B,B.inkL,'sq'),true));p.position.set(0,-.08,z+.002);g.add(p);return g},
 async cards(B,base){const g=new THREE.Group(),c=new THREE.Color(base).multiplyScalar(.7);
  
  const paper=new THREE.MeshPhysicalMaterial({color:c,roughness:.78,sheen:.3,sheenColor:c.clone().lerp(new THREE.Color('#fff'),.2)}),edge=new THREE.MeshStandardMaterial({color:GOLD,roughness:.25,metalness:.95});
  const N=9,T=.016,Wc=.9,Hc=.52;
  for(let n=0;n<N;n++){const m=rounded(Wc,Hc,T*.7,.012,[paper,edge]);m.rotation.x=-Math.PI/2;m.position.set((Math.sin(n*2.3)*.006),n*T,(Math.cos(n*1.7)*.006));m.rotation.z=Math.sin(n*3.1)*.008;g.add(m)}
  const p=planePrint(.8,.46,printMat(await logoTex(B,B.inkL),true));p.rotation.x=-Math.PI/2;p.position.y=(N-1)*T+T*.62+.002;g.add(p);
  const w=new THREE.Group();w.add(g);w.rotation.x=.5;return w},
 async tshirtProc(B,base){const g=new THREE.Group();
  
  const fab=await jersey(base),rib=await jersey(new THREE.Color(base).multiplyScalar(.9));
  const NU=96,NV=60,se=(c,n)=>Math.sign(c)*Math.pow(Math.abs(c),2/n);
  const A=v=>.44+.025*Math.sin(Math.min(1,v/.78)*Math.PI*.9),Bd=v=>.19+.04*Math.sin(Math.min(1,v/.78)*Math.PI*.8);
  const yS=x=>.7-Math.max(0,Math.abs(x)-.18)*.36;
  const pos=[],uv=[],idx=[];
  for(let j=0;j<=NV;j++){const v=j/NV;for(let i=0;i<=NU;i++){const u=i/NU,th=u*Math.PI*2,c=Math.cos(th),sn=Math.sin(th);
    let x,y,z;const a=A(Math.min(v,.78)),b=Bd(Math.min(v,.78)),x0=a*se(c,3.2),z0=b*se(sn,3.2);
    if(v<=.78){const t=v/.78;x=x0;z=z0;y=-.98+t*1.28}
    else{const t=(v-.78)/.22,nx=.18*c,nz=.13*sn-.03,ny=sn>0?.6+(1-sn)*.1:.7,k=Math.min(1,Math.max(0,(Math.abs(x0)-.12)/.26)),sx=x0,sz=z0*(.85-k*.75),sy=.5*(1-k)+(yS(x0)-.02)*k,P0=[x0,.3,z0],S=[sx,sy,sz],N=[nx,ny,nz];
     
     const C=[0,1,2].map(k=>2*S[k]-(P0[k]+N[k])/2),q=k=>(1-t)*(1-t)*P0[k]+2*(1-t)*t*C[k]+t*t*N[k];x=q(0);y=q(1);z=q(2)}
    
    const f=.004*Math.sin(x*9+y*4)+.0015*Math.sin(y*16-x*5)+(y<-.6?.0025*Math.sin(th*14):0);
    const L=Math.hypot(x,z)||1;x+=x/L*f;z+=z/L*f;
    pos.push(x,y,z);uv.push(u*5,v*4)}}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=j*(NU+1)+i,b2=a+NU+1;idx.push(a,b2,a+1,b2,b2+1,a+1)}
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));tg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));tg.setIndex(idx);tg.computeVertexNormals();
  const torso=new THREE.Mesh(tg,fab);g.add(torso);
  
  for(const sx of [-1,1]){const sg=new THREE.CylinderGeometry(.15,.23,.42,48,8,true);sg.translate(0,-.21,0);const sp=sg.attributes.position;
   for(let i=0;i<sp.count;i++){sp.setZ(i,sp.getZ(i)*.78);const yy=sp.getY(i);sp.setX(i,sp.getX(i)+.006*Math.sin(yy*30+sp.getZ(i)*20))}sg.computeVertexNormals();
   const sl=new THREE.Mesh(sg,fab);sl.position.set(sx*.37,.52,0);sl.rotation.z=sx*.9;g.add(sl);
   const cuff=new THREE.Mesh(new THREE.TorusGeometry(.15,.012,10,48),rib);cuff.rotation.x=Math.PI/2;cuff.scale.set(1,.78,1);cuff.position.set(0,-.42,0);sl.add(cuff)}
  
  const cp=[];for(let i=0;i<=64;i++){const th=i/64*Math.PI*2,c=Math.cos(th),sn=Math.sin(th);cp.push(new THREE.Vector3(.18*c,(sn>0?.6+(1-sn)*.1:.7)+.012,.13*sn-.03))}
  const col=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp,true),128,.02,12,true),rib);col.scale.set(1.04,1,1.06);g.add(col);
  const hem=new THREE.Mesh(new THREE.TorusGeometry(1,.008,8,96),rib);hem.rotation.x=Math.PI/2;hem.scale.set(.44,.19,1);hem.position.y=-.975;g.add(hem);
  
  const pg=new THREE.PlaneGeometry(.68,.51,32,8),pp=pg.attributes.position;
  for(let i=0;i<pp.count;i++){const x=pp.getX(i),a=.5,b=.23;pp.setZ(i,b*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/a,3.2)),1/3.2)+.006)}pg.computeVertexNormals();
  const pm=printMat(await logoTex(B,B.inkL),false);pm.roughness=.6;const p=new THREE.Mesh(pg,pm);p.position.y=.06;g.add(p);
  return g},
 
 async tshirt(B,base){const gl=await glb('models/tshirt.glb');if(!gl)return BUILD.tshirtProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true),fab=await jersey(new THREE.Color(base).multiplyScalar(.82));let main=null,mx=0;
  src.traverse(m=>{if(m.isMesh){m.material=fab;const n=m.geometry.attributes.position.count;if(n>mx){mx=n;main=m}}});
  const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=1.55/sz.y,c=box.getCenter(new THREE.Vector3());
  src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);if(TSF<0)src.rotation.y=Math.PI;g.add(src);g.updateMatrixWorld(true);
  
  const ray=new THREE.Raycaster(new THREE.Vector3(0,.17,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(src,true)[0];
  if(hit){const tx=await logoTex(B,B.inkL,'sq'),pm=printMat(tx,false);pm.roughness=.7;pm.polygonOffsetFactor=-6;
   
   const outer=new Set();for(let x=-.32;x<=.32;x+=.04)for(const y of [-.03,.2,.43]){ray.set(new THREE.Vector3(x,y,3),new THREE.Vector3(0,0,-1));const h=ray.intersectObject(src,true)[0];if(h)outer.add(h.object)}
   outer.forEach(m=>{const dg=new DecalGeometry(m,hit.point,new THREE.Euler(0,0,0),new THREE.Vector3(.46,.46,.14));if(dg.attributes.position.count)g.add(new THREE.Mesh(dg,pm))})}
  return g},
 async capProc(B,base){const g=new THREE.Group(),f=M.fabric(base),R=.55,SY=.8;
  const crown=new THREE.Mesh(new THREE.SphereGeometry(R,96,48,0,Math.PI*2,0,Math.PI/2),f);crown.scale.y=SY;g.add(crown);
  const inner=new THREE.Mesh(new THREE.SphereGeometry(R*.985,64,32,0,Math.PI*2,0,Math.PI/2),M.fabric(dark(base,.55)));inner.material.side=THREE.BackSide;inner.scale.y=SY;g.add(inner);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(R*1.003,R*1.003,.05,96,1,true),M.fabric(dark(base,.8)));band.position.y=.025;g.add(band);
  for(let i=0;i<3;i++){const seam=new THREE.Mesh(new THREE.TorusGeometry(R*1.002,.0035,6,64,Math.PI),M.fabric(dark(base,.7)));seam.rotation.y=i*Math.PI/3;seam.scale.y=SY;g.add(seam)}
  const btn=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),f);btn.position.y=R*SY;g.add(btn);
  const vs=new THREE.Shape();vs.absellipse(0,0,.52,.5,0,Math.PI,false);
  const vg=new THREE.ExtrudeGeometry(vs,{depth:.03,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:3,curveSegments:64});bend(vg,'z',-.22);const visor=new THREE.Mesh(vg,f);
  visor.rotation.x=Math.PI/2-.14;visor.position.set(0,.07,.28);visor.scale.set(1,1.15,1);g.add(visor);
  
  const pg=new THREE.SphereGeometry(R+.004,64,32,Math.PI/2-.6,1.2,.36,.66);
  const p=new THREE.Mesh(pg,printMat(await logoTex(B,B.inkL),true));p.scale.y=SY;g.add(p);
  g.rotation.y=.28;g.rotation.x=.1;return g},
 
 async cap(B,base){const gl=await glb('models/cap.glb');if(!gl)return BUILD.capProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true),col=new THREE.Color(base).multiplyScalar(.85);let crown=null,cn=0,bill=null,bz=-1e9;const caps=[];
  src.traverse(m=>{if(!m.isMesh)return;const o=m.material,nm=o.name||'';
   if(nm==='baseballCap'){m.material=new THREE.MeshPhysicalMaterial({color:col,map:o.map,normalMap:o.normalMap,normalScale:o.normalScale,roughnessMap:o.roughnessMap,roughness:1,sheen:.6,sheenRoughness:.7,sheenColor:col.clone().lerp(new THREE.Color('#fff'),.2),side:THREE.DoubleSide});
    const n=m.geometry.attributes.position.count;if(n>cn){cn=n;crown=m}caps.push(m)}
   else if(nm==='blinn1SG')m.material=M.steel();
   else m.material=new THREE.MeshStandardMaterial({color:'#2B2B30',roughness:.6,side:THREE.DoubleSide})});
  const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=1.15/Math.max(sz.x,sz.z),c=box.getCenter(new THREE.Vector3());
  src.updateMatrixWorld(true);caps.forEach(m=>{const z=new THREE.Box3().setFromObject(m).max.z;if(z>bz){bz=z;bill=m}});bill.geometry.computeBoundingBox();
  src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(src);g.updateMatrixWorld(true);
  const cb=new THREE.Box3().setFromObject(crown),cy=cb.min.y+(cb.max.y-cb.min.y)*.6;
  const ray=new THREE.Raycaster(new THREE.Vector3(0,cy,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(crown,false)[0];
  if(hit){const nrm=hit.face.normal.clone().transformDirection(crown.matrixWorld),o=new THREE.Object3D();o.position.copy(hit.point);nrm.y*=.35;nrm.normalize();o.lookAt(hit.point.clone().add(nrm));
   const pm=printMat(await logoTex(B,B.inkL),true);pm.polygonOffsetFactor=-6;
   const dg=new DecalGeometry(crown,hit.point,o.rotation,new THREE.Vector3(.54,.405,.3));g.add(new THREE.Mesh(dg,pm))}
  g.rotation.y=.3;return g},
 async penProc(B,base){const g=new THREE.Group(),body=M.ceramic(base),gold=M.gold();
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(.06,.055,1.4,48),body);g.add(bar);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.055,.2,32),gold);tip.position.y=-.8;tip.rotation.x=Math.PI;g.add(tip);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,.12,32),gold);cap.position.y=.76;g.add(cap);
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(.062,.062,.04,48),gold);ring.position.y=.1;g.add(ring);
  const clip=new THREE.Mesh(new THREE.BoxGeometry(.03,.45,.02),gold);clip.position.set(0,.45,-.075);g.add(clip);
  const tex=await logoTex(B,B.inkL,'row');tex.center.set(.5,.5);tex.rotation=Math.PI/2;
  const p=arcPrint(.0605,.0595,.62,1.9,printMat(tex,true));p.position.y=-.32;g.add(p);
  g.rotation.z=-Math.PI/2;const w=new THREE.Group();w.add(g);w.rotation.z=.45;w.rotation.x=.3;return w},
 
 async pen(B,base){const gl=await glb('models/pen.glb');if(!gl)return BUILD.penProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true);let body=null;
  const lac=new THREE.MeshPhysicalMaterial({color:new THREE.Color(base).multiplyScalar(.8),roughness:.18,clearcoat:1,clearcoatRoughness:.05}),gold=new THREE.MeshStandardMaterial({color:GOLD,roughness:.18,metalness:1});
  src.traverse(m=>{if(!m.isMesh)return;if((m.material.name||'')==='Body'){m.material=lac;body=m}else m.material=gold});
  
  const hold=new THREE.Group();hold.add(src);hold.rotation.y=Math.PI/2;hold.updateMatrixWorld(true);
  const box=new THREE.Box3().setFromObject(hold),sz=box.getSize(new THREE.Vector3()),k=1.5/Math.max(sz.x,sz.y,sz.z),c=box.getCenter(new THREE.Vector3());
  hold.scale.setScalar(k);hold.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(hold);g.updateMatrixWorld(true);
  if(body){const bb=new THREE.Box3().setFromObject(body),cx=bb.min.x+(bb.max.x-bb.min.x)*.42,ray=new THREE.Raycaster(new THREE.Vector3(cx,0,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(body,false)[0];
   if(hit){const tx=await logoTex(B,B.inkL,'row');tx.center.set(.5,.5);tx.rotation=Math.PI;const pm=printMat(tx,true);pm.polygonOffsetFactor=-6;const hh=(bb.max.y-bb.min.y)*.68;
    const dg=new DecalGeometry(body,hit.point,new THREE.Euler(0,0,0),new THREE.Vector3(hh*5.33,hh,(bb.max.y-bb.min.y)*.8));g.add(new THREE.Mesh(dg,pm))}}
  
  g.rotation.z=-(Math.PI/2-.12);const w=new THREE.Group();w.add(g);w.rotation.y=.25;return w},
 async power(B,base){const g=new THREE.Group(),c=new THREE.Color(base).multiplyScalar(.7);
  
  const soft=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,clearcoat:.15,clearcoatRoughness:.5});
  const s0=new THREE.Shape(),w=.66,h=1.12,r=.11,x=-w/2,y=-h/2;s0.moveTo(x+r,y);s0.lineTo(x+w-r,y);s0.absarc(x+w-r,y+r,r,-Math.PI/2,0);s0.lineTo(x+w,y+h-r);s0.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s0.lineTo(x+r,y+h);s0.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s0.lineTo(x,y+r);s0.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
  const geo=new THREE.ExtrudeGeometry(s0,{depth:.06,bevelEnabled:true,bevelThickness:.05,bevelSize:.045,bevelSegments:12,curveSegments:24});geo.translate(0,0,-.03);g.add(new THREE.Mesh(geo,soft));
  const p=planePrint(.5,.5,printMat(await logoTex(B,B.inkL,'sq'),true));p.position.set(0,.06,.081);g.add(p);return g},
 async keys(B,base){const g=new THREE.Group(),c=new THREE.Color(base).multiplyScalar(.7);
  
  const lea=new THREE.MeshPhysicalMaterial({color:c,roughness:.6,clearcoat:.3,clearcoatRoughness:.4,sheen:.3});
  const R=.42,T=.06,P=[new THREE.Vector2(0,-T/2)];for(let i=0;i<=10;i++){const a=-Math.PI/2+i/10*Math.PI;P.push(new THREE.Vector2(R-T/2+Math.cos(a)*T/2,Math.sin(a)*T/2))}P.push(new THREE.Vector2(0,T/2));
  const disk=new THREE.Mesh(new THREE.LatheGeometry(P,96),lea);disk.rotation.x=Math.PI/2;g.add(disk);
  for(const zz of [T/2,-T/2]){const st=new THREE.Mesh(new THREE.TorusGeometry(R-.035,.0035,6,120),new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(1.5),roughness:.8}));st.position.z=zz*.98;g.add(st)}
  const tab=rounded(.14,.16,.04,.04,lea);tab.position.set(0,R+.02,0);g.add(tab);
  const bead=new THREE.Mesh(new THREE.SphereGeometry(.055,32,24),M.gold());bead.position.set(0,R+.12,0);bead.scale.set(1,.85,1);g.add(bead);
  const jr=new THREE.Mesh(new THREE.TorusGeometry(.045,.01,12,40),M.gold());jr.position.set(0,R+.19,0);jr.rotation.y=Math.PI/2;g.add(jr);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.24,.016,20,96),new THREE.MeshStandardMaterial({color:GOLD,roughness:.12,metalness:1}));ring.position.set(0,R+.46,0);g.add(ring);
  const ring2=ring.clone();ring2.position.z=.018;ring2.scale.setScalar(.995);g.add(ring2);
  const p=planePrint(.62,.62,printMat(await logoTex(B,B.inkL,'sq'),true));p.position.set(0,-.01,T/2+.003);g.add(p);return g}
};


function shadowTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,0,128,128,128);
 gr.addColorStop(0,'rgba(20,22,28,.62)');gr.addColorStop(.35,'rgba(20,22,28,.3)');gr.addColorStop(.7,'rgba(20,22,28,.08)');gr.addColorStop(1,'rgba(20,22,28,0)');x.fillStyle=gr;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)}
const SHT=shadowTex();

const ENV=new WeakMap();let HDR=null;
function hdrTex(){return HDR||(HDR=bin('img/env/studio.hdr','#?').then(b=>{const d=new RGBELoader().parse(b),t=new THREE.DataTexture(d.data,d.width,d.height,THREE.RGBAFormat,d.type);t.colorSpace=THREE.LinearSRGBColorSpace;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=true;t.needsUpdate=true;return t}).catch(()=>null))}
async function envFor(renderer){if(ENV.has(renderer))return ENV.get(renderer);const pm=new THREE.PMREMGenerator(renderer),h=await hdrTex();
 const t=h?(h.mapping=THREE.EquirectangularReflectionMapping,pm.fromEquirectangular(h).texture):pm.fromScene(new RoomEnvironment(),.04).texture;pm.dispose();ENV.set(renderer,t);return t}
async function stageFor(renderer){
 const scene=new THREE.Scene();scene.environment=await envFor(renderer);scene.environmentIntensity=.75;
 const key=new THREE.DirectionalLight('#FFF4E2',1.1);key.position.set(1.2,5,2.2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=16;key.shadow.blurSamples=24;key.shadow.bias=-.0004;
 const sc=key.shadow.camera;sc.left=sc.bottom=-2;sc.right=sc.top=2;sc.near=.5;sc.far=12;scene.add(key);
 const rim=new THREE.DirectionalLight('#FFE3B0',.45);rim.position.set(-3,2,-3);scene.add(rim);return scene}
function place(obj,scene){
 const box=new THREE.Box3().setFromObject(obj),s=box.getSize(new THREE.Vector3()),cb=new THREE.Box3();obj.updateMatrixWorld(true);obj.traverse(m=>{if(m.isMesh&&!m.userData.side)cb.expandByObject(m)});const c=box.getCenter(new THREE.Vector3()),cc=cb.getCenter(new THREE.Vector3());c.x=cc.x;c.z=cc.z;
 obj.position.sub(c);const sh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:SHT,transparent:true,depthWrite:false}));
 sh.rotation.x=-Math.PI/2;sh.position.y=-s.y/2-.01;sh.scale.set(s.x*1.5+.3,s.z*1.5+.4,1);
 obj.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true});const cat=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.ShadowMaterial({opacity:.16}));cat.rotation.x=-Math.PI/2;cat.position.y=-s.y/2-.005;cat.receiveShadow=true;
 const w=new THREE.Group();w.add(obj);w.add(sh);w.add(cat);scene.add(w);return {w,size:s}}
 /* Texto claro u oscuro según el color del producto */
function inkOn(c){const k=new THREE.Color(c),l=.2126*k.r+.7152*k.g+.0722*k.b;return l>.3?'#17181C':'#FFFFFF'}
async function model(id,B){const base=(B.colors&&B.colors[id])||(id==='tote'?CREAM:'#1F2A44'),ink=B.ink||inkOn(base);return BUILD[id]({...B,inkL:ink,inkD:ink},base)}


let R0=null;
function snapRenderer(){if(R0)return R0;R0=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R0.outputColorSpace=THREE.SRGBColorSpace;R0.shadowMap.enabled=true;R0.shadowMap.type=THREE.VSMShadowMap;R0.toneMapping=THREE.ACESFilmicToneMapping;R0.toneMappingExposure=1.05;R0.setPixelRatio(1);return R0}
const IDS=['mug','thermo','tote','bag','cards','tshirt','hoodie','bomber','cap','pen','power','keys'];
async function thumb(id,B,W=640,H=520){
 const r=snapRenderer();r.setSize(W,H);const scene=await stageFor(r),{w,size}=place(await model(id,B),scene);
 const cam=new THREE.PerspectiveCamera(30,W/H,.1,50),d=Math.max(size.x,size.y*1.25,size.z)*2.1+.3;cam.position.set(0,d*.3,d);cam.lookAt(0,0,0);
 w.rotation.y=-.22;r.render(scene,cam);const u=r.domElement.toDataURL('image/webp',.9);dispose(scene);return u}
function dispose(scene){scene.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{if(x.map&&x.map!==SHT&&x.map!==RIB[1])x.map.dispose();x.dispose()})})}

/* ---------- Visor: se monta dentro de un contenedor ---------- */
let V=null;
function mount(stage){
 const cv=document.createElement('canvas');stage.prepend(cv);
 const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.outputColorSpace=THREE.SRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=THREE.VSMShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.92;r.setPixelRatio(Math.min(2,devicePixelRatio));
 const cam=new THREE.PerspectiveCamera(32,1,.05,50),ctl=new OrbitControls(cam,cv);ctl.enableDamping=true;ctl.enablePan=false;ctl.enableZoom=false;cv.style.touchAction='pan-y';/* la rueda y el dedo siguen moviendo la página */ctl.autoRotateSpeed=2.2;ctl.minPolarAngle=.15;ctl.maxPolarAngle=Math.PI/2+.25;
 V={r,cam,ctl,stage,scene:null,raf:0,dist:3,tok:0};
 ctl.addEventListener('start',()=>{spin(false);stage.dispatchEvent(new Event('cb3d-grab'))});
 V.size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 new ResizeObserver(V.size).observe(stage)}
function spin(on){if(!V)return;V.ctl.autoRotate=!!on&&!rm;V.stage.dispatchEvent(new CustomEvent('cb3d-spin',{detail:V.ctl.autoRotate}))}
function loop(){V.raf=requestAnimationFrame(loop);V.ctl.update();if(V.scene)V.r.render(V.scene,V.cam)}
const VIEWS={front:[0,.18],side:[Math.PI/2,.18],back:[Math.PI,.18],top:[0,1.05]};
let tween=0;
function go(k){const [az,el]=VIEWS[k],c=V.ctl,cam=V.cam,start=cam.position.clone(),d=V.dist,end=new THREE.Vector3(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d);
 cancelAnimationFrame(tween);const t0=performance.now(),T=rm?1:650;
 (function step(t){const k=Math.min(1,(t-t0)/T),e=1-Math.pow(1-k,3);
  const s=new THREE.Spherical().setFromVector3(start),en=new THREE.Spherical().setFromVector3(end);let dth=en.theta-s.theta;if(dth>Math.PI)dth-=2*Math.PI;if(dth<-Math.PI)dth+=2*Math.PI;
  cam.position.setFromSpherical(new THREE.Spherical(s.radius+(en.radius-s.radius)*e,s.phi+(en.phi-s.phi)*e,s.theta+dth*e));c.update();if(k<1)tween=requestAnimationFrame(step)})(t0)}
/* keep: conserva el ángulo actual (cambio de color) */
async function show(id,B,keep){
 const my=++V.tok;cancelAnimationFrame(V.raf);loop();V.size();
 const scene=await stageFor(V.r),obj=await model(id,B);
 if(V.tok!==my){dispose(scene);return false}
 const {size}=place(obj,scene);if(V.scene)dispose(V.scene);V.scene=scene;V.size();if(keep)return true;
 const tf=Math.tan(THREE.MathUtils.degToRad(V.cam.fov/2)),rad=Math.max(size.x,size.z)/2,need=Math.max(size.y/2/tf,rad/(tf*V.cam.aspect));
 V.dist=fitDist(obj,need*1.1+Math.max(size.z,.3)*.4);V.ctl.minDistance=V.dist*.45;V.ctl.maxDistance=V.dist*1.8;V.ctl.target.set(0,0,0);
 V.cam.position.set(V.dist*.35,V.dist*.25,V.dist*.9);V.ctl.update();spin(true);return true}
function fitDist(obj,d0){const pts=[],v=new THREE.Vector3();obj.updateMatrixWorld(true);
 obj.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;if(!p)return;const st=Math.max(1,Math.floor(p.count/1500));for(let i=0;i<p.count;i+=st)pts.push(v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).clone())});
 if(!pts.length)return d0;const cam=V.cam.clone(),dir=new THREE.Vector3(.35,.25,.9).normalize(),TX=.9,TY=Math.min(.82,TX*V.cam.aspect*1.2);let D=d0;
 for(const az of [0,Math.PI/2,Math.PI,-Math.PI/2]){const dd=dir.clone().applyAxisAngle(new THREE.Vector3(0,1,0),az);let d=d0;
  for(let it=0;it<5;it++){cam.position.copy(dd).multiplyScalar(d);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);let m=0;
   for(const p of pts){const q=p.clone().project(cam);m=Math.max(m,Math.abs(q.x)/TX,Math.abs(q.y)/TY)}d*=Math.pow(m,.9)}
  D=az===0?d:Math.max(D,d*.86)}
 return D}
function stop(){if(!V)return;V.tok++;cancelAnimationFrame(V.raf);cancelAnimationFrame(tween)}
/* Imagen PNG de la vista actual, sobre fondo blanco */
function snapshot(){V.r.render(V.scene,V.cam);const s=V.r.domElement,c=document.createElement('canvas');c.width=s.width;c.height=s.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(s,0,0);return new Promise(r=>c.toBlob(r,'image/png'))}
export {IDS,CREDIT,thumb,mount,show,stop,go,spin,snapshot};
