import { useState, FormEvent } from "react";
import { formatEther } from "viem";
import { useStakingContract } from "../hooks/useStakingContract";

export function StakeForm() {
  const [amount, setAmount] = useState("");
  const { stakeTokens, walletBalance, isPending } = useStakingContract();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    try {
      await stakeTokens(amount);
      setAmount("");
    } catch (err) {
      console.error("Stake failed:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-2xl bg-[#181622]/90 backdrop-blur-xl border border-white/10 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-white tracking-wide">Stake STK</h2>
          <button
            type="button"
            onClick={() => setAmount(formatEther(walletBalance))}
            className="text-[11px] font-semibold text-orange-400 hover:text-orange-300 cursor-pointer"
          >
            MAX: {Number(formatEther(walletBalance)).toLocaleString()}
          </button>
        </div>

        <input
          type="number"
          step="any"
          min="0"
          placeholder="0.00 STK"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white text-sm font-medium placeholder:text-slate-600 focus:outline-none focus:border-orange-500/70 transition"
        />
      </div>

      <button
        type="submit"
        disabled={isPending || !amount || Number(amount) <= 0}
        className="w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 disabled:opacity-40 text-xs font-bold text-slate-950 shadow-lg shadow-orange-500/20 transition-all active:scale-95 cursor-pointer"
      >
        {isPending ? "Staking..." : "Deposit & Stake"}
      </button>
    </form>
  );
}

//The StakeForm component allows users to stake their tokens. It includes an input field for the amount to stake and a submit button.
//The form handles submission by calling the stakeTokens function from the useStakingContract hook, and it manages the input state and pending status.