"use client"

export function PortfolioChart() {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm xl:col-span-2 flex flex-col relative overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-6 relative z-10 gap-4 sm:gap-0">
                <div>
                    <h3 className="text-[17px] font-bold text-slate-900 mb-1">My Portfolio</h3>
                    <p className="text-[14px] text-slate-500">Sales performance over the last 30 days</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-[28px] font-bold text-slate-900 tracking-tight">$12,450.00</div>
                    <div className="bg-[#ccfbf1] text-[#0f766e] px-2 py-1 rounded text-[13px] font-bold flex items-center gap-1">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M23 6l-9.5 9.5-5-5L1 18" />
                            <path d="M17 6h6v6" />
                        </svg>
                        15%
                    </div>
                </div>
            </div>

            <div className="flex-1 min-h-[240px] relative w-full mt-4 bg-[#f8fafc] rounded-xl overflow-hidden border border-slate-100">
                {/* Chart SVG Mock */}
                <svg viewBox="0 0 800 240" preserveAspectRatio="none" className="w-full h-full absolute bottom-0 left-0">
                    <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M0,180 C100,140 160,165 250,160 C360,150 420,60 520,70 C620,80 660,110 720,105 C760,100 780,50 800,40 L800,240 L0,240 Z"
                        fill="url(#chartGradient)"
                    />
                    <path
                        d="M0,180 C100,140 160,165 250,160 C360,150 420,60 520,70 C620,80 660,110 720,105 C760,100 780,50 800,40"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                </svg>

                {/* X Axis Labels */}
                <div className="absolute bottom-4 left-0 w-full flex justify-between px-8 text-[12px] font-medium text-slate-400">
                    <span>May 01</span>
                    <span>May 05</span>
                    <span>May 10</span>
                    <span>May 15</span>
                    <span>May 20</span>
                    <span>May 25</span>
                    <span>May 30</span>
                </div>
            </div>
        </div>
    )
}
