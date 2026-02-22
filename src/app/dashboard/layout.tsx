"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/dashboard/Header"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    return (
        <div className="flex h-screen bg-[#f8fafc]">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                <Header onMenuClick={() => setIsSidebarOpen(true)} />

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 lg:border-l border-white/40 border-slate-100">
                    <div className="max-w-[1200px] mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}
