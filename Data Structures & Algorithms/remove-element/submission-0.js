class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {

        let k=0

        for(let i=0;i<nums.length;i++) {
            if(nums[i] === val) {
                k++
            }
            else nums.push(nums.splice(i, 1)[0])
        }
    
        return nums.length - k 
    }
}
