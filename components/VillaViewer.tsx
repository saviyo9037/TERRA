'use client';
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {SVGRenderer} from 'three/addons/renderers/SVGRenderer.js';

type ViewerActions={rotate:(angle:number)=>void;zoom:(delta:number)=>void;reset:()=>void;setNight:(night:boolean)=>void;setRoof:(visible:boolean)=>void};
export default function VillaViewer(){
 const host=useRef<HTMLDivElement>(null);const actions=useRef<ViewerActions|null>(null);
 const [night,setNight]=useState(false),[roof,setRoof]=useState(true),[fallback,setFallback]=useState(false),[ready,setReady]=useState(false);
 useEffect(()=>{
  const node=host.current;if(!node)return;
  let renderer:THREE.WebGLRenderer|SVGRenderer;
  let svgFallback=false;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;}catch{const svg=new SVGRenderer();svg.setQuality('high');svg.setPrecision(2);renderer=svg;svgFallback=true;setFallback(true);}
  const scene=new THREE.Scene();scene.background=new THREE.Color('#dce4d9');scene.fog=new THREE.Fog('#dce4d9',26,70);
  const camera=new THREE.PerspectiveCamera(38,1,.1,100);
  const initial=new THREE.Vector3(13,10,15);camera.position.copy(initial);
  const controls=new OrbitControls(camera,renderer.domElement as unknown as HTMLElement);controls.target.set(0,1.3,0);controls.enablePan=false;controls.enableZoom=false;controls.minPolarAngle=.24;controls.maxPolarAngle=Math.PI/2.04;controls.rotateSpeed=.65;controls.update();
  node.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label','Interactive architectural model of a modern courtyard villa');renderer.domElement.setAttribute('role','img');
  const ambient=new THREE.HemisphereLight('#f9f3e6','#667b64',2.4);scene.add(ambient);const fill=new THREE.AmbientLight('#f1eadc',svgFallback?.7:0);scene.add(fill);
  const sun=new THREE.DirectionalLight('#fff0cd',svgFallback?.75:3.4);sun.position.set(-8,14,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-10;sun.shadow.camera.right=10;sun.shadow.camera.top=10;sun.shadow.camera.bottom=-10;sun.shadow.normalBias=.03;scene.add(sun);
  const warm=new THREE.PointLight('#ffb968',0,13);warm.position.set(1,2.2,1.1);scene.add(warm);
  const matte=(c:string,rough=.75)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:0});
  const concrete=matte('#d4cbb7'),stone=matte('#999b88'),wood=matte('#a46e42'),dark=matte('#243831'),paving=matte('#b2ae98'),grass=matte('#7e916a'),water=new THREE.MeshStandardMaterial({color:'#4e9e9c',metalness:.25,roughness:.19}),glass=new THREE.MeshStandardMaterial({color:'#8aafa5',roughness:.15,metalness:.15,transparent:true,opacity:.5,depthWrite:false}),floor=matte('#d7c9aa'),foliage=matte('#58784c'),lightFoliage=matte('#76935e'),trunk=matte('#8a6c4b'),cushion=matte('#ebe2cd'),interior=matte('#c49a68');
  const building=new THREE.Group(),roofGroup=new THREE.Group();scene.add(building,roofGroup);
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material,parent:THREE.Object3D=building)=>{
   const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh
  };
  // Site, courtyard terrace and raised stone foundation.
  box(13,.32,10,0,-.2,0,grass);box(27,.15,27,0,-.42,0,matte('#c7d3c0'),scene);
  box(10.8,.18,7.6,0,.04,-.3,paving);box(8.4,.26,4.7,.2,.21,-1.4,concrete);box(8.2,.08,4.5,.2,.38,-1.4,floor);
  // Two wings of a modern pavilion with floor-to-ceiling glazing.
  box(8.5,2.6,.25,.2,1.73,-3.65,stone);
  box(.22,2.6,4.5,-3.9,1.73,-1.4,concrete);
  box(.22,2.6,4.5,4.3,1.73,-1.4,concrete);
  box(.16,2.6,4.3,1.15,1.73,-1.4,concrete);
  for(let i=0;i<5;i++){const x=-3.42+i*.91;box(.79,2.42,.055,x,1.7,.84,glass);box(.055,2.56,.09,x-.43,1.72,.87,dark)}
  box(.06,2.6,.09,1.12,1.72,.87,dark);
  for(let i=0;i<3;i++){const x=1.74+i*.87;box(.78,2.42,.055,x,1.7,.84,glass);box(.055,2.56,.09,x-.44,1.72,.87,dark)}
  box(.07,2.6,.08,4.25,1.72,.87,dark);
  // Overhanging floating concrete roof, terrace pergola and wooden sunscreen.
  box(9.2,.28,5.5,.2,3.16,-1.4,concrete,roofGroup);
  box(4.2,.18,1.9,-1.55,2.99,2.05,dark,roofGroup);
  for(let i=0;i<9;i++)box(.10,.11,2.06,-3.5+i*.48,2.87,2.05,wood,roofGroup);
  for(const x of [-3.58,.48])box(.13,2.65,.13,x,1.53,2.9,dark);
  for(let i=0;i<11;i++)box(.085,2.55,.16,4.42,1.71,-3.45+i*.4,wood);
  // Interior furniture visible through glass; roof may be removed to inspect.
  box(2.0,.34,.75,-2.5,.62,-2.65,cushion);box(2.0,.54,.18,-2.5,.85,-2.93,cushion);
  box(.9,.24,.65,-2.5,.55,-1.55,wood);box(1.1,.7,.43,.4,.75,-2.9,interior);
  box(1.8,.34,1.8,2.75,.61,-2.6,cushion);box(1.9,.1,1.45,2.75,.83,-2.8,interior);
  box(.65,.68,.36,3.9,.74,-2.9,wood);
  // A sunken pool with rim and shallow steps.
  box(5.5,.18,2.6,1.9,.05,3.15,stone);box(5.22,.07,2.32,1.9,.18,3.15,water);
  box(.7,.08,2.1,-.31,.22,3.15,concrete);box(.37,.08,2.1,.32,.21,3.15,concrete);
  box(.8,.13,1.55,-2.55,.29,3.78,wood);box(.68,.16,1.18,-2.55,.41,3.6,cushion);
  box(.55,.12,.55,-1.75,.3,3.8,wood);
  // Low-poly palms and individually shaped canopies.
  function tree(x:number,z:number,scale:number){const group=new THREE.Group();group.position.set(x,0,z);group.scale.setScalar(scale);building.add(group);const stem=new THREE.Mesh(new THREE.CylinderGeometry(.09,.15,2.65,9),trunk);stem.position.y=1.3;stem.rotation.z=.09;stem.castShadow=true;group.add(stem);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;const leaf=new THREE.Mesh(new THREE.SphereGeometry(1,svgFallback?5:10,svgFallback?3:6),i%2?foliage:lightFoliage);leaf.scale.set(.22,.12,.95);leaf.position.set(Math.sin(a)*.62,2.58+(i%2)*.12,Math.cos(a)*.62);leaf.rotation.y=a;leaf.rotation.x=.18;leaf.castShadow=true;group.add(leaf)}}
  tree(-5.3,2.1,1.1);tree(5.6,-2.8,1.03);tree(-4.8,-3.9,.83);tree(5.4,3.62,.72);
  for(const [x,z] of [[-5,4],[-5,-1],[5.3,1],[3.8,-3.9],[-1,-4.3]]){const shrub=new THREE.Mesh(new THREE.IcosahedronGeometry(.38,1),foliage);shrub.position.set(x,.21,z);shrub.scale.set(1.3,.65,1);shrub.castShadow=true;building.add(shrub)}
  const render=()=>renderer.render(scene,camera);
  const resize=()=>{const {width,height}=node.getBoundingClientRect();if(!width||!height)return;camera.aspect=width/height;camera.updateProjectionMatrix();if(renderer instanceof THREE.WebGLRenderer)renderer.setSize(width,height,false);else renderer.setSize(width,height);render()};
  const observer=new ResizeObserver(resize);observer.observe(node);controls.addEventListener('change',render);
  const rotate=(angle:number)=>{const offset=camera.position.clone().sub(controls.target);offset.applyAxisAngle(new THREE.Vector3(0,1,0),angle);camera.position.copy(controls.target).add(offset);controls.update();render()};
  actions.current={rotate,zoom(delta){const offset=camera.position.clone().sub(controls.target);offset.setLength(THREE.MathUtils.clamp(offset.length()*delta,9,27));camera.position.copy(controls.target).add(offset);controls.update();render()},reset(){camera.position.copy(initial);controls.update();render()},setNight(value){scene.background=new THREE.Color(value?'#263e45':'#dce4d9');scene.fog=new THREE.Fog(value?'#263e45':'#dce4d9',26,70);sun.intensity=svgFallback?(value?.2:.75):(value?.5:3.4);ambient.intensity=value?1.15:2.4;fill.intensity=svgFallback?(value?.3:.7):0;warm.intensity=value?(svgFallback?1.8:32):0;glass.color.set(value?'#eab77a':'#8aafa5');glass.opacity=value?.7:.5;render()},setRoof(visible){roofGroup.visible=visible;render()}};
  resize();setReady(true);
  return()=>{observer.disconnect();controls.removeEventListener('change',render);controls.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});if(renderer instanceof THREE.WebGLRenderer)renderer.dispose();else renderer.clear();renderer.domElement.remove();actions.current=null}
 },[]);
 return <div className={'viewer '+(night?'night':'')}><div className="viewer-top"><span>COURTYARD VILLA <small>{fallback?'Interactive lightweight model':'Interactive concept model'}</small></span><div className="viewer-toggle" aria-label="Lighting"><button className={!night?'selected':''} aria-pressed={!night} onClick={()=>{setNight(false);actions.current?.setNight(false)}} disabled={!ready}>Day</button><button className={night?'selected':''} aria-pressed={night} onClick={()=>{setNight(true);actions.current?.setNight(true)}} disabled={!ready}>Night</button></div></div><div ref={host} className="viewer-canvas">{!ready&&<div className="viewer-fallback">Loading architectural model…</div>}</div><div className="viewer-bottom"><p>Drag to orbit · use controls to zoom and rotate</p><div className="viewer-buttons"><button disabled={!ready} onClick={()=>actions.current?.rotate(-Math.PI/6)} aria-label="Rotate left">↶</button><button disabled={!ready} onClick={()=>actions.current?.rotate(Math.PI/6)} aria-label="Rotate right">↷</button><button disabled={!ready} onClick={()=>actions.current?.zoom(.87)} aria-label="Zoom in">+</button><button disabled={!ready} onClick={()=>actions.current?.zoom(1.15)} aria-label="Zoom out">−</button><button disabled={!ready} onClick={()=>{setRoof(!roof);actions.current?.setRoof(!roof)}} aria-pressed={!roof}>{roof?'Lift roof':'Show roof'}</button><button disabled={!ready} onClick={()=>actions.current?.reset()}>Reset</button></div></div></div>
}
