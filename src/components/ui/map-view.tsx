"use client"

import { MapPin } from "lucide-react"

interface MapViewProps {
  location?: string
  className?: string
}

export function MapView({ location, className }: MapViewProps) {
  return (
    <div className={`relative rounded-xl border bg-muted flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-122.4194,37.7749,12,0/800x400?access_token=mock_token')] bg-cover bg-center opacity-50" />
      <div className="relative z-10 flex flex-col items-center text-center p-6 space-y-2">
        <div className="rounded-full bg-primary/20 p-3">
          <MapPin className="h-8 w-8 text-primary" />
        </div>
        <h4 className="font-bold text-lg">Interactive Map</h4>
        <p className="text-sm text-muted-foreground max-w-[200px]">
          {location || "San Francisco, CA"}
        </p>
        <p className="text-xs font-medium text-primary">Map integration requires Mapbox/Google Maps API Key</p>
      </div>
    </div>
  )
}
