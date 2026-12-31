class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let seen = new Map()

        for(let i=0 ; i <= nums.length; i++){
            const temp = target - nums[i];
            if(seen.has(temp))
            return [seen.get(temp), i];
            seen.set(nums[i], i);
        }
        return null;
    }
}
