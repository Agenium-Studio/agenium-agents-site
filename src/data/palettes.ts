export const palettes = [
  {
    "id": "sweet",
    "name": "Sweet",
    "note": "Electric violet, magenta, blue & candy cyan",
    "swatches": ["#6833E7", "#B82AB2", "#4952FE", "#22CAF4", "#E92967", "#F99D15"]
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
