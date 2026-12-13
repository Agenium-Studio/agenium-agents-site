import { useEffect, useState } from 'react'
import { isPalette, type Palette } from '../data/palettes'
export type Theme='system'|'light'|'dark'
function isTheme(value:unknown):value is Theme{return value==='system'||value==='light'||value==='dark'}
export function useTheme(){
 const [theme,setTheme]=useState<Theme>(()=>{const value=document.documentElement.dataset.theme;return isTheme(value)?value:'system'})
 const [palette,setPalette]=useState<Palette>(()=>{const value=document.documentElement.dataset.palette;return isPalette(value)?value:'aurora'})
 useEffect(()=>{
  document.documentElement.dataset.theme=theme
  document.documentElement.dataset.palette=palette
  try{localStorage.setItem('agenium-theme',theme);localStorage.setItem('agenium-palette',palette)}catch{/* blocked storage: preferences still apply */}
 },[theme,palette])
 useEffect(()=>{
  function sync(event:StorageEvent){
   if(event.key==='agenium-theme'||event.key===null){setTheme(isTheme(event.newValue)?event.newValue:'system')}
   if(event.key==='agenium-palette'||event.key===null){setPalette(isPalette(event.newValue)?event.newValue:'aurora')}
  }
  window.addEventListener('storage',sync)
  return ()=>window.removeEventListener('storage',sync)
 },[])
 return {theme,setTheme,palette,setPalette}
}
