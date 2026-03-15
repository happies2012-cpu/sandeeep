"use client"

import { useState } from "react"
import { Leaf, Info } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/form-elements"

interface CarbonCalculatorProps {
  fuelType: string
  distance?: number
}

export function CarbonCalculator({ fuelType, distance: initialDistance = 100 }: CarbonCalculatorProps) {
  const [distance, setDistance] = useState(initialDistance)

  // Emission factors (kg CO2 per km)
  const emissionFactors: Record<string, number> = {
    Petrol: 0.192,
    Diesel: 0.171,
    Hybrid: 0.105,
    Electric: 0.052, // Lifecycle emissions
  }

  const factor = emissionFactors[fuelType] || 0.192
  const totalEmissions = (distance * factor).toFixed(2)
  const treesSaved = ((distance * (emissionFactors.Petrol - factor)) / 21).toFixed(2) // 21kg CO2/year for a tree

  return (
    <div className="rounded-xl border bg-green-50/50 dark:bg-green-900/10 p-6 space-y-6">
      <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
        <Leaf className="h-5 w-5" />
        <h3 className="font-bold">Eco-Impact Calculator</h3>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <Label>Estimated Trip Distance</Label>
            <span className="font-medium">{distance} km</span>
          </div>
          <Slider
            min={10}
            max={1000}
            step={10}
            value={[distance]}
            onValueChange={(vals) => setDistance(vals[0])}
            className="py-4"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-white dark:bg-card border shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{totalEmissions}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">kg CO2 Emissions</p>
          </div>
          <div className="p-4 rounded-lg bg-white dark:bg-card border shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{parseFloat(treesSaved) > 0 ? treesSaved : '0.00'}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">Trees Offset Equiv.</p>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-white/50 dark:bg-black/20 text-[10px] text-muted-foreground">
          <Info className="h-3 w-3 shrink-0 mt-0.5" />
          <p>Calculated based on standard {fuelType} emission factors. Actual results may vary based on driving style and conditions.</p>
        </div>
      </div>
    </div>
  )
}
