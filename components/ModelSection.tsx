'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
const VillaViewer=dynamic(()=>import('./VillaViewer'),{ssr:false,loading:()=> <div className="viewer loading-viewer">Preparing 3D experience…</div>});
export default function ModelSection({onPlan}:{onPlan:()=>void}){
 const section=useRef<HTMLElement>(null);const [show,setShow]=useState(false);
 useEffect(()=>{const target=section.current;if(!target)return;const ob=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setShow(true);ob.disconnect()}},{rootMargin:'320px'});ob.observe(target);return()=>ob.disconnect()},[]);
 return <section id="experience" className="model-section" ref={section}><div className="container"><div className="section-head reveal"><div><p className="eyebrow light"><span/> THE INTERACTIVE STUDIO</p><h2>Architecture,<br/><em>in your hands.</em></h2></div><p>Step beyond the photograph. Rotate our original architectural concept, explore the interior and see how light transforms it from day to night.</p></div><div className="model-shell">{show?<VillaViewer/>:<div className="viewer loading-viewer">Scroll to explore the 3D villa</div>}</div><div className="model-footer"><span>Illustrative 3D model · not a measured architectural drawing.</span><button className="primary outline" onClick={onPlan}>Explore floor plan</button></div></div></section>
}
