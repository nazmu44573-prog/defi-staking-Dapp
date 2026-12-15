import { useAccount, useConnect, useDisconnect } from "wagmi";
import { StakingStats } from "./components/StakingStats";
import { StakeForm } from "./components/StakeForm";
import { UnstakeForm } from "./components/UnstakeForm";
import { RewardDisplay } from "./components/RewardDisplay";

export function App() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <div className="min-h-screen bg-[#0b0a10] text-white p-3 sm:p-6 flex items-center justify-center font-sans selection:bg-orange-500/30">
      {/* Main Space-HUD Dashboard Frame */}
      <div className="relative w-full max-w-6xl rounded-[32px] bg-[#121019] border border-white/10 shadow-[0_0_80px_rgba(234,88,12,0.12)] overflow-hidden flex flex-col lg:flex-row">
        
        {/* Subtle Starfield & Ambient Glows */}
        <div className="pointer-events-none absolute -bottom-32 left-20 h-[450px] w-[450px] rounded-full bg-gradient-to-tr from-orange-600/30 via-amber-500/15 to-purple-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute top-10 right-10 h-80 w-80 rounded-full bg-indigo-600/15 blur-[110px]" />

        {/* Left Slim Sidebar (AstroPlus Style) */}
        <aside className="relative z-20 lg:w-20 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0e0c14]/80 backdrop-blur-md px-4 py-4 lg:py-8 flex lg:flex-col items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-2 lg:flex-col">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center shadow-lg shadow-orange-500/25">
              <span className="text-lg font-black tracking-tighter">E+</span>
            </div>
            <span className="text-[11px] font-bold tracking-wider text-slate-300 lg:mt-1">
              EthPlus✦
            </span>
          </div>

          {/* Center Nav Icons */}
          <nav className="hidden lg:flex flex-col items-center gap-6 text-slate-500">
            <button className="p-2.5 rounded-xl bg-white/10 text-orange-400 shadow-inner">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button className="p-2.5 rounded-xl hover:bg-white/5 hover:text-slate-300 transition">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </button>
            <button className="p-2.5 rounded-xl hover:bg-white/5 hover:text-slate-300 transition">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </nav>

          {/* Status Dot */}
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" />
            <span className="text-[10px] text-slate-400 lg:hidden">Anvil Live</span>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 p-5 sm:p-8 flex flex-col justify-between">
          
          {/* Top Bar: Title + Wallet Connect */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-orange-300 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                Staking Vault
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">Chain ID: 31337 (Localhost)</span>
            </div>

            {!isConnected ? (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-xs font-bold text-slate-950 shadow-lg shadow-orange-500/25 transition-all active:scale-95 cursor-pointer"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1.5 rounded-full">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono text-slate-200">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                  onClick={() => disconnect()}
                  className="ml-2 text-[11px] text-rose-400 hover:text-rose-300 font-semibold cursor-pointer"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {/* Top 4 Telemetry Metric Cards (Exact Reference Layout) */}
          <StakingStats />

          {/* Lower Split Section: Left Ethereum Planet Orb + Right Staking Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            
            {/* Left Side: Glowing Ethereum Sphere & Big Typography (Like "Mars") */}
            <div className="lg:col-span-5 relative flex flex-col items-center lg:items-start justify-center py-4">
              {/* Glowing 3D Ethereum Sphere */}
              <div className="relative h-60 w-60 sm:h-68 sm:w-68 flex items-center justify-center">
                {/* Outer Orbital Rings */}
                <div className="absolute inset-0 rounded-full border border-orange-500/20 animate-[spin_25s_linear_infinite]" />
                <div className="absolute inset-3 rounded-full border border-dashed border-purple-400/25 animate-[spin_18s_linear_infinite_reverse]" />

                {/* Main Planet Sphere with Mars/Cosmic Gradient + Tech Grid */}
                <div className="relative h-48 w-48 sm:h-56 sm:w-56 rounded-full bg-gradient-to-br from-[#ff7b39] via-[#b83b5e] to-[#231942] shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.85),0_0_60px_rgba(255,123,57,0.45)] flex items-center justify-center overflow-hidden">
                  {/* Wireframe Mesh Overlay */}
                  <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.4" />
                    <ellipse cx="50" cy="50" rx="45" ry="18" fill="none" stroke="white" strokeWidth="0.4" />
                    <ellipse cx="50" cy="50" rx="18" ry="45" fill="none" stroke="white" strokeWidth="0.4" />
                    <line x1="5" y1="50" x2="95" y2="50" stroke="white" strokeWidth="0.4" />
                    <line x1="50" y1="5" x2="50" y2="95" stroke="white" strokeWidth="0.4" />
                  </svg>

                  {/* Official Crisp Ethereum Diamond Logo in Center */}
                  <svg
                    className="relative z-10 w-24 h-24 drop-shadow-[0_0_20px_rgba(255,255,255,0.65)]"
                    viewBox="0 0 256 417"
                    fill="none"
                  >
                    <path fill="#FFFFFF" fillOpacity="0.95" d="M127.961 0l-2.795 9.5v275.668l2.795 2.79 127.962-75.638z" />
                    <path fill="#FFFFFF" fillOpacity="0.7" d="M127.962 0L0 212.32l127.962 75.639V154.158z" />
                    <path fill="#FFFFFF" fillOpacity="0.95" d="M127.961 312.187l-1.575 1.92v98.199l1.575 4.6L256 236.587z" />
                    <path fill="#FFFFFF" fillOpacity="0.7" d="M127.962 416.905v-104.72L0 236.585z" />
                    <path fill="#FFFFFF" fillOpacity="0.45" d="M127.961 287.958l127.96-75.637-127.96-58.162z" />
                    <path fill="#FFFFFF" fillOpacity="0.8" d="M0 212.32l127.96 75.638v-133.8z" />
                  </svg>
                </div>
              </div>

              {/* Bold Display Typography (Matching "Mars" in Screenshot) */}
              <div className="mt-2 text-center lg:text-left">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  Ethereum
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Decentralized Proof-of-Stake Liquidity Node
                </p>
                <div className="mt-3 inline-flex items-center gap-2 text-[11px] text-orange-300/90 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full">
                  <span>● Smart Contract Verified</span>
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Staking Modules */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StakeForm />
                <UnstakeForm />
              </div>
              <RewardDisplay />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

export default App;


// The App component serves as the main entry point for the DeFi Staking dApp.
//  It manages wallet connections using wagmi hooks, displays staking statistics, and renders the StakeForm and
//  UnstakeForm components for user interactions. Additionally, it shows the user's rewards through the RewardDisplay component.