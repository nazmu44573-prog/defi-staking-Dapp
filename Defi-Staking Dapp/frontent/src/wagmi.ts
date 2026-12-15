import { http, createConfig } from "wagmi";
import { foundry } from "wagmi/chains";
import { injected } from "wagmi/connectors";

// আপনার কন্ট্রাক্ট ও টোকেন অ্যাড্রেস এখানে বসান
export const STAKING_CONTRACT_ADDRESS =
  "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512" as const;
export const STAKING_TOKEN_ADDRESS =
  "0x5FbDB2315678afecb367f032d93F642f64180aa3" as const;

export const config = createConfig({
  chains: [foundry],
  connectors: [injected()], // MetaMask বা অন্যান্য injected wallet
  transports: {
    [foundry.id]: http("http://127.0.0.1:8545"),
  },
});
//wallet connector
