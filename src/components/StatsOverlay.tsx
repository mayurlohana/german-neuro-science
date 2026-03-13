export function StatsOverlay() {
    return (
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-[1000] pointer-events-none">
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-xl flex gap-8 pointer-events-auto">
                <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Registered</p>
                    <p className="text-2xl font-black text-primary">1,248</p>
                </div>
                <div className="w-px bg-slate-300 dark:bg-slate-600 my-1"></div>
                <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Institutions</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">84</p>
                </div>
            </div>
            <div className="flex flex-col items-end gap-2 pointer-events-auto">
                <div className="flex -space-x-3">
                    <img alt="Organization" className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 object-cover" src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=100&q=80" />
                    <img alt="Organization" className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 object-cover" src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=100&q=80" />
                    <img alt="Organization" className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 object-cover" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=100&q=80" />
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-700 dark:text-slate-300">+241</div>
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400 bg-white/60 dark:bg-slate-900/60 backdrop-blur px-2 py-1 rounded">Recently joined from Hamburg</p>
            </div>
        </div>
    )
}
