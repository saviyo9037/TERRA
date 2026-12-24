'use client';
import {useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function Animations(){
 useLayoutEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.set('.hero-photo',{scale:1.08});
   const tl=gsap.timeline({defaults:{ease:'power3.out'}});
   tl.to('.hero-photo',{scale:1,duration:1.6},0)
    .from('.hero-line',{yPercent:110,opacity:0,duration:1.1,stagger:.13},.12)
    .from('.hero-intro, .hero-cta',{opacity:0,y:18,duration:.7,stagger:.12},.6)
    .from('.hero-foot',{opacity:0,duration:.7},.9);
   gsap.to('.hero-photo',{yPercent:14,scale:1.12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.9}});
   gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.from(el,{y:38,opacity:0,duration:.95,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
   gsap.utils.toArray<HTMLElement>('.property').forEach((el,i)=>gsap.from(el,{y:24,opacity:0,duration:.75,delay:(i%3)*.08,scrollTrigger:{trigger:el,start:'top 96%',once:true}}));
   gsap.from('.model-shell',{scale:.96,opacity:0,duration:.95,ease:'power2.out',scrollTrigger:{trigger:'.model-shell',start:'top 90%',once:true}});
  });
  return ()=>mm.revert();
 },[]);
 return null;
}
