"use client"

import { Input, Label } from "@/components/ui/form-elements";
import { Button } from "@/components/ui/button";

interface CarFiltersProps {
    onFilterChange: (filters: any) => void;
}

export function CarFilters({ onFilterChange }: CarFiltersProps) {
    return (
        <div className="space-y-6 rounded-xl border bg-card p-6 shadow-sm">
            <div>
                <h3 className="font-semibold mb-4">Filters</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="search">Search</Label>
                        <Input id="search" placeholder="Make, model..." />
                    </div>

                    <div className="space-y-2">
                        <Label>Car Type</Label>
                        <select className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                            <option value="">All Types</option>
                            <option value="suv">SUV</option>
                            <option value="sedan">Sedan</option>
                            <option value="luxury">Luxury</option>
                            <option value="electric">Electric</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <Label>Transmission</Label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-gray-300" />
                                Automatic
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-gray-300" />
                                Manual
                            </label>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Price Range (per day)</Label>
                        <div className="flex items-center gap-2">
                            <Input type="number" placeholder="Min" className="h-8" />
                            <span className="text-muted-foreground">-</span>
                            <Input type="number" placeholder="Max" className="h-8" />
                        </div>
                    </div>
                </div>
            </div>
            <Button className="w-full">Apply Filters</Button>
        </div>
    );
}
