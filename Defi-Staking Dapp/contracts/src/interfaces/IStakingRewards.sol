// SPDX-License-Identifier: MIT
pragma solidity >=0.8.24;

// Staking contract এর মূল ফাংশন ও ইভেন্টগুলোর ইন্টারফেস
interface IStakingRewards {
    event Staked(address indexed user, uint256 amount);
    event Unstaked(address indexed user, uint256 amount);
    event RewardClaimed(address indexed user, uint256 reward);
    event RewardRateUpdated(uint256 newRewardRate);

    function stake(uint256 amount) external;
    function unstake(uint256 amount) external;
    function claimReward() external;
    function earned(address account) external view returns (uint256);
    function stakedBalance(address account) external view returns (uint256);
    function totalStaked() external view returns (uint256);
}