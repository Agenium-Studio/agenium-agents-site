export const palettes = [
  {
    "id": "sweet",
    "name": "Sweet",
    "note": "Pink, blush, peach, cyan, periwinkle & sage",
    "swatches": [
      "#FEFDFE", "#FE61A8", "#F1D6E9", "#F79270", "#54DDF6", "#7E91E6", "#A6B17C"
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
