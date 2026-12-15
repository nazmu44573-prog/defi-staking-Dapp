// SPDX-License-Identifier: MIT
pragma solidity >=0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./interfaces/IStakingRewards.sol";

/**
 * @title Staking
 * @notice ইউজাররা Staking Token জমা দিয়ে প্রতি সেকেন্ডে Reward Token আয় করতে পারবে।
 */
contract Staking is IStakingRewards, Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable stakingToken; // যে টোকেন স্টেক করা হবে
    IERC20 public immutable rewardToken;  // যে টোকেন রিওয়ার্ড হিসেবে দেওয়া হবে

    uint256 public rewardRate; // প্রতি সেকেন্ডে মোট ডিস্ট্রিবিউট হওয়া রিওয়ার্ড (wei এককে)
    uint256 public lastUpdateTime;
    uint256 public rewardPerTokenStored;

    uint256 private _totalStaked;
    mapping(address => uint256) public userRewardPerTokenPaid;
    mapping(address => uint256) public rewards;
    mapping(address => uint256) private _balances;

    constructor(
        address _stakingToken,
        address _rewardToken,
        uint256 _rewardRate
    ) Ownable(msg.sender) {
        require(_stakingToken != address(0), "Invalid staking token");
        require(_rewardToken != address(0), "Invalid reward token");

        stakingToken = IERC20(_stakingToken);
        rewardToken = IERC20(_rewardToken);
        rewardRate = _rewardRate;
        lastUpdateTime = block.timestamp;
    }

    // কোনো ইউজারের ব্যালেন্স বা রিওয়ার্ড পরিবর্তনের আগে গ্লোবাল রিওয়ার্ড স্টেট আপডেট করে
    modifier updateReward(address account) {
        rewardPerTokenStored = rewardPerToken();
        lastUpdateTime = block.timestamp;

        if (account != address(0)) {
            rewards[account] = earned(account);
            userRewardPerTokenPaid[account] = rewardPerTokenStored;
        }
        _;
    }

    function totalStaked() external view override returns (uint256) {
        return _totalStaked;
    }

    function stakedBalance(address account) external view override returns (uint256) {
        return _balances[account];
    }

    // প্রতি স্টেকড টোকেনের বিপরীতে জমে থাকা রিওয়ার্ড হিসাব করে
    function rewardPerToken() public view returns (uint256) {
        if (_totalStaked == 0) {
            return rewardPerTokenStored;
        }
        uint256 timeElapsed = block.timestamp - lastUpdateTime;
        return rewardPerTokenStored + ((timeElapsed * rewardRate * 1e18) / _totalStaked);
    }

    // নির্দিষ্ট ইউজারের বর্তমান দাবিযোগ্য (claimable) রিওয়ার্ড বের করে
    function earned(address account) public view override returns (uint256) {
        return
            ((_balances[account] * (rewardPerToken() - userRewardPerTokenPaid[account])) / 1e18) +
            rewards[account];
    }

    // টোকেন স্টেক করার ফাংশন
    function stake(uint256 amount) external override nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Cannot stake 0");

        _totalStaked += amount;
        _balances[msg.sender] += amount;

        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
        emit Staked(msg.sender, amount);
    }

    // স্টেক করা টোকেন তুলে নেওয়ার ফাংশন
    function unstake(uint256 amount) external override nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Cannot unstake 0");
        require(_balances[msg.sender] >= amount, "Insufficient staked balance");

        _totalStaked -= amount;
        _balances[msg.sender] -= amount;

        stakingToken.safeTransfer(msg.sender, amount);
        emit Unstaked(msg.sender, amount);
    }

    // জমে থাকা রিওয়ার্ড ক্লেইম করার ফাংশন
    function claimReward() external override nonReentrant updateReward(msg.sender) {
        uint256 reward = rewards[msg.sender];
        require(reward > 0, "No reward available");

        rewards[msg.sender] = 0;
        rewardToken.safeTransfer(msg.sender, reward);
        emit RewardClaimed(msg.sender, reward);
    }

    // Owner চাইলে rewardRate আপডেট করতে পারবে
    function setRewardRate(uint256 newRewardRate) external onlyOwner updateReward(address(0)) {
        rewardRate = newRewardRate;
        emit RewardRateUpdated(newRewardRate);
    }
}



