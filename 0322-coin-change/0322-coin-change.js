/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {

    const dp = new Array(amount + 1).fill(null);

    const dfs = (amt) => {
        if (amt === 0) return 0;
        if (amt < 0) return -1;

        if (dp[amt] !== null) {
            return dp[amt];
        }

        let count = Infinity;
        for (let i = 0; i < coins.length; i++) {
            let currCount = dfs(amt - coins[i]);

            if (currCount !== -1) {
                count = Math.min(count, 1 + currCount)
            }
        }

        count = count === Infinity ? -1 : count;

        return dp[amt] = count;
    }

    return dfs(amount);
};