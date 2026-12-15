
import { useState, FormEvent } from "react";
import { formatEther } from "viem";
import { useStakingContract } from "../hooks/useStakingContract";

export function UnstakeForm() {
  const [amount, setAmount] = useState("");
  const { unstakeTokens, stakedBalance, isPending } = useStakingContract();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    try {
      await unstakeTokens(amount);
      setAmount("");
    } catch (err) {
      console.error("Unstake failed:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-2xl bg-[#181622]/90 backdrop-blur-xl border border-white/10 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-white tracking-wide">Unstake STK</h2>
          <button
            type="button"
            onClick={() => setAmount(formatEther(stakedBalance))}
            className="text-[11px] font-semibold text-pink-400 hover:text-pink-300 cursor-pointer"
          >
            MAX: {Number(formatEther(stakedBalance)).toLocaleString()}
          </button>
        </div>

        <input
          type="number"
          step="any"
          min="0"
          placeholder="0.00 STK"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white text-sm font-medium placeholder:text-slate-600 focus:outline-none focus:border-pink-500/70 transition"
        />
      </div>

      <button
        type="submit"
        disabled={isPending || !amount || Number(amount) <= 0}
        className="w-full mt-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 disabled:opacity-40 text-xs font-bold text-white transition-all active:scale-95 cursor-pointer"
      >
        {isPending ? "Unstaking..." : "Withdraw STK"}
      </button>
    </form>
  );
}

//The UnstakeForm component allows users to unstake their tokens. It includes an input field for the amount to unstake and a submit button.
//The form handles submission by calling the unstakeTokens function from the useStakingContract hook, and 
// it manages the input state and pending status.