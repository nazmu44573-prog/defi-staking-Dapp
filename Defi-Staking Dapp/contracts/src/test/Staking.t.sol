// SPDX-License-Identifier: MIT
pragma solidity >=0.8.24;

import "forge-std/Test.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "../Staking.sol";

// টেস্টের জন্য Mock ERC20 টোকেন
contract MockERC20 is ERC20 {
    constructor(string memory name, string memory symbol) ERC20(name, symbol) {
        _mint(msg.sender, 1_000_000 * 1e18);
    }

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}

contract StakingTest is Test {
    Staking public staking;
    MockERC20 public stakingToken;
    MockERC20 public rewardToken;

    address public alice = address(0x1);
    uint256 public constant REWARD_RATE = 10 * 1e18; // প্রতি সেকেন্ডে 10 রিওয়ার্ড টোকেন

    function setUp() public {
        stakingToken = new MockERC20("Stake Token", "STK");
        rewardToken = new MockERC20("Reward Token", "RWD");
        staking = new Staking(address(stakingToken), address(rewardToken), REWARD_RATE);

        // Reward pool এ রিওয়ার্ড টোকেন পাঠানো হচ্ছে
        rewardToken.transfer(address(staking), 500_000 * 1e18);

        // Alice কে টেস্ট টোকেন দেওয়া হচ্ছে
        stakingToken.transfer(alice, 10_000 * 1e18);
    }

    function testStakeAndEarnReward() public {
        vm.startPrank(alice);
        stakingToken.approve(address(staking), 1_000 * 1e18);
        staking.stake(1_000 * 1e18);

        // ১০ সেকেন্ড সময় সামনে এগিয়ে নেওয়া হচ্ছে
        vm.warp(block.timestamp + 10);

        uint256 expectedReward = 10 * REWARD_RATE;
        assertApproxEqAbs(staking.earned(alice), expectedReward, 1e12);

        staking.claimReward();
        assertApproxEqAbs(rewardToken.balanceOf(alice), expectedReward, 1e12);
        vm.stopPrank();
    }

    function testUnstake() public {
        vm.startPrank(alice);
        stakingToken.approve(address(staking), 1_000 * 1e18);
        staking.stake(1_000 * 1e18);

        staking.unstake(400 * 1e18);
        assertEq(staking.stakedBalance(alice), 600 * 1e18);
        assertEq(stakingToken.balanceOf(alice), 9_400 * 1e18);
        vm.stopPrank();
    }
}