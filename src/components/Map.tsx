'use client'

import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { Building2, Building, Tag, Filter } from 'lucide-react'
import { useState } from 'react'
import { MOCK_ORGANIZATIONS, AVAILABLE_TAGS } from '@/lib/data'

// Fix Leaflet's default icon paths
const customIcon = L.divIcon({
    className: 'bg-transparent',
    html: `<div class="bg-primary w-4 h-4 rounded-full ring-4 ring-primary/30 flex items-center justify-center">
    <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
  </div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
})

export default function Map() {
    const [activeType, setActiveType] = useState<'all' | 'institution' | 'company'>('all')
    const [activeTags, setActiveTags] = useState<string[]>([])
    const [isFilterOpen, setIsFilterOpen] = useState(false)

    const toggleType = (type: 'institution' | 'company') => {
        setActiveType(prev => prev === type ? 'all' : type)
    }

    const toggleTag = (tag: string) => {
        setActiveTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        )
    }

    const filteredOrganizations = MOCK_ORGANIZATIONS.filter(org => {
        const matchesType = activeType === 'all' || org.type === activeType
        const matchesTags = activeTags.length === 0 || activeTags.every(tag => org.tags.includes(tag as any))
        return matchesType && matchesTags && org.lat && org.lng
    })

    return (
        <div className="hidden lg:block flex-1 relative bg-slate-100 dark:bg-slate-900 overflow-hidden z-0 h-full w-full">

            {/* Filter Overlays */}
            <div className="absolute top-6 left-6 z-[1000] flex flex-col gap-2 max-w-[400px] pointer-events-none">

                {/* Main Filter Toggle */}
                <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-lg shadow-md text-sm font-bold text-slate-800 dark:text-slate-100 hover:text-primary transition-colors border border-transparent pointer-events-auto w-max"
                >
                    <Filter className="w-4 h-4" />
                    Filters
                    <span className="bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1 font-black">
                        {activeType !== 'all' ? 1 : 0 + activeTags.length}
                    </span>
                </button>

                {/* Dropdown Menu */}
                {isFilterOpen && (
                    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-4 pointer-events-auto flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">

                        <div className="flex flex-col gap-2">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Organization Type</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => toggleType('institution')}
                                    className={`flex-1 flex justify-center items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-all border ${activeType === 'institution'
                                        ? 'bg-primary/10 text-primary border-primary/30'
                                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-100 dark:hover:bg-slate-700'
                                        }`}
                                >
                                    <Building className="w-4 h-4" />
                                    Institutions
                                </button>
                                <button
                                    onClick={() => toggleType('company')}
                                    className={`flex-1 flex justify-center items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-all border ${activeType === 'company'
                                        ? 'bg-primary/10 text-primary border-primary/30'
                                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-100 dark:hover:bg-slate-700'
                                        }`}
                                >
                                    <Building2 className="w-4 h-4" />
                                    Companies
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Research Tags</h3>
                            <div className="flex flex-wrap gap-1.5">
                                {AVAILABLE_TAGS.map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => toggleTag(tag)}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${activeTags.includes(tag)
                                            ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-800 dark:border-slate-100'
                                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        <Tag className="w-3 h-3" />
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                )}
            </div>

            <MapContainer
                center={[51.165691, 10.451526]}
                zoom={6}
                zoomControl={false}
                className="w-full h-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                <ZoomControl position="topright" />

                {filteredOrganizations.map(org => (
                    <Marker key={org.id} position={[org.lat!, org.lng!]} icon={customIcon}>
                        <Popup>
                            <div className="font-bold text-sm mb-1">{org.name}</div>
                            <div className="text-xs text-slate-500 capitalize mb-2">{org.type} • {org.city}</div>
                            <div className="flex flex-wrap gap-1">
                                {org.tags.map(tag => (
                                    <span key={tag} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] px-2 py-0.5 rounded font-semibold">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    )
}
