"use client"

export function StoreFinancials() {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col">
            <h3 className="text-[17px] font-bold text-slate-900 mb-8">Store Financials</h3>

            <div className="space-y-6 flex-1">
                <div className="bg-[#f8fafc] rounded-xl p-5 border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-[13px] font-semibold text-slate-500 mb-1">Total Earnings</p>
                        <p className="text-[24px] font-bold text-slate-900 tracking-tight">$10,200.00</p>
                    </div>
                    <div className="w-12 h-12 bg-[#e0f2fe] rounded-xl flex items-center justify-center text-[#0284c7]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="5" width="20" height="14" rx="2" />
                            <line x1="2" y1="10" x2="22" y2="10" />
                        </svg>
                    </div>
                </div>

                <div className="bg-[#f8fafc] rounded-xl p-5 border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-[13px] font-semibold text-slate-500 mb-1">Admin Commission</p>
                        <p className="text-[24px] font-bold text-slate-900 tracking-tight">$2,250.00</p>
                    </div>
                    <div className="w-12 h-12 bg-[#ffedd5] rounded-xl flex items-center justify-center text-[#ea580c]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="6" width="20" height="12" rx="2" />
                            <circle cx="12" cy="12" r="2" />
                            <path d="M6 12h.01M18 12h.01" />
                        </svg>
                    </div>
                </div>
            </div>

            <button className="w-full bg-[#1d73f1] hover:bg-[#1864d6] text-white font-semibold py-3.5 rounded-lg mt-8 transition-colors text-[15px]">
                Withdraw Funds
            </button>
        </div>
    )
}
