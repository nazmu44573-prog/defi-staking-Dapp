import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import { stakingAbi, erc20Abi } from "../abi";
import { STAKING_CONTRACT_ADDRESS, STAKING_TOKEN_ADDRESS } from "../wagmi";

export function useStakingContract() {
  const { address } = useAccount();
  const { writeContractAsync, isPending } = useWriteContract(); //ata লিখতে (stake, unstake)

  // ইউজারের স্টেক করা ব্যালেন্স পড়া হচ্ছে
  const { data: stakedBalance, refetch: refetchStaked } = useReadContract({  //ata পড়তে (stake amount, pending reward)
    address: STAKING_CONTRACT_ADDRESS,
    abi: stakingAbi,
    functionName: "stakedBalance",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  // পুলের মোট স্টেকড পরিমাণ পড়া হচ্ছে
  const { data: totalStaked, refetch: refetchTotal } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: stakingAbi,
    functionName: "totalStaked",
  });

  // ইউজারের ওয়ালেটে Staking Token ব্যালেন্স
  const { data: walletBalance, refetch: refetchWallet } = useReadContract({
    address: STAKING_TOKEN_ADDRESS,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  // প্রথমে approve তারপর stake কল করা হয়
  const stakeTokens = async (amountInEther: string) => {
    const parsedAmount = parseEther(amountInEther);

    await writeContractAsync({
      address: STAKING_TOKEN_ADDRESS,
      abi: erc20Abi,
      functionName: "approve",
      args: [STAKING_CONTRACT_ADDRESS, parsedAmount],
    });

    await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS,
      abi: stakingAbi,
      functionName: "stake",
      args: [parsedAmount],
    });

    await Promise.all([refetchStaked(), refetchTotal(), refetchWallet()]);
  };

  // টোকেন unstake করার ফাংশন
  const unstakeTokens = async (amountInEther: string) => {
    const parsedAmount = parseEther(amountInEther);
    await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS,
      abi: stakingAbi,
      functionName: "unstake",
      args: [parsedAmount],
    });

    await Promise.all([refetchStaked(), refetchTotal(), refetchWallet()]);
  };

  return {
    stakedBalance: stakedBalance ?? 0n,
    totalStaked: totalStaked ?? 0n,
    walletBalance: walletBalance ?? 0n,
    stakeTokens,
    unstakeTokens,
    isPending,
  };
}

// The Contract Caller 📞