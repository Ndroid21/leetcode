class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        maxProd = nums[0]
        minProd = nums[0]
        totalProd = nums[0]

        for i in range(1, len(nums)):
            maxProdMulNum = maxProd * nums[i]
            maxProd = max(nums[i], maxProdMulNum, minProd * nums[i])
            minProd = min(nums[i], maxProdMulNum, minProd * nums[i])

            totalProd = max(totalProd, maxProd)

        return totalProd
