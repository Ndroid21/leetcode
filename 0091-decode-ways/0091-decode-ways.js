/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
    const dp = {};

    const dfs = (rems) => {
        if (rems === "") return 1;

        if (rems in dp) return dp[rems];

        let n = rems.length;
        let onedigit = rems.substring(n - 1);
        let twodigit = rems.substring(n - 2);

        let ans = 0;
        if (onedigit > 0) {
            ans += dfs(rems.substring(0, n - 1));
        }

        if (twodigit >= 10 && twodigit <= 26) {
            ans += dfs(rems.substring(0, n - 2));
        }

        dp[rems] = ans;

        return ans;
    }

    return dfs(s);
};