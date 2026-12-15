import { useEffect } from "react";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { stakingAbi } from "../abi";
import { STAKING_CONTRACT_ADDRESS } from "../wagmi";

export function useRewards() {
  const { address } = useAccount();
  const { writeContractAsync, isPending: isClaiming } = useWriteContract();

  // earned রিওয়ার্ড পড়া হচ্ছে
  const { data: earnedReward, refetch } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: stakingAbi,
    functionName: "earned",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  // প্রতি ৫ সেকেন্ড পরপর লাইভ রিওয়ার্ড আপডেট
  useEffect(() => {
    if (!address) return;
    const interval = setInterval(() => {
      refetch();
    }, 5000);
    return () => clearInterval(interval);
  }, [address, refetch]);

  const claimReward = async () => {
    await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS,
      abi: stakingAbi,
      functionName: "claimReward",
    });
    await refetch();
  };

  return {
    earnedReward: earnedReward ?? 0n,
    claimReward,
    isClaiming,
    refetchReward: refetch,
  };
}
//The Reward Calculator 🧮