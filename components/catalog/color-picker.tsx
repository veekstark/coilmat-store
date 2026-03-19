"use client"

import { cn } from "@/lib/utils"

interface ColorOption {
  id: string
  name: string
  hex: string
}

interface ColorPickerProps {
  colors: readonly ColorOption[]
  selected: string
  onChange: (colorId: string) => void
}

export function ColorPicker({ colors, selected, onChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {colors.map((color) => (
        <button
          key={color.id}
          type="button"
          onClick={() => onChange(color.id)}
          className={cn(
            "group relative size-10 rounded-full transition-all duration-200",
            "ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            selected === color.id
              ? "ring-2 ring-primary ring-offset-2 scale-110"
              : "hover:scale-110 hover:ring-2 hover:ring-muted-foreground/50 hover:ring-offset-1"
          )}
          title={color.name}
        >
          <span
            className="block size-full rounded-full border border-white/20"
            style={{ backgroundColor: color.hex }}
          />
          <span
            className={cn(
              "absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground whitespace-nowrap",
              "opacity-0 transition-opacity group-hover:opacity-100",
              selected === color.id && "opacity-100 text-foreground font-medium"
            )}
          >
            {color.name}
          </span>
        </button>
      ))}
    </div>
  )
}
