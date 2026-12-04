class Solution:
    def longestPalindrome(self, s: str) -> str:
        n = len(s)
        dp = [[None for _ in range(n)] for _ in range(n)]
        ans = [0, 0]

        for i in range(n):
            dp[i][i] = True

            if i < n - 1 and s[i] == s[i + 1]:
                dp[i][i + 1] = True
                ans = [i, i + 1]

        for ln in range(3, n + 1):
            for i in range(0, n - ln + 1):
                j = i + ln - 1

                if s[i] == s[j] and dp[i + 1][j - 1]:
                    dp[i][j] = True
                    ans = [i, j]

        return s[ans[0] : ans[1] + 1]
