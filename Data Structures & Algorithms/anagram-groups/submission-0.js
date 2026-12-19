class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const map = new Map()

        for(let x=0;x<strs.length;x++) {
        const strsSorted = strs[x].split("").sort().join("")
        if(map.has(strsSorted)) {
            map.get(strsSorted).push(strs[x])
        }
        
        else map.set(strsSorted, [strs[x]])
        }

        return Array.from(map.values())
    }
}
