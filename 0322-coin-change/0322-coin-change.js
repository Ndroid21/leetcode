/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;

    for (let rem = 1; rem <= amount; rem++) {
        for (let i = 0; i < coins.length; i++) {
            let remAmt = rem - coins[i];
            if (remAmt >= 0) {
                dp[rem] = Math.min(dp[rem], dp[remAmt] + 1);
            }
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
};