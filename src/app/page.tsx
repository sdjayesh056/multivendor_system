import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Dynamic Background */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob dark:mix-blend-screen" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animate-delay-200 dark:mix-blend-screen" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animate-delay-400 dark:mix-blend-screen" />
      
      {/* Header */}
      <header className="relative z-10 p-6 sm:p-8 flex justify-between items-center bg-white/10 dark:bg-black/10 backdrop-blur-md border-b border-foreground/5 dark:border-white/10">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500 tracking-tight">
          MultiVendor
        </div>
        <nav className="hidden sm:flex items-center gap-6 font-medium text-sm text-foreground/80">
          <a href="#" className="hover:text-primary transition-colors">Features</a>
          <a href="#" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#" className="hover:text-primary transition-colors">Vendors</a>
        </nav>
        <button className="px-5 py-2.5 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform shadow-lg hover:shadow-xl dark:bg-primary dark:text-primary-foreground">
          Get Started
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-6 text-center">
        <div className="animate-float space-y-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-md border border-foreground/10 dark:border-white/10 shadow-sm mb-4">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-sm font-medium tracking-wide">v2.0 Beta Now Live</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight">
            The Ultimate Platform for <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-blue-500">
              Modern Marketplaces
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-foreground/60 leading-relaxed font-light">
            Empower your vendors, delight your customers, and scale your business with our state-of-the-art multivendor architecture.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 transition-all">
              Start Building Free
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 backdrop-blur-md border border-foreground/10 font-semibold hover:bg-foreground/5 hover:scale-105 transition-all">
              View Documentation
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
