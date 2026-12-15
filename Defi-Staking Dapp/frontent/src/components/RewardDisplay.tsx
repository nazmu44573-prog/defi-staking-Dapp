import { formatEther } from "viem";
import { useRewards } from "../hooks/useRewards";

export function RewardDisplay() {
  const { earnedReward, claimReward, isClaiming } = useRewards();

  const handleClaim = async () => {
    try {
      await claimReward();
    } catch (err) {
      console.error("Claim failed:", err);
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-r from-[#24192e] via-[#1c1829] to-[#2e1e19] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="h-11 w-11 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-sm">
          RWD
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            Available Yield Reward
          </p>
          <p className="text-2xl font-extrabold text-white">
            {Number(formatEther(earnedReward)).toFixed(4)}{" "}
            <span className="text-xs font-semibold text-amber-400">RWD</span>
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleClaim}
        disabled={isClaiming || earnedReward === 0n}
        className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-40 text-xs font-bold text-slate-950 shadow-lg shadow-orange-500/20 transition-all active:scale-95 cursor-pointer"
      >
        {isClaiming ? "Claiming..." : "Claim Yield"}
      </button>
    </div>
  );
}

// The RewardDisplay component shows the user's claimable rewards and provides a button to claim them. 
// It uses the useRewards hook to fetch the earned rewards and handle the claiming process. 
// The button is disabled while claiming or if there are no rewards to claim.