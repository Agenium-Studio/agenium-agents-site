import { useEffect, useState } from 'react'
export type Theme='system'|'light'|'dark'
function isTheme(value:unknown):value is Theme{return value==='system'||value==='light'||value==='dark'}
export function useTheme(){
 const [theme,setTheme]=useState<Theme>(()=>{const value=document.documentElement.dataset.theme;return isTheme(value)?value:'system'})
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('agenium-theme',theme)}catch{/* blocked storage: theme still applies */}},[theme])
 return {theme,setTheme}
}
