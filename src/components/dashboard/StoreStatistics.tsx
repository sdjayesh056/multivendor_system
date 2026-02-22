"use client"

export function StoreStatistics() {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-[17px] font-bold text-slate-900 mb-2">Store Statistics</h3>
            <p className="text-[14px] text-slate-500 mb-6">Overview of your inventory status.</p>

            <div className="space-y-4">
                <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#16a34a]"></span>
                        <span className="text-[15px] font-medium text-slate-700">Approved Products</span>
                    </div>
                    <span className="text-[18px] font-bold text-[#16a34a]">45</span>
                </div>

                <div className="bg-[#fffbeb] border border-[#fef08a] rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#d97706]"></span>
                        <span className="text-[15px] font-medium text-slate-700">Pending Review</span>
                    </div>
                    <span className="text-[18px] font-bold text-[#d97706]">5</span>
                </div>

                <div className="bg-[#fef2f2] border border-[#fecaca] rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#dc2626]"></span>
                        <span className="text-[15px] font-medium text-slate-700">Disabled</span>
                    </div>
                    <span className="text-[18px] font-bold text-[#dc2626]">2</span>
                </div>
            </div>
        </div>
    )
}
