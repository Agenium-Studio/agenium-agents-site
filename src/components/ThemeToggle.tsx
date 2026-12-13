import { useEffect, useId, useRef, useState } from 'react'
import type { Theme } from '../hooks/useTheme'
import { palettes, type Palette } from '../data/palettes'
import type { CSSProperties } from 'react'

const modes = [
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
  { value: 'system', label: 'Auto', icon: 'monitor' },
] as const

type IconName = 'sun' | 'moon' | 'monitor' | 'check'
function ThemeIcon({ name }: { name: IconName }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name === 'sun' && <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/></>}
    {name === 'moon' && <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>}
    {name === 'monitor' && <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>}
    {name === 'check' && <path d="m5 12 4 4L19 6"/>}
  </svg>
}

export function ThemeToggle({ theme, onChange, palette, onPaletteChange }: { theme: Theme; onChange: (value: Theme) => void; palette: Palette; onPaletteChange: (value: Palette) => void }) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const dark = theme === 'dark' || (theme === 'system' && systemDark)
  const current = modes.find(mode => mode.value === theme) ?? modes[2]
  const currentPalette = palettes.find(item => item.id === palette) ?? palettes[0]

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemDark(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector<HTMLInputElement>('input:checked')?.focus({ preventScroll: true })
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return <div className="theme-picker" ref={root} onBlur={event => {
    if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <button ref={trigger} type="button" className="theme-trigger" aria-label={`Theme settings (${currentPalette.name}, ${current.label})`} title={`Theme settings (${currentPalette.name}, ${current.label})`} aria-expanded={open} aria-controls={id} aria-haspopup="dialog" onClick={() => setOpen(value => !value)}>
      <span className="theme-trigger-icon" key={dark ? 'moon' : 'sun'}><ThemeIcon name={dark ? 'moon' : 'sun'}/></span>
      <span className="theme-picker-dot" aria-hidden="true"/>
    </button>
    {open && <div ref={panel} id={id} className="theme-panel" role="dialog" aria-label="Theme settings">
      <div className="theme-panel-heading"><strong>Appearance</strong><span>Make it yours.</span></div>
      <fieldset className="theme-field"><legend>Mode</legend><div className="theme-modes">
        {modes.map(mode => <label key={mode.value} className="theme-mode">
          <input type="radio" name={id + "-mode"} value={mode.value} checked={theme === mode.value} onChange={() => onChange(mode.value)}/>
          <span><ThemeIcon name={mode.icon}/>{mode.label}</span>
        </label>)}
      </div></fieldset>
      <fieldset className="theme-field theme-palette-field"><legend>Palette</legend><div className="theme-palettes">
        {palettes.map(item => <label key={item.id} className="theme-palette-option">
          <input type="radio" name={id + "-palette"} value={item.id} checked={palette === item.id} onChange={() => onPaletteChange(item.id)}/>
          <span className="theme-palette">
            <span className="theme-palette-swatch" style={{background: 'conic-gradient(' + [...item.swatches, item.swatches[0]].join(',') + ')'} as CSSProperties} aria-hidden="true"/>
            <span><strong>{item.name}</strong><small>{item.note}</small></span>
            <span className="theme-palette-check"><ThemeIcon name="check"/></span>
          </span>
        </label>)}
      </div></fieldset>
      <p className="theme-note">{theme === 'system' ? `${currentPalette.name} · Following your device (${dark ? 'Dark' : 'Light'})` : `${currentPalette.name} · ${current.label} mode`}</p>
    </div>}
  </div>
}
