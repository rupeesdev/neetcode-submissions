class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        
        let hmap = new Set()

        nums.forEach((element) => {
        
            hmap.add(element)
        })

        return !(hmap.size === nums.length)
    }
}
