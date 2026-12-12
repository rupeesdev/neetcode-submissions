class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map()
        let arr = []
        
        nums.forEach((element, index) => {
            map.set(element, index)
            
            if(map.get((target-element))!== undefined) {
            arr = [index, map.get((target-element))]
            }

        })

        return arr
    }
}
