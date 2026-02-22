"use client"

import Link from "next/link"

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
    return (
        <header className="h-[72px] lg:h-[88px] bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
            {/* Left side: Hamburger (Mobile) + Breadcrumbs (Desktop) */}
            <div className="flex items-center">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 mr-3 -ml-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors focus:outline-none"
                    aria-label="Toggle menu"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                </button>

                <div className="hidden md:flex items-center text-[15px] font-medium text-slate-500">
                    <Link href="/" className="hover:text-slate-800 transition-colors">Home</Link>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-2 text-slate-300">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                    <span className="text-slate-900">Dashboard</span>
                </div>

                {/* Mobile Dashboard Title */}
                <span className="md:hidden text-[17px] font-bold text-slate-900">Dashboard</span>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3 md:gap-6">
                <div className="hidden md:block relative">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.3-4.3" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-10 pr-4 py-2.5 bg-[#f8fafc] border-none rounded-full text-[14px] font-medium text-slate-900 placeholder-slate-400 w-[240px] focus:outline-none focus:ring-2 focus:ring-slate-200 transition-all"
                    />
                </div>

                {/* Mobile Search Icon */}
                <button className="md:hidden p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-full transition-colors focus:outline-none">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.3-4.3" />
                    </svg>
                </button>

                <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors focus:outline-none">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#fed7aa] text-[#b45309] font-bold text-sm flex items-center justify-center border-2 border-white shadow-sm overflow-hidden focus:outline-none shrink-0 ml-1">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </button>
            </div>
        </header>
    )
}
