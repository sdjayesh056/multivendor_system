"use client"

export function RecentOrders() {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm xl:col-span-2">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-[17px] font-bold text-slate-900">Recent Orders</h3>
                <button className="px-4 py-2 border border-slate-200 rounded-md text-[13px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                    Export CSV
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-slate-100 text-[12px] font-bold text-slate-400">
                            <th className="text-left pb-4">ORDER ID</th>
                            <th className="text-left pb-4">CUSTOMER</th>
                            <th className="text-left pb-4">TOTAL</th>
                            <th className="text-left pb-4">PAYMENT STATUS</th>
                            <th className="text-right pb-4">DATE</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        <tr>
                            <td className="py-4 text-[14px] font-medium text-slate-800">#ORD-9821</td>
                            <td className="py-4 text-[14px] text-slate-600">Alex Carter</td>
                            <td className="py-4 text-[14px] font-semibold text-slate-800">$120.00</td>
                            <td className="py-4">
                                <span className="bg-[#f0fdf4] text-[#16a34a] px-2.5 py-1 rounded text-[12px] font-bold">Paid</span>
                            </td>
                            <td className="py-4 text-[14px] text-slate-500 text-right">Today, 10:45 AM</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
