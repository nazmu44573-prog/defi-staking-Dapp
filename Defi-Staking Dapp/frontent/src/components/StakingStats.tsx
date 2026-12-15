
import { formatEther } from "viem";
import { useStakingContract } from "../hooks/useStakingContract";
import { useRewards } from "../hooks/useRewards";

export function StakingStats() {
  const { totalStaked, stakedBalance, walletBalance } = useStakingContract();
  const { earnedReward } = useRewards();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {/* Card 1: Dark Slate Card */}
      <div className="p-4 rounded-2xl bg-[#1b1926]/90 border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <span className="h-2 w-2 rounded-sm bg-slate-400" />
          <span>Total Value Staked</span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-white mt-2 tracking-tight">
          {Number(formatEther(totalStaked)).toLocaleString()}{" "}
          <span className="text-xs font-normal text-slate-400">STK</span>
        </p>
      </div>

      {/* Card 2: Deep Plum/Magenta Card (Matching 2nd card in image) */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#351738] to-[#211429] border border-pink-500/25 backdrop-blur-md">
        <div className="flex items-center gap-2 text-[11px] text-pink-200/80">
          <span className="h-2 w-2 rounded-sm bg-pink-400" />
          <span>Your Staked</span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-white mt-2 tracking-tight">
          {Number(formatEther(stakedBalance)).toLocaleString()}{" "}
          <span className="text-xs font-normal text-pink-300">STK</span>
        </p>
      </div>

      {/* Card 3: Deep Midnight Indigo Card (Matching 3rd card in image) */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#191d3a] to-[#141629] border border-indigo-500/25 backdrop-blur-md">
        <div className="flex items-center gap-2 text-[11px] text-indigo-200/80">
          <span className="h-2 w-2 rounded-sm bg-indigo-400" />
          <span>Wallet Balance</span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-white mt-2 tracking-tight">
          {Number(formatEther(walletBalance)).toLocaleString()}{" "}
          <span className="text-xs font-normal text-indigo-300">STK</span>
        </p>
      </div>

      {/* Card 4: Warm Bronze/Amber Card (Matching 4th card in image) */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#36261a] to-[#211813] border border-amber-500/25 backdrop-blur-md">
        <div className="flex items-center gap-2 text-[11px] text-amber-200/80">
          <span className="h-2 w-2 rounded-sm bg-amber-400" />
          <span>Pending Rewards</span>
        </div>
        <p className="text-lg sm:text-xl font-bold text-amber-300 mt-2 tracking-tight">
          {Number(formatEther(earnedReward)).toFixed(4)}{" "}
          <span className="text-xs font-normal text-amber-200/70">RWD</span>
        </p>
      </div>
    </div>
  );
}

//the dashboard component will display the total value staked, the user's staked balance, their wallet balance, and any pending rewards they have earned.
//  Each of these values is formatted for readability and displayed in a styled card format.