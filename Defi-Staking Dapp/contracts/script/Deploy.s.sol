// SPDX-License-Identifier: MIT
pragma solidity >=0.8.24;

import "forge-std/Script.sol";
import "../src/Staking.sol";

contract DeployStaking is Script {
    function run() external {
        // .env ফাইল থেকে প্রাইভেট কি ও টোকেন অ্যাড্রেস নেওয়া হচ্ছে
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");   // 1. Private key দিয়ে sign করো
        address stakingTokenAddress = vm.envAddress("STAKING_TOKEN_ADDRESS");// 2. Sepolia testnet এ deploy করো
        address rewardTokenAddress = vm.envAddress("REWARD_TOKEN_ADDRESS");   // 3. Contract address return করো
        uint256 rewardRate = vm.envOr("REWARD_RATE", uint256(1e18)); // ডিফল্ট: প্রতি সেকেন্ডে 1 token

        vm.startBroadcast(deployerPrivateKey);

        Staking staking = new Staking(
            stakingTokenAddress,
            rewardTokenAddress,
            rewardRate
        );

        console.log("Staking contract deployed at:", address(staking));

        vm.stopBroadcast();
    }
}
//deployment button
