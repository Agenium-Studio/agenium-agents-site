import { useEffect } from 'react'
export function useReveal(routeKey=false){
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let observer:IntersectionObserver|undefined
  const items=Array.from(document.querySelectorAll('.reveal'))
  function reset(){observer?.disconnect();items.forEach(el=>el.classList.remove('pending'));document.documentElement.classList.remove('js')}
  function setup(){reset();if(media.matches)return;document.documentElement.classList.add('js');observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer?.unobserve(entry.target)}})},{threshold:.08});items.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('pending');observer?.observe(el)}})}
  setup();media.addEventListener('change',setup)
  return ()=>{media.removeEventListener('change',setup);reset()}
 },[routeKey])
}
