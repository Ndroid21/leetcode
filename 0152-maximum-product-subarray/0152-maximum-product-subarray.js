/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
    let maxProd = nums[0];
    let minProd = nums[0];
    let totalMax = nums[0];

    for (let i = 1; i < nums.length; i++) {
        let maxProdMulNum = maxProd * nums[i];
        maxProd = Math.max(nums[i], maxProdMulNum, minProd * nums[i]);
        minProd = Math.min(nums[i], maxProdMulNum, minProd * nums[i]);

        totalMax = Math.max(totalMax, maxProd);
    }

    return totalMax;
};