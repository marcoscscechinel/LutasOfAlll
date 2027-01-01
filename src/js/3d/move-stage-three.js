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

  let renderer, scene, camera, root, stageRoot, actorRoot, lastCanvas, cameraCurrent;
  let ringSurfaceTexture=null;
  let composer=null,bloomPass=null;
  let environmentTexture=null, quality=1, frameSamples=[], lastQualityCheck=0;
  let lastThemeKey="";
  const cache = new Map();
  const cachedMaterials = new Set();
  const mat = (color, rough=.68, metal=.08) => {
    const key=`${color}-${rough}-${metal}`;
    if(!cache.has(key)){
      const material=new THREE.MeshPhysicalMaterial({
        color:color||"#7a8498",roughness:rough,metalness:metal,
        clearcoat:metal>.18?.42:.12,clearcoatRoughness:.28,envMapIntensity:.72
      });
      cache.set(key,material);
      cachedMaterials.add(material);
    }
    return cache.get(key);
  };
  function clearGroup(group) {
    if(!group)return;
    const geometries=new Set();
    group.traverse((obj)=>{
      if(obj.geometry)geometries.add(obj.geometry);
      const materials=Array.isArray(obj.material)?obj.material:[obj.material];
      materials.forEach((material)=>{
        if(material&&!cachedMaterials.has(material)){
          try{material.dispose();}catch(_){/* ignore */}
        }
      });
    });
    while(group.firstChild)group.remove(group.firstChild);
    geometries.forEach((geometry)=>{try{geometry.dispose();}catch(_){/* ignore */}});
  }
  function box(size,color,pos,rot=[0,0,0]) {
    const o=new THREE.Mesh(new THREE.BoxGeometry(...size),mat(color,.72,.08));o.position.set(...pos);o.rotation.set(...rot);o.castShadow=true;o.receiveShadow=true;root.add(o);return o;
  }
  function bone(a,b,r,color) {
    if(!a||!b)return;
    const va=new THREE.Vector3(a.x,a.y,a.z),vb=new THREE.Vector3(b.x,b.y,b.z),dir=vb.clone().sub(va),len=dir.length();if(len<.001)return;
    const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.001,len-r*2),4,8),mat(color,.62,.12));
    o.position.copy(va).add(vb).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());o.castShadow=true;o.receiveShadow=true;root.add(o);
  }
  function createRingSurfaceTexture() {
    if(ringSurfaceTexture)return ringSurfaceTexture;
    const canvas=document.createElement("canvas");canvas.width=512;canvas.height=512;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#202b3a";ctx.fillRect(0,0,512,512);
    ctx.strokeStyle="rgba(170,185,210,.10)";ctx.lineWidth=1;
    for(let i=0;i<=512;i+=32){
      ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,512);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(512,i);ctx.stroke();
    }
    ringSurfaceTexture=new THREE.CanvasTexture(canvas);
    ringSurfaceTexture.wrapS=ringSurfaceTexture.wrapT=THREE.RepeatWrapping;
    ringSurfaceTexture.repeat.set(5,5);ringSurfaceTexture.colorSpace=THREE.SRGBColorSpace;
    return ringSurfaceTexture;
  }
  function actor(pose,palette,id="move",lookAt=null) {
    if(!pose)return;
    const proxy=app.rapierPhysics?.getProxy(id,pose.x,pose.z);
    const bodyPosition=app.rapierPhysics?.syncProxy(proxy,pose.x,pose.z);
    if(bodyPosition)pose=Object.assign({},pose,{x:bodyPosition.x,z:bodyPosition.z});
    const rig=buildRig(pose),pal=palette||PALETTES.attacker;
    const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const idle=reduce?0:Math.sin(performance.now()*0.0018)*0.012;
    const character=new THREE.Group();
    character.position.set(pose.x,pose.y,pose.z);
    const qY=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),pose.yaw||0);
    const qX=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),pose.tilt||0);
    const qZ=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),pose.roll||0);
    character.quaternion.copy(qY).multiply(qX).multiply(qZ);
    root.add(character);
    const inv=character.quaternion.clone().invert();
    const localPoint=(world)=>new THREE.Vector3(world.x-pose.x,world.y-pose.y,world.z-pose.z).applyQuaternion(inv);
    const local={};
    ["pelvis","chest","neck","head","shoulderL","shoulderR","hipL","hipR",
     "armLElbow","armLHand","armRElbow","armRHand","legLKnee","legLAnkle",
     "legRKnee","legRAnkle"].forEach((key)=>{if(rig[key])local[key]=localPoint(rig[key]);});
    const pelvis=new THREE.Group();pelvis.position.copy(local.pelvis||new THREE.Vector3());character.add(pelvis);
    const torso=new THREE.Group();torso.position.copy(local.chest||new THREE.Vector3(0,.44,0));character.add(torso);
    const torsoMesh=new THREE.Mesh(new THREE.CapsuleGeometry(.27,.30,6,12),mat(pal.gear,.68,.1));
    torsoMesh.scale.set(1.05,.92,.72);torsoMesh.castShadow=true;torso.add(torsoMesh);
    const chest=new THREE.Mesh(new THREE.SphereGeometry(.30,16,10),mat(pal.gear,.68,.1));
    chest.scale.set(1.18,.72,.68);chest.position.y=.08;chest.castShadow=true;torso.add(chest);
    const shorts=new THREE.Mesh(new THREE.BoxGeometry(.42,.22,.32),mat(pal.gearDark||pal.gear,.72,.06));
    shorts.position.set(0,-.37,0);shorts.castShadow=true;pelvis.add(shorts);
    const neck=new THREE.Group();neck.position.copy(local.neck?.clone().sub(local.chest)||new THREE.Vector3(0,.18,0));torso.add(neck);
    const head=new THREE.Group();head.position.copy(local.head?.clone().sub(local.neck)||new THREE.Vector3(0,.17,0));neck.add(head);
    const headMesh=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),mat(pal.skin,.68,.04));
    headMesh.position.y=idle;headMesh.castShadow=true;head.add(headMesh);
    const eyeMat=mat("#111319",.55,.02);
    [-.065,.065].forEach((x)=>{const eye=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),eyeMat);eye.position.set(x,.025,.176);head.add(eye);});
    const nose=new THREE.Mesh(new THREE.ConeGeometry(.022,.075,8),mat(pal.skin,.68,.03));
    nose.rotation.x=PI/2;nose.position.set(0,-.015,.205);head.add(nose);
    const neckMesh=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.12,4,8),mat(pal.skin,.68,.04));
    neckMesh.position.set(0,-.09,0);neck.add(neckMesh);
    const localBone=(group,a,b,r,color)=>{
      if(!a||!b)return;
      const va=a.clone(),vb=b.clone(),dir=vb.clone().sub(va),len=dir.length();if(len<.001)return;
      const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.001,len-r*2),4,8),mat(color,.62,.12));
      o.position.copy(va).add(vb).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());o.castShadow=true;group.add(o);
    };
    const shoulderL=new THREE.Group();shoulderL.position.copy(local.shoulderL?.clone().sub(local.chest)||new THREE.Vector3(-.22,.10,0));torso.add(shoulderL);
    const shoulderR=new THREE.Group();shoulderR.position.copy(local.shoulderR?.clone().sub(local.chest)||new THREE.Vector3(.22,.10,0));torso.add(shoulderR);
    const elbowL=new THREE.Group();elbowL.position.copy(local.armLElbow?.clone().sub(local.shoulderL)||new THREE.Vector3(-.12,-.34,0));shoulderL.add(elbowL);
    const elbowR=new THREE.Group();elbowR.position.copy(local.armRElbow?.clone().sub(local.shoulderR)||new THREE.Vector3(.12,-.34,0));shoulderR.add(elbowR);
    const handL=new THREE.Group();handL.position.copy(local.armLHand?.clone().sub(local.armLElbow)||new THREE.Vector3(0,-.32,0));elbowL.add(handL);
    const handR=new THREE.Group();handR.position.copy(local.armRHand?.clone().sub(local.armRElbow)||new THREE.Vector3(0,-.32,0));elbowR.add(handR);
    localBone(shoulderL,new THREE.Vector3(),elbowL.position,.07,pal.gear);
    localBone(elbowL,new THREE.Vector3(),handL.position,.06,pal.skin);
    localBone(shoulderR,new THREE.Vector3(),elbowR.position,.07,pal.gear);
    localBone(elbowR,new THREE.Vector3(),handR.position,.06,pal.skin);
    const gloveL=new THREE.Mesh(new THREE.SphereGeometry(.085,10,8),mat(pal.skin,.72,.03));gloveL.scale.set(.85,1.15,.7);handL.add(gloveL);
    const gloveR=gloveL.clone();handR.add(gloveR);
    const hipL=new THREE.Group();hipL.position.copy(local.hipL||new THREE.Vector3(-.12,0,0));pelvis.add(hipL);
    const hipR=new THREE.Group();hipR.position.copy(local.hipR||new THREE.Vector3(.12,0,0));pelvis.add(hipR);
    const kneeL=new THREE.Group();kneeL.position.copy(local.legLKnee?.clone().sub(local.hipL)||new THREE.Vector3(0,-.46,0));hipL.add(kneeL);
    const kneeR=new THREE.Group();kneeR.position.copy(local.legRKnee?.clone().sub(local.hipR)||new THREE.Vector3(0,-.46,0));hipR.add(kneeR);
    const ankleL=new THREE.Group();ankleL.position.copy(local.legLAnkle?.clone().sub(local.legLKnee)||new THREE.Vector3(0,-.46,0));kneeL.add(ankleL);
    const ankleR=new THREE.Group();ankleR.position.copy(local.legRAnkle?.clone().sub(local.legRKnee)||new THREE.Vector3(0,-.46,0));kneeR.add(ankleR);
    localBone(hipL,new THREE.Vector3(),kneeL.position,.09,pal.gear);
    localBone(kneeL,new THREE.Vector3(),ankleL.position,.075,pal.gear);
    localBone(hipR,new THREE.Vector3(),kneeR.position,.09,pal.gear);
    localBone(kneeR,new THREE.Vector3(),ankleR.position,.075,pal.gear);
    const bootL=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.16,4,8),mat(pal.boots||pal.gearDark||"#15161c",.72,.04));
    bootL.scale.set(1,.72,1.35);bootL.position.set(0,-.06,.07);ankleL.add(bootL);
    const bootR=bootL.clone();ankleR.add(bootR);
    if(pal.striped){
      [-.18,-.06,.06,.18].forEach((x,i)=>{
        const stripe=new THREE.Mesh(new THREE.BoxGeometry(.055,.57,.30),mat(i%2?"#f3f5f9":"#23262e",.78,.02));
        stripe.position.set(x,.0,.015);torso.add(stripe);
      });
    }
    if(lookAt){
      const targetLocal=new THREE.Vector3(lookAt.x-pose.x,lookAt.y-pose.y,lookAt.z-pose.z).applyQuaternion(inv);
      head.rotation.y=Math.atan2(targetLocal.x,targetLocal.z);
      head.rotation.x=Math.atan2(targetLocal.y,Math.hypot(targetLocal.x,targetLocal.z))*-.35;
    }
  }
  function ring() {
    box([6.5,.18,4.6],"#202b3a",[0,.02,0]);
    const surface=new THREE.Mesh(new THREE.BoxGeometry(6.5,.12,4.6),new THREE.MeshPhysicalMaterial({
      map:createRingSurfaceTexture(),roughness:.82,metalness:.03,clearcoat:.08,clearcoatRoughness:.45
    }));
    surface.position.set(0,.14,0);surface.receiveShadow=true;root.add(surface);
    [-3.25,3.25].forEach(x=>[-2.3,2.3].forEach(z=>box([.12,1.42,.12],"#596274",[x,.72,z])));
    [.48,.8,1.12].forEach(y=>{
      const vibrate=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?0:Math.sin(performance.now()*.002+y*3)*.006;
      const a=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,6.5,8),mat("#d7dce6",.35,.15));a.position.set(0,y+vibrate,-2.3);a.rotation.z=PI/2;root.add(a);
      const b=a.clone();b.position.set(0,y-vibrate,2.3);root.add(b);
      const c=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,4.6,8),mat("#d7dce6",.35,.15));c.position.set(-3.25,y+vibrate,0);c.rotation.x=PI/2;root.add(c);
      const d=c.clone();d.position.set(3.25,y-vibrate,0);root.add(d);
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
    const palette=theme||app.eventTheme?.palette||{bg:"#070b15",key:"#d9e7ff",fill:"#8cb8ff",rim:"#f1d3ad"};
    const themeKey=[palette.bg,palette.key,palette.fill,palette.rim].join("|");
    if(!renderer||lastCanvas!==canvas){
      if(renderer&&lastCanvas){
        try{composer?.dispose?.();renderer.dispose?.();}catch(_){/* ignore */}
      }
      composer=null;bloomPass=null;scene=null;stageRoot=null;actorRoot=null;cameraCurrent=null;environmentTexture=null;lastThemeKey="";
      if(ringSurfaceTexture){try{ringSurfaceTexture.dispose();}catch(_){/* ignore */}ringSurfaceTexture=null;}
      renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
      renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
      lastCanvas=canvas;
    }
    updateQuality(performance.now());
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.matchMedia("(pointer: coarse)").matches?1.25:2)*quality);renderer.setSize(width,height,false);
    setupEnvironment();
    if(!scene||lastThemeKey!==themeKey){
      if(scene){clearGroup(stageRoot);clearGroup(actorRoot);}
      scene=new THREE.Scene();scene.background=new THREE.Color(palette.bg||"#070b15");scene.fog=new THREE.Fog(palette.bg||"#070b15",8,18);scene.environment=environmentTexture;
      stageRoot=new THREE.Group();scene.add(stageRoot);
      actorRoot=new THREE.Group();scene.add(actorRoot);
      root=stageRoot;
      scene.add(new THREE.HemisphereLight(palette.key||"#d9e7ff",palette.rim||"#2a1b12",1.7));
      const key=new THREE.DirectionalLight(palette.key||"#ffe2bd",2.35);key.position.set(-4,7,5);key.castShadow=true;key.shadow.mapSize.set(quality<.85?512:1024,quality<.85?512:1024);key.shadow.radius=4;key.shadow.camera.left=-6;key.shadow.camera.right=6;key.shadow.camera.top=6;key.shadow.camera.bottom=-6;scene.add(key);
      const fill=new THREE.DirectionalLight(palette.fill||"#8cb8ff",1.15);fill.position.set(5,4,-4);scene.add(fill);
      const rim=new THREE.DirectionalLight(palette.rim||"#f1d3ad",1.35);rim.position.set(2,5,-6);scene.add(rim);
      const spotlight=new THREE.SpotLight(palette.key||"#ffe2bd",2.6,14,Math.PI/7,.55,.7);
      spotlight.position.set(0,7,0);spotlight.target.position.set(0,.2,0);
      scene.add(spotlight);scene.add(spotlight.target);
      const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),mat("#101725",.92,.02));floor.rotation.x=-PI/2;floor.receiveShadow=true;stageRoot.add(floor);
      ring();
      camera=new THREE.PerspectiveCamera(40,width/height,.1,60);
      lastThemeKey=themeKey;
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
    }else{
      camera.aspect=width/height;camera.updateProjectionMatrix();
      if(composer?.passes?.[0]){composer.passes[0].scene=scene;composer.passes[0].camera=camera;}
    }
    composer.setSize(width,height);
    bloomPass.enabled=!window.matchMedia("(pointer: coarse)").matches&&quality>.82;
  }
  function renderSceneThree(canvas,width,height,type,progress,view={}) {
    const p=clamp(Number(progress)||0,0,1),sample=move.sampleMove(type,p),base=sample.cam||{},midX=(sample.att.x+sample.def.x)/2,midZ=(sample.att.z+sample.def.z)/2;
    ensure(canvas,width,height,view.theme||app.eventTheme?.palette);
    clearGroup(actorRoot);
    root=actorRoot;
    const imp=sample.impact,punch=imp?Math.sin(clamp(imp.progress,0,1)*PI)*.26*Math.min(1.5,imp.strength||1):0;
    const az=base.azimuth+Math.sin(p*PI)*.09+(Number(view.userYaw)||0),el=clamp(base.elevation+Math.sin(p*PI*2)*.014+(Number(view.userPitch)||0),.08,1.2),dist=Math.max(4.3,base.distance-.92-Math.sin(p*PI)*.34-punch);
    const target=new THREE.Vector3(clamp(midX*.44,-1.2,1.2),base.targetY-.04,clamp(midZ*.44,-.75,.75));
    const targetPos=new THREE.Vector3(target.x+Math.sin(az)*Math.cos(el)*dist,target.y+Math.sin(el)*dist,target.z+Math.cos(az)*Math.cos(el)*dist);
    if(!cameraCurrent)cameraCurrent=targetPos.clone();
    const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    cameraCurrent.lerp(targetPos,reduce?1:.085);
    camera.position.copy(cameraCurrent);camera.lookAt(target);
    const prefix=view.instanceId||"move";
    actor(sample.att,PALETTES.attacker,`${prefix}-att`,sample.def);
    actor(sample.def,PALETTES.defender,`${prefix}-def`,sample.att);
    app.rapierPhysics?.step();
    if(imp&&imp.progress>0&&imp.progress<1){const g=new THREE.BufferGeometry(),pts=[];for(let i=0;i<24;i++)pts.push((sample.att.x+sample.def.x)/2+(Math.random()-.5)*.8,(sample.att.y+sample.def.y)/2+(Math.random()-.5)*.8,(sample.att.z+sample.def.z)/2+(Math.random()-.5)*.8);g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));root.add(new THREE.Points(g,new THREE.PointsMaterial({color:"#f2c14e",size:.04,transparent:true,opacity:.8})));}
    composer.render();return sample;
  }
  move.renderSceneThree=renderSceneThree;move.threeReady=true;
  document.dispatchEvent(new CustomEvent("wwe-three-ready",{detail:{module:"move"}}));
})();
