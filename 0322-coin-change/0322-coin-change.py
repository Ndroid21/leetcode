class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        n = len(coins)
        dp = [None for _ in range(amount + 1)]

        def dfs(amt):
            if amt == 0:
                return 0
            if amt < 0:
                return -1

            if dp[amt] != None:
                return dp[amt]

            count = inf
            for i in range(n):
                curr_count = dfs(amt - coins[i])

                if curr_count != -1:
                    count = min(count, curr_count + 1)

            count = -1 if count == inf else count
            dp[amt] = count
            return count

        return dfs(amount)
