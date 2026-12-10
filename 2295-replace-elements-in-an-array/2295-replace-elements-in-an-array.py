class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        map = {}

        for i in range(len(nums)):
            map[nums[i]] = i

        for op in operations:
            if op[0] in map:
                nums[map.get(op[0])] = op[1]

            if op[1] not in map:
                map[op[1]] = map.get(op[0])

            del map[op[0]]

        return nums
