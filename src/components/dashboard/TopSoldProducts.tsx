"use client"

export function TopSoldProducts() {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm xl:col-span-2 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-[17px] font-bold text-slate-900">Top Sold Products</h3>
                <a href="#" className="text-[14px] font-semibold text-[#1d73f1] hover:underline">View All</a>
            </div>

            <div className="flex-1 overflow-x-auto">
                <table className="w-full min-w-[500px]">
                    <thead>
                        <tr className="bg-[#f8fafc] border-y border-slate-100 text-[12px] font-bold text-slate-500 tracking-wider">
                            <th className="text-left py-3 px-4 rounded-l-lg">PRODUCT</th>
                            <th className="text-left py-3 px-4">PRICE</th>
                            <th className="text-left py-3 px-4">QTY SOLD</th>
                            <th className="text-right py-3 px-4 rounded-r-lg">SALES</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr>
                            <td className="py-4 px-4 flex items-center gap-4">
                                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-red-500 font-bold text-[10px]">NIKE</span>
                                </div>
                                <span className="text-[14px] font-semibold text-slate-700">Nike Air Max 270</span>
                            </td>
                            <td className="py-4 px-4 text-[14px] text-slate-500 font-medium">$120.00</td>
                            <td className="py-4 px-4 text-[14px] text-slate-500 font-medium">145</td>
                            <td className="py-4 px-4 text-[14px] font-bold text-slate-900 text-right">$17,400</td>
                        </tr>
                        <tr>
                            <td className="py-4 px-4 flex items-center gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-slate-500 font-bold text-[10px]">WTCH</span>
                                </div>
                                <span className="text-[14px] font-semibold text-slate-700">Minimalist Watch</span>
                            </td>
                            <td className="py-4 px-4 text-[14px] text-slate-500 font-medium">$85.00</td>
                            <td className="py-4 px-4 text-[14px] text-slate-500 font-medium">98</td>
                            <td className="py-4 px-4 text-[14px] font-bold text-slate-900 text-right">$8,330</td>
                        </tr>
                        <tr>
                            <td className="py-4 px-4 flex items-center gap-4">
                                <div className="w-10 h-10 bg-[#fef3c7] rounded-lg flex items-center justify-center shrink-0">
                                    <span className="text-[#92400e] font-bold text-[10px]">SONY</span>
                                </div>
                                <span className="text-[14px] font-semibold text-slate-700">Sony WH-1000XM4</span>
                            </td>
                            <td className="py-4 px-4 text-[14px] text-slate-500 font-medium">$348.00</td>
                            <td className="py-4 px-4 text-[14px] text-slate-500 font-medium">42</td>
                            <td className="py-4 px-4 text-[14px] font-bold text-slate-900 text-right">$14,616</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
