class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        dp = [inf for _ in range(amount + 2)]
        dp[0] = 0

        for rem in range(1, amount + 1):
            for i in range(len(coins)):
                rem_amt = rem - coins[i]

                if rem_amt >= 0:
                    dp[rem] = min(dp[rem], dp[rem_amt] + 1)

        return dp[amount] if dp[amount] != inf else -1
