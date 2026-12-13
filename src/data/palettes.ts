export const palettes = [
  {
    "id": "sweet",
    "name": "Sweet",
    "note": "Ocean blue, orchid, cyan & golden orange",
    "swatches": [
      "#225C92", "#18C0EE", "#C44DAD", "#F99D15",
      "#C84522", "#1D2D35", "#B5B3C2", "#EEEEEF"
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
