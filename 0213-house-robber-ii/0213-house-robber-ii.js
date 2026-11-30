/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
    const n = nums.length;

    if (n === 1) return nums[0];

    const helper = (start, end) => {
        if (start === end) return nums[start];

        const dp = new Array(n).fill(0);
        dp[start] = nums[start];
        dp[start + 1] = Math.max(nums[start], nums[start + 1])

        for (let i = start + 2; i <= end; i++) {
            dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
        }

        return dp[end];
    }

    return Math.max(helper(0, n - 2), helper(1, n - 1));
};