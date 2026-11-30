class Solution:
    def rob(self, nums: list[int]) -> int:
        n = len(nums)

        if n == 1:
            return nums[0]

        def helper(start, end):
            if start == end:
                return nums[start]

            dp = [0 for _ in range(n)]

            dp[start] = nums[start]
            dp[start + 1] = max(nums[start], nums[start + 1])

            for i in range(start + 2, end + 1):
                dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])

            return dp[end]

        return max(helper(0, n - 2), helper(1, n - 1))
