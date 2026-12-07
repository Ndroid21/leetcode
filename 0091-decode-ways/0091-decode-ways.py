class Solution:
    def numDecodings(self, s: str) -> int:
        dp = {}

        def dfs(rems):
            if rems == "":
                return 1

            if rems in dp:
                return dp[rems]

            n = len(rems)
            one_digit = int(rems[-1])
            two_digit = int(rems[-2:])

            ans = 0
            if one_digit != 0:
                ans += dfs(rems[0:-1])
            if 10 <= two_digit <= 26:
                ans += dfs(rems[0:-2])

            dp[rems] = ans
            return ans

        return dfs(s)
