import * as THREE from "https://esm.sh/three@0.180.0";
import { EffectComposer } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/OutputPass.js";

(() => {
  const app = window.WWEApp;
  const move = app?.moveStage3D;
  const kit = app?.sceneKit;
  if (!move || !kit) return;
  const { PI, TAU, clamp, lerp, smooth, buildRig, PALETTES } = kit;

  let renderer, scene, camera, root, lastCanvas, cameraCurrent;
  let composer=null,bloomPass=null;
  let environmentTexture=null, quality=1, frameSamples=[], lastQualityCheck=0;
  const cache = new Map();
  const mat = (color, rough=.68, metal=.08) => {
    const key=`${color}-${rough}-${metal}`;
    if(!cache.has(key))cache.set(key,new THREE.MeshPhysicalMaterial({
      color:color||"#7a8498",roughness:rough,metalness:metal,
      clearcoat:metal>.18?.42:.12,clearcoatRoughness:.28,envMapIntensity:.72
    }));
    return cache.get(key);
  };
  function box(size,color,pos,rot=[0,0,0]) {
    const o=new THREE.Mesh(new THREE.BoxGeometry(...size),mat(color,.72,.08));o.position.set(...pos);o.rotation.set(...rot);o.castShadow=true;o.receiveShadow=true;root.add(o);return o;
  }
  function bone(a,b,r,color) {
    if(!a||!b)return;
    const va=new THREE.Vector3(a.x,a.y,a.z),vb=new THREE.Vector3(b.x,b.y,b.z),dir=vb.clone().sub(va),len=dir.length();if(len<.001)return;
    const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.001,len-r*2),4,8),mat(color,.62,.12));
    o.position.copy(va).add(vb).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());o.castShadow=true;o.receiveShadow=true;root.add(o);
  }
  function actor(pose,palette,id="move") {
    if(!pose)return;
    const proxy=app.rapierPhysics?.getProxy(id,pose.x,pose.z);
    const bodyPosition=app.rapierPhysics?.syncProxy(proxy,pose.x,pose.z);
    if(bodyPosition)pose=Object.assign({},pose,{x:bodyPosition.x,z:bodyPosition.z});
    const rig=buildRig(pose),pal=palette||PALETTES.attacker;
    const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const idle=reduce?0:Math.sin(performance.now()*0.0018)*0.012;
    [["neck","head",.09],["shoulderL","elbowL",.07],["elbowL","handL",.06],["shoulderR","elbowR",.07],["elbowR","handR",.06],["hipL","kneeL",.09],["kneeL","ankleL",.075],["hipR","kneeR",.09],["kneeR","ankleR",.075],["shoulderL","shoulderR",.11],["hipL","hipR",.12]].forEach(([a,b,r])=>bone(rig[a],rig[b],r,pal.gear));
    if(rig.head){const o=new THREE.Mesh(new THREE.SphereGeometry(.19,12,8),mat(pal.skin,.68,.04));o.position.set(rig.head.x,rig.head.y+idle,rig.head.z);o.castShadow=true;root.add(o);}
    const hip=rig.hipL&&rig.hipR?{x:(rig.hipL.x+rig.hipR.x)/2,y:(rig.hipL.y+rig.hipR.y)/2,z:(rig.hipL.z+rig.hipR.z)/2}:{x:pose.x,y:pose.y,z:pose.z};
    box([.56,.72,.28],pal.gear,[hip.x,hip.y+.55+idle,hip.z]);
  }
  function ring() {
    box([6.5,.18,4.6],"#202b3a",[0,.02,0]);box([6.5,.12,4.6],"#c7cbd4",[0,.14,0]);
    [-3.25,3.25].forEach(x=>[-2.3,2.3].forEach(z=>box([.12,1.42,.12],"#596274",[x,.72,z])));
    [.48,.8,1.12].forEach(y=>{
      const a=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,6.5,8),mat("#d7dce6",.35,.15));a.position.set(0,y,-2.3);a.rotation.z=PI/2;root.add(a);
      const b=a.clone();b.position.z=2.3;root.add(b);
      const c=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,4.6,8),mat("#d7dce6",.35,.15));c.position.set(-3.25,y,0);c.rotation.x=PI/2;root.add(c);
      const d=c.clone();d.position.x=3.25;root.add(d);
    });
  }
  function setupEnvironment() {
    if(environmentTexture)return;
    const canvas=document.createElement("canvas");canvas.width=512;canvas.height=256;
    const ctx=canvas.getContext("2d"),gradient=ctx.createLinearGradient(0,0,0,256);
    gradient.addColorStop(0,"#cbdcff");gradient.addColorStop(.45,"#7f8da8");gradient.addColorStop(.72,"#3c2d27");gradient.addColorStop(1,"#12151d");
    ctx.fillStyle=gradient;ctx.fillRect(0,0,512,256);
    const texture=new THREE.CanvasTexture(canvas);texture.mapping=THREE.EquirectangularReflectionMapping;
    const pmrem=new THREE.PMREMGenerator(renderer);environmentTexture=pmrem.fromEquirectangular(texture).texture;
    texture.dispose();pmrem.dispose();
  }
  function updateQuality(now) {
    frameSamples.push(now);if(frameSamples.length>60)frameSamples.shift();
    if(now-lastQualityCheck<1500)return;
    const avg=frameSamples.length>1?(frameSamples.at(-1)-frameSamples[0])/(frameSamples.length-1):16;
    const fps=1000/Math.max(1,avg);
    quality=fps<42?Math.max(.75,quality-.08):fps>55?Math.min(1,quality+.03):quality;
    lastQualityCheck=now;
  }
  function ensure(canvas,width,height,theme) {
    if(!renderer||lastCanvas!==canvas){renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;lastCanvas=canvas;cameraCurrent=null;}
    updateQuality(performance.now());
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.matchMedia("(pointer: coarse)").matches?1.25:2)*quality);renderer.setSize(width,height,false);
    setupEnvironment();
    const palette=theme||app.eventTheme?.palette||{bg:"#070b15",key:"#d9e7ff",fill:"#8cb8ff",rim:"#f1d3ad"};
    scene=new THREE.Scene();scene.background=new THREE.Color(palette.bg||"#070b15");scene.fog=new THREE.Fog(palette.bg||"#070b15",8,18);scene.environment=environmentTexture;root=new THREE.Group();scene.add(root);
    scene.add(new THREE.HemisphereLight(palette.key||"#d9e7ff",palette.rim||"#2a1b12",1.7));
    const key=new THREE.DirectionalLight(palette.key||"#ffe2bd",2.35);key.position.set(-4,7,5);key.castShadow=true;key.shadow.mapSize.set(quality<.85?512:1024,quality<.85?512:1024);key.shadow.radius=4;key.shadow.camera.left=-6;key.shadow.camera.right=6;key.shadow.camera.top=6;key.shadow.camera.bottom=-6;scene.add(key);
    const fill=new THREE.DirectionalLight(palette.fill||"#8cb8ff",1.15);fill.position.set(5,4,-4);scene.add(fill);
    const rim=new THREE.DirectionalLight(palette.rim||"#f1d3ad",1.35);rim.position.set(2,5,-6);scene.add(rim);
    const spotlight=new THREE.SpotLight(palette.key||"#ffe2bd",2.6,14,Math.PI/7,.55,.7);
    spotlight.position.set(0,7,0);spotlight.target.position.set(0,.2,0);
    scene.add(spotlight);scene.add(spotlight.target);
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),mat("#101725",.92,.02));floor.rotation.x=-PI/2;floor.receiveShadow=true;scene.add(floor);
    ring();camera=new THREE.PerspectiveCamera(40,width/height,.1,60);
    if(!composer){
      composer=new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene,camera));
      bloomPass=new UnrealBloomPass(new THREE.Vector2(width,height),.10,.25,.82);
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
    }else{
      composer.passes[0].scene=scene;
      composer.passes[0].camera=camera;
    }
    composer.setSize(width,height);
    bloomPass.enabled=!window.matchMedia("(pointer: coarse)").matches&&quality>.82;
  }
  function renderSceneThree(canvas,width,height,type,progress,view={}) {
    const p=clamp(Number(progress)||0,0,1),sample=move.sampleMove(type,p),base=sample.cam||{},midX=(sample.att.x+sample.def.x)/2,midZ=(sample.att.z+sample.def.z)/2;
    ensure(canvas,width,height,view.theme||app.eventTheme?.palette);
    const imp=sample.impact,punch=imp?Math.sin(clamp(imp.progress,0,1)*PI)*.26*Math.min(1.5,imp.strength||1):0;
    const az=base.azimuth+Math.sin(p*PI)*.09+(Number(view.userYaw)||0),el=clamp(base.elevation+Math.sin(p*PI*2)*.014+(Number(view.userPitch)||0),.08,1.2),dist=Math.max(4.3,base.distance-.92-Math.sin(p*PI)*.34-punch);
    const target=new THREE.Vector3(clamp(midX*.44,-1.2,1.2),base.targetY-.04,clamp(midZ*.44,-.75,.75));
    const targetPos=new THREE.Vector3(target.x+Math.sin(az)*Math.cos(el)*dist,target.y+Math.sin(el)*dist,target.z+Math.cos(az)*Math.cos(el)*dist);
    if(!cameraCurrent)cameraCurrent=targetPos.clone();
    const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    cameraCurrent.lerp(targetPos,reduce?1:.085);
    camera.position.copy(cameraCurrent);camera.lookAt(target);
    actor(sample.att,PALETTES.attacker,"move-att");actor(sample.def,PALETTES.defender,"move-def");
    app.rapierPhysics?.step();
    if(imp&&imp.progress>0&&imp.progress<1){const g=new THREE.BufferGeometry(),pts=[];for(let i=0;i<24;i++)pts.push((sample.att.x+sample.def.x)/2+(Math.random()-.5)*.8,(sample.att.y+sample.def.y)/2+(Math.random()-.5)*.8,(sample.att.z+sample.def.z)/2+(Math.random()-.5)*.8);g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));root.add(new THREE.Points(g,new THREE.PointsMaterial({color:"#f2c14e",size:.04,transparent:true,opacity:.8})));}
    composer.render();return sample;
  }
  move.renderSceneThree=renderSceneThree;move.threeReady=true;
  document.dispatchEvent(new CustomEvent("wwe-three-ready",{detail:{module:"move"}}));
})();
