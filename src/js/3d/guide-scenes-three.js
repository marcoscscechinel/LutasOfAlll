import * as THREE from "https://esm.sh/three@0.180.0";
import { EffectComposer } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "https://esm.sh/three@0.180.0/examples/jsm/postprocessing/OutputPass.js";

(() => {
  const app = window.WWEApp;
  const guide = app?.guideScenes3D;
  const kit = app?.sceneKit;
  if (!guide || !kit || !guide.scenes) return;
  const { PI, TAU, clamp, lerp, smooth, vec, buildRig, applyPosePhysics,
    samplePoseKeys, PALETTES } = kit;

  let renderer, scene, camera, root, stageRoot, actorRoot, lastCanvas, cameraCurrent, actorPositions=[];
  let ringSurfaceTexture=null;
  let composer=null, bloomPass=null;
  let environmentTexture=null, quality=1, frameSamples=[], lastQualityCheck=0;
  let lastThemeKey="", lastSceneId="";
  const cache = new Map();
  const cachedMaterials = new Set();
  const mat = (color, rough=.72, metal=.08) => {
    const key = `${color}-${rough}-${metal}`;
    if (!cache.has(key)) {
      const material=new THREE.MeshPhysicalMaterial({
        color:color||"#7a8498", roughness:rough, metalness:metal,
        clearcoat:metal>.18?.42:.12, clearcoatRoughness:.28,
        envMapIntensity:.72
      });
      cache.set(key,material);
      cachedMaterials.add(material);
    }
    return cache.get(key);
  };
  function clearGroup(group) {
    if (!group) return;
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
    const o=new THREE.Mesh(new THREE.BoxGeometry(...size),mat(color,.72,.08));
    o.position.set(...pos); o.rotation.set(...rot); o.castShadow=true; o.receiveShadow=true; root.add(o); return o;
  }
  function createRingSurfaceTexture() {
    if(ringSurfaceTexture)return ringSurfaceTexture;
    const canvas=document.createElement("canvas");
    canvas.width=512;canvas.height=512;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#202b3a";ctx.fillRect(0,0,512,512);
    ctx.strokeStyle="rgba(170,185,210,.10)";ctx.lineWidth=1;
    for(let i=0;i<=512;i+=32){
      ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,512);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(512,i);ctx.stroke();
    }
    ringSurfaceTexture=new THREE.CanvasTexture(canvas);
    ringSurfaceTexture.wrapS=ringSurfaceTexture.wrapT=THREE.RepeatWrapping;
    ringSurfaceTexture.repeat.set(5,5);
    ringSurfaceTexture.colorSpace=THREE.SRGBColorSpace;
    return ringSurfaceTexture;
  }
  function bone(a,b,r,color) {
    if(!a||!b)return;
    const va=new THREE.Vector3(a.x,a.y,a.z), vb=new THREE.Vector3(b.x,b.y,b.z);
    const dir=vb.clone().sub(va), len=dir.length(); if(len<.001)return;
    const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.001,len-r*2),4,8),mat(color,.62,.12));
    o.position.copy(va).add(vb).multiplyScalar(.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
    o.castShadow=true; o.receiveShadow=true; root.add(o);
  }
  function solveTwoBoneIK(root,target,pole,lengthA,lengthB) {
    const r=root.clone(),t=target.clone(),p=pole.clone();
    const dir=t.clone().sub(r);
    const d=Math.min(lengthA+lengthB-.001,dir.length());
    if(d<.001)return{elbow:p.clone(),target:t};
    dir.normalize();
    const a=(lengthA*lengthA-lengthB*lengthB+d*d)/(2*d);
    const h=Math.sqrt(Math.max(0,lengthA*lengthA-a*a));
    const mid=r.clone().add(dir.clone().multiplyScalar(a));
    const poleVec=p.clone().sub(r);
    const projected=poleVec.clone().add(dir.clone().multiplyScalar(-poleVec.dot(dir)));
    if(projected.lengthSq()<.0001)projected.set(0,1,0);
    projected.normalize();
    const elbow=mid.clone().add(projected.multiplyScalar(h));
    return{elbow,target:t};
  }
  function actor(pose,palette,opts={}) {
    if(!pose)return;
    let live=pose;
    if(pose.__keys) live=applyPosePhysics(pose,{
      samplePose:q=>samplePoseKeys(pose.__keys,q,k=>k.pose),p:pose.__p,
      duration:opts.duration||6,floorY:opts.floorY||0,seed:opts.seed||1
    });
    const proxyId=`guide:${opts.sceneId||"scene"}:${opts.seed||1}`;
    const proxy=app.rapierPhysics?.getProxy(proxyId,live.x,live.z);
    const bodyPosition=app.rapierPhysics?.syncProxy(proxy,live.x,live.z);
    if(bodyPosition){
      live=Object.assign({},live,{
        x:bodyPosition.x,
        z:bodyPosition.z
      });
    }
    const overlap=actorPositions.find((other)=>{
      const dx=live.x-other.x,dz=live.z-other.z;
      return Math.hypot(dx,dz)<.18&&Math.abs(live.y-other.y)<.85;
    });
    if(overlap){
      const dx=live.x-overlap.x,dz=live.z-overlap.z,distance=Math.hypot(dx,dz);
      const nx=distance>.001?dx/distance:1,nz=distance>.001?dz/distance:0,push=(.18-distance)*.5;
      live=Object.assign({},live,{
        x:clamp(live.x+nx*push,-3.05,3.05),
        z:clamp(live.z+nz*push,-2.12,2.12)
      });
    }
    actorPositions.push({x:live.x,y:live.y,z:live.z});
    const rig=buildRig(live), pal=palette||PALETTES.attacker;
    const solve=(root,target,pole,l1,l2)=>solveTwoBoneIK(root,target,pole,l1,l2).elbow;
    const armL1=rig.shoulderL.distanceTo(rig.armLElbow),armL2=rig.armLElbow.distanceTo(rig.armLHand);
    const armR1=rig.shoulderR.distanceTo(rig.armRElbow),armR2=rig.armRElbow.distanceTo(rig.armRHand);
    const legL1=rig.hipL.distanceTo(rig.legLKnee),legL2=rig.legLKnee.distanceTo(rig.legLAnkle);
    const legR1=rig.hipR.distanceTo(rig.legRKnee),legR2=rig.legRKnee.distanceTo(rig.legRAnkle);
    rig.armLElbow=solve(rig.shoulderL,rig.armLHand,rig.armLElbow,armL1,armL2);
    rig.armRElbow=solve(rig.shoulderR,rig.armRHand,rig.armRElbow,armR1,armR2);
    rig.legLKnee=solve(rig.hipL,rig.legLAnkle,rig.legLKnee,legL1,legL2);
    rig.legRKnee=solve(rig.hipR,rig.legRAnkle,rig.legRKnee,legR1,legR2);
    const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const idle=reduce?0:Math.sin(performance.now()*0.0018+(opts.seed||1)*1.7)*0.012;
    const character=new THREE.Group();
    character.position.set(live.x,live.y,live.z);
    const qY=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),live.yaw||0);
    const qX=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),live.tilt||0);
    const qZ=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),live.roll||0);
    character.quaternion.copy(qY).multiply(qX).multiply(qZ);
    root.add(character);

    const inv=character.quaternion.clone().invert();
    const localPoint=(world)=>{
      const p=new THREE.Vector3(world.x-live.x,world.y-live.y,world.z-live.z);
      return p.applyQuaternion(inv);
    };
    const local={};
    ["pelvis","chest","neck","head","shoulderL","shoulderR","hipL","hipR",
     "armLElbow","armLWrist","armLHand","armRElbow","armRWrist","armRHand",
     "legLKnee","legLAnkle","legLToe","legRKnee","legRAnkle","legRToe"]
      .forEach((key)=>{if(rig[key])local[key]=localPoint(rig[key]);});

    const pelvis=new THREE.Group();pelvis.position.copy(local.pelvis||new THREE.Vector3());character.add(pelvis);
    const torso=new THREE.Group();torso.position.copy(local.chest||new THREE.Vector3(0,.44,0));character.add(torso);
    const torsoMesh=new THREE.Mesh(new THREE.CapsuleGeometry(.27,.30,6,12),mat(pal.gear,.68,.1));
    torsoMesh.scale.set(1.05,.92,.72);torsoMesh.position.set(0,.0,0);torsoMesh.castShadow=true;torso.add(torsoMesh);
    const chestMesh=new THREE.Mesh(new THREE.SphereGeometry(.30,16,10),mat(pal.gear,.68,.1));
    chestMesh.scale.set(1.18,.72,.68);chestMesh.position.set(0,.08,0);chestMesh.castShadow=true;torso.add(chestMesh);
    const shorts=new THREE.Mesh(new THREE.BoxGeometry(.42,.22,.32),mat(pal.gearDark||pal.gear,.72,.06));
    shorts.position.set(0,-.37,.0);shorts.castShadow=true;pelvis.add(shorts);
    if(pal.striped){
      [-.18,-.06,.06,.18].forEach((x,i)=>{
        const stripe=new THREE.Mesh(new THREE.BoxGeometry(.055,.57,.30),mat(i%2?"#f3f5f9":"#23262e",.78,.02));
        stripe.position.set(x,.0,.015);torso.add(stripe);
      });
    }

    const neck=new THREE.Group();neck.position.copy(local.neck?.clone().sub(local.chest)||new THREE.Vector3(0,.18,0));torso.add(neck);
    const head=new THREE.Group();head.position.copy(local.head?.clone().sub(local.neck)||new THREE.Vector3(0,.17,0));neck.add(head);
    const headMesh=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),mat(pal.skin,.68,.04));
    headMesh.position.y=idle;headMesh.castShadow=true;head.add(headMesh);
    const eyeMat=mat("#111319",.55,.02);
    [-.065,.065].forEach((x)=>{
      const eye=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),eyeMat);
      eye.position.set(x,.025,.176);head.add(eye);
    });
    const nose=new THREE.Mesh(new THREE.ConeGeometry(.022,.075,8),mat(pal.skin,.68,.03));
    nose.rotation.x=PI/2;nose.position.set(0,-.015,.205);head.add(nose);
    const neckMesh=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.12,4,8),mat(pal.skin,.68,.04));
    neckMesh.position.set(0,-.09,0);neck.add(neckMesh);

    const localBone=(group,a,b,r,color)=>{
      if(!a||!b)return;
      const va=a.clone(),vb=b.clone(),dir=vb.clone().sub(va),len=dir.length();
      if(len<.001)return;
      const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.001,len-r*2),4,8),mat(color,.62,.12));
      o.position.copy(va).add(vb).multiplyScalar(.5);
      o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
      o.castShadow=true;group.add(o);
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
    const bootR=bootL.clone();bootR.position.set(0,-.06,.07);ankleR.add(bootR);

    const memberPairs=[
      ["head",rig.head,rig.head,.19],
      ["torso",rig.chest,rig.pelvis,.24],
      ["armLUpper",rig.shoulderL,rig.armLElbow,.07],
      ["armLLower",rig.armLElbow,rig.armLHand,.06],
      ["armRUpper",rig.shoulderR,rig.armRElbow,.07],
      ["armRLower",rig.armRElbow,rig.armRHand,.06],
      ["legLUpper",rig.hipL,rig.legLKnee,.09],
      ["legLLower",rig.legLKnee,rig.legLAnkle,.075],
      ["legRUpper",rig.hipR,rig.legRKnee,.09],
      ["legRLower",rig.legRKnee,rig.legRAnkle,.075]
    ];
    memberPairs.forEach(([key,a,b,r])=>{
      const id=`member:${opts.sceneId||"scene"}:${opts.seed||1}:${key}`;
      const proxy=app.rapierPhysics?.getMemberProxy(id,a,b,r);
      app.rapierPhysics?.syncMember(proxy,a,b);
    });

    const lookAt=opts.lookAt;
    if(lookAt){
      const targetLocal=new THREE.Vector3(lookAt.x-live.x,lookAt.y-live.y,lookAt.z-live.z).applyQuaternion(inv);
      head.rotation.y=Math.atan2(targetLocal.x,targetLocal.z);
      head.rotation.x=Math.atan2(targetLocal.y,Math.hypot(targetLocal.x,targetLocal.z))*-.35;
    }
  }
  function ring(opts={}) {
    const w=opts.halfW||3.25,d=opts.halfD||2.3;
    box([w*2,.18,d*2],"#202b3a",[0,.02,0]);
    const surface=new THREE.Mesh(
      new THREE.BoxGeometry(w*2,.12,d*2),
      new THREE.MeshPhysicalMaterial({
        map:createRingSurfaceTexture(),roughness:.82,metalness:.03,
        clearcoat:.08,clearcoatRoughness:.45
      })
    );
    surface.position.set(0,.14,0);surface.receiveShadow=true;root.add(surface);
    [-1,1].forEach(sx=>[-1,1].forEach(sz=>box([.12,1.42,.12],"#596274",[sx*w,.72,sz*d])));
    [0.48,.8,1.12].forEach(y=>{
      const vibrate=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?0:Math.sin(performance.now()*.002+y*3)*.006;
      const a=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,w*2,8),mat("#d7dce6",.35,.15));a.position.set(0,y+vibrate,-d);a.rotation.z=PI/2;root.add(a);
      const b=a.clone();b.position.set(0,y-vibrate,d);root.add(b);
      const c=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,d*2,8),mat("#d7dce6",.35,.15));c.position.set(-w,y+vibrate,0);c.rotation.x=PI/2;root.add(c);
      const d2=c.clone();d2.position.set(w,y-vibrate,0);root.add(d2);
    });
  }
  function setupEnvironment() {
    if(environmentTexture)return;
    const canvas=document.createElement("canvas");
    canvas.width=512;canvas.height=256;
    const ctx=canvas.getContext("2d");
    const gradient=ctx.createLinearGradient(0,0,0,256);
    gradient.addColorStop(0,"#cbdcff");
    gradient.addColorStop(.45,"#7f8da8");
    gradient.addColorStop(.72,"#3c2d27");
    gradient.addColorStop(1,"#12151d");
    ctx.fillStyle=gradient;ctx.fillRect(0,0,512,256);
    const texture=new THREE.CanvasTexture(canvas);
    texture.mapping=THREE.EquirectangularReflectionMapping;
    const pmrem=new THREE.PMREMGenerator(renderer);
    environmentTexture=pmrem.fromEquirectangular(texture).texture;
    texture.dispose();pmrem.dispose();
  }
  function updateQuality(now) {
    frameSamples.push(now);
    if(frameSamples.length>60)frameSamples.shift();
    if(now-lastQualityCheck<1500)return;
    const avg=frameSamples.length>1?(frameSamples.at(-1)-frameSamples[0])/(frameSamples.length-1):16;
    const fps=1000/Math.max(1,avg);
    quality=fps<42?Math.max(.75,quality-.08):fps>55?Math.min(1,quality+.03):quality;
    lastQualityCheck=now;
  }
  function helpers(p, sceneId) {
    let actorCount=0;
    const generic=(x,y,z,sx,sy,sz,color)=>box([sx,sy,sz],color,[x,y,z]);
    return {
      p,actor(pose,palette,opts={}){actorCount+=1;actor(pose,palette,{...opts,duration:6,sceneId,seed:opts.seed!=null?opts.seed:actorCount});},
      ref(pose,opts={}){actorCount+=1;actor(pose,PALETTES.referee,{...opts,duration:6,sceneId,seed:opts.seed!=null?opts.seed:actorCount});},
      impact(x,y,z,pr,strength){if(pr<=0||pr>=1)return;const g=new THREE.BufferGeometry(),pts=[];for(let i=0;i<18;i++)pts.push(x+(Math.random()-.5)*.7,y+(Math.random()-.5)*.7,z+(Math.random()-.5)*.7);g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));root.add(new THREE.Points(g,new THREE.PointsMaterial({color:"#f2c14e",size:.035,transparent:true,opacity:clamp(strength||1,0,1)})));},
      ring,arena(){},ladder(){generic(0,.8,0,.08,2.8,.08,"#8995aa");},chair(){generic(0,.45,0,.42,.08,.42,"#9ba7be");},
      table(){generic(0,.72,0,1.45,.08,.78,"#d8d2c3");},briefcase(){generic(0,2.6,0,.54,.38,.16,"#c99b3c");},
      title(){generic(0,2.9,0,.48,.38,.06,"#d8ad36");},screen(){generic(0,3.35,-.2,2.3,.92,.08,"#101a30");},
      cage(){generic(0,1.5,0,7.2,3,.08,"#8b96aa");},cell(){generic(0,1.8,0,8.6,4.35,.08,"#59667d");},
      chamber(){generic(0,1.8,0,9,.12,9,"#59667d");},trash(){generic(0,.45,0,.55,.9,.55,"#59667d");},
      kendo(){generic(0,.7,0,.07,1.3,.07,"#b5a37a");},box:generic,
      quad(points,fill){const shape=new THREE.Shape();points.forEach((pt,i)=>i?shape.lineTo(pt.x,pt.z):shape.moveTo(pt.x,pt.z));const o=new THREE.Mesh(new THREE.ShapeGeometry(shape),mat(fill||"#7a8498",.7,.08));o.rotation.x=-PI/2;root.add(o);},
      beam(a,b,radius,color){const aa=Array.isArray(a)?vec(a[0],a[1],a[2]):a,bb=Array.isArray(b)?vec(b[0],b[1],b[2]):b;bone(aa,bb,radius,color);},
      sphere(point,radius,fill){const p=Array.isArray(point)?vec(point[0],point[1],point[2]):point;const o=new THREE.Mesh(new THREE.SphereGeometry(radius,12,8),mat(fill||"#7a8498",.65,.08));o.position.set(p.x,p.y,p.z);root.add(o);}
    };
  }
  function ensure(canvas,width,height,theme,withRing=true) {
    const palette=theme||app.eventTheme?.palette||{bg:"#070b15",key:"#d9e7ff",fill:"#8cb8ff",rim:"#f1d3ad"};
    const themeKey=[palette.bg,palette.key,palette.fill,palette.rim,withRing?"ring":"plain"].join("|");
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
      const spotlight=new THREE.SpotLight(palette.key||"#ffe2bd",3.2,14,Math.PI/7,.55,.7);
      spotlight.position.set(0,7,0);spotlight.target.position.set(0,.2,0);
      spotlight.castShadow=false;scene.add(spotlight);scene.add(spotlight.target);
      const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),mat("#101725",.92,.02));floor.rotation.x=-PI/2;floor.receiveShadow=true;stageRoot.add(floor);
      if(withRing)ring();
      camera=new THREE.PerspectiveCamera(40,width/height,.1,60);
      lastThemeKey=themeKey;
      if(!composer){
        composer=new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene,camera));
        bloomPass=new UnrealBloomPass(new THREE.Vector2(width,height),.12,.28,.78);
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
  function renderGuideSceneThree(canvas,width,height,sceneId,progress,view={}) {
    const def=guide.scenes[sceneId]||guide.scenes.singles,p=clamp(Number(progress)||0,0,1);actorPositions=[];
    if(lastSceneId&&lastSceneId!==sceneId)app.rapierPhysics?.reset?.(lastSceneId);
    lastSceneId=sceneId;
    ensure(canvas,width,height,view.theme||app.eventTheme?.palette,def.ring!==false);
    clearGroup(actorRoot);
    root=actorRoot;
    const base=def.cam||{},az=(base.azimuth??-.17)+Math.sin(p*TAU)*(base.sway??.045)+(Number(view.userYaw)||0),el=clamp((base.elevation??.33)+(Number(view.userPitch)||0),.08,1.3),dist=Math.max(4.2,(base.distance??7.3)+smooth(clamp(Math.sin(p*PI),0,1))*(base.dolly??-.16));
    def.build(helpers(p,sceneId),p);
    app.rapierPhysics?.step();
    const target=new THREE.Vector3(base.x||0,base.y??1,base.z||0);
    if(actorPositions.length){
      const avg=actorPositions.reduce((a,v)=>({x:a.x+v.x,y:a.y+v.y,z:a.z+v.z}),{x:0,y:0,z:0});
      avg.x/=actorPositions.length;avg.y/=actorPositions.length;avg.z/=actorPositions.length;
      target.x=lerp(target.x,avg.x,.35);target.y=lerp(target.y,avg.y,.28);target.z=lerp(target.z,avg.z,.35);
    }
    const targetPos=new THREE.Vector3(target.x+Math.sin(az)*Math.cos(el)*dist,target.y+Math.sin(el)*dist,target.z+Math.cos(az)*Math.cos(el)*dist);
    if(!cameraCurrent)cameraCurrent=targetPos.clone();
    const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    cameraCurrent.lerp(targetPos,reduce?1:.085);
    camera.position.copy(cameraCurrent);camera.lookAt(target);
    composer.render();
    if(p<.08&&!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches){
      const g=new THREE.BufferGeometry(),pts=[];
      for(let i=0;i<10;i++)pts.push((Math.random()-.5)*5,.1+Math.random()*1.2,(Math.random()-.5)*4);
      g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
      root.add(new THREE.Points(g,new THREE.PointsMaterial({color:"#d9e7ff",size:.018,transparent:true,opacity:.28})));
    }
    let phase=def.phases?.[0]?.label||"Pronto";
    for(const item of def.phases||[])if(p>=item.t)phase=item.label;
    return{id:sceneId,phase,label:def.title||sceneId};
  }
  guide.renderGuideSceneThree=renderGuideSceneThree;guide.threeReady=true;
  document.dispatchEvent(new CustomEvent("wwe-three-ready",{detail:{module:"guide"}}));
})();
