/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    for (let op of operations) {
        if (map.has(op[0])) {
            nums[map.get(op[0])] = op[1];
            if (!map.has(op[1])) {
                map.set(op[1], map.get(op[0]));
            }
            map.delete(op[0]);
        }
    }

    return nums;
};