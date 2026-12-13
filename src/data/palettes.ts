export const palettes = [
  {
    "id": "aurora",
    "name": "Aurora",
    "note": "Lavender, indigo & iridescent glow",
    "swatches": [
      "#6146d9",
      "#d9d4ff",
      "#8366ed"
    ]
  },
  {
    "id": "graphite",
    "name": "Graphite",
    "note": "Monochrome, silver & charcoal",
    "swatches": [
      "#24252a",
      "#8c8c96",
      "#e4e4e7"
    ]
  },
  {
    "id": "forest",
    "name": "Forest",
    "note": "Evergreen, sage & fresh mint",
    "swatches": [
      "#365c2c",
      "#b5d9a5",
      "#7de2d3"
    ]
  }
] as const
export type Palette = typeof palettes[number]['id']
export function isPalette(value:unknown):value is Palette{return palettes.some(p=>p.id===value)}
