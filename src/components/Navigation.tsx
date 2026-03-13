import { BrainCircuit } from 'lucide-react'

export function Navigation() {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark px-8 z-20">
            <div className="flex items-center gap-3">
                <div className="text-primary flex items-center justify-center">
                    <BrainCircuit size={32} />
                </div>
                <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    German Neuroscience <span className="text-primary">Community</span>
                </h1>
            </div>
            <div className="flex items-center gap-8">
                <nav className="hidden md:flex items-center gap-6">
                    <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Directory</a>
                    <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Events</a>
                    <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Publications</a>
                    <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">About</a>
                </nav>
                <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
                <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold transition-all hover:bg-primary/90">
                    Login
                </button>
            </div>
        </header>
    )
}
