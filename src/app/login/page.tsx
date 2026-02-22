"use client"

import { useState } from "react"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState({ email: "", password: "" })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        let valid = true
        const newErrors = { email: "", password: "" }

        if (!email) {
            newErrors.email = "Email address is required"
            valid = false
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Please enter a valid email address"
            valid = false
        }

        if (!password) {
            newErrors.password = "Password is required"
            valid = false
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters"
            valid = false
        }

        setErrors(newErrors)

        if (valid) {
            // Proceed with authentication
            console.log("Logging in", { email, password })
        }
    }

    return (
        <div className="min-h-screen bg-white flex">
            {/* Left Panel */}
            <div className="hidden lg:flex w-[48%] bg-[#1a568c] text-white flex-col justify-between p-12 xl:p-20 relative overflow-hidden">
                {/* Dot Pattern Background Overlay */}
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(circle at center, #ffffff 2px, transparent 2.5px)',
                        backgroundSize: '28px 28px',
                        backgroundPosition: '0 0, 14px 14px'
                    }}
                ></div>

                <div className="relative z-10 flex items-center gap-3">
                    <svg width="24" height="28" viewBox="0 0 24 28" fill="currentColor">
                        <path d="M12 0L2 4V12.2C2 18.9 6.2 24.8 12 28C17.8 24.8 22 18.9 22 12.2V4L12 0Z" />
                        <path d="M12 9C10.3 9 9 10.3 9 12C9 13.2 9.7 14.2 10.8 14.7V18H13.2V14.7C14.3 14.2 15 13.2 15 12C15 10.3 13.7 9 12 9Z" fill="#1a568c" />
                    </svg>
                    <span className="text-xl font-bold tracking-wide mt-0.5">DEEP TRUST</span>
                </div>

                <div className="relative z-10 w-full max-w-lg mt-12 mb-12">
                    <h1 className="text-[44px] xl:text-[52px] font-bold leading-[1.15] mb-6">
                        Secure Access for<br />Certified Vendors
                    </h1>
                    <p className="text-[#a8c6e1] text-[17px] leading-relaxed mb-16 max-w-md">
                        Monitor supply chains, manage invoices, and track performance in real-time with our high-assurance authentication gateway.
                    </p>

                    <div className="flex items-center gap-6 xl:gap-8">
                        <div>
                            <div className="text-3xl font-bold text-white mb-0.5">99.9%</div>
                            <div className="text-sm text-[#a8c6e1]">Uptime</div>
                        </div>
                        <div className="w-px bg-[#3b719f] h-12"></div>
                        <div>
                            <div className="text-3xl font-bold text-white mb-0.5">SOC2</div>
                            <div className="text-sm text-[#a8c6e1]">Certified</div>
                        </div>
                        <div className="w-px bg-[#3b719f] h-12"></div>
                        <div>
                            <div className="text-3xl font-bold text-white mb-0.5">256-bit</div>
                            <div className="text-sm text-[#a8c6e1]">Encryption</div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 text-xs text-[#82a9cc]">
                    © 2023 Deep Trust Enterprise. All rights reserved.
                </div>
            </div>

            {/* Right Panel */}
            <div className="w-full lg:w-[52%] flex flex-col justify-center items-center p-6 md:p-12">
                <div className="w-full max-w-[420px]">
                    <h2 className="text-[32px] font-bold text-slate-900 mb-2">Vendor Login</h2>
                    <p className="text-[15px] text-slate-500 mb-8">Please enter your credentials to access the dashboard.</p>

                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                className={`w-full border p-3 rounded text-[15px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:border-[#1a568c] focus:ring-[#1a568c] transition-colors ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="block text-sm font-semibold text-slate-700">Password</label>
                                <a href="#" className="text-[13px] text-[#1a568c] font-semibold hover:underline">Forgot password?</a>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="........"
                                    className={`w-full border p-3 rounded text-[15px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:border-[#1a568c] focus:ring-[#1a568c] transition-colors ${errors.password ? 'border-red-400' : 'border-slate-200'}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-sm font-medium text-slate-500 hover:text-slate-800 focus:outline-none"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.password}</p>}
                        </div>

                        <div className="flex items-center pt-1">
                            <input
                                type="checkbox"
                                id="remember"
                                className="w-4 h-4 rounded appearance-none border border-slate-300 checked:bg-[#1a568c] checked:border-[#1a568c] relative flex items-center justify-center after:content-[''] after:hidden checked:after:block after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45 after:-mt-0.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1a568c] focus:ring-offset-2 transition-colors"
                                title="Remember me"
                                aria-label="Remember me for 30 days"
                            />
                            <label htmlFor="remember" className="ml-2.5 text-[14px] text-slate-600 cursor-pointer">
                                Remember me for 30 days
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#1a568c] hover:bg-[#14426d] text-white py-3.5 rounded font-semibold mt-4 flex justify-center items-center gap-2 transition-colors text-[15px]"
                        >
                            Log in to Dashboard
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                    </form>

                    <div className="mt-10 pt-6 border-t border-slate-200 text-center text-[14px] text-slate-500">
                        Need help accessing your account? <a href="#" className="text-[#1a568c] font-semibold hover:underline">Contact Support</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
