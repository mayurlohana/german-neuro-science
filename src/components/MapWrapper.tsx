'use client'

import dynamic from 'next/dynamic'

const Map = dynamic(
    () => import('./Map'),
    { ssr: false, loading: () => <div className="hidden lg:block flex-1 bg-slate-100 dark:bg-slate-900 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div></div> }
)

export function MapWrapper() {
    return <Map />
}
