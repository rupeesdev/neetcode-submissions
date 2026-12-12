class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const sMap = new Map()

        s.split('').forEach(element => sMap.set(element, sMap.get(element) ? sMap.get(element)+1 : 1))
        t.split('').forEach(element => {
        if(sMap.get(element) === 1) sMap.delete(element)
        else sMap.set(element, sMap.get(element) ? sMap.get(element)-1 : 1)
        })

        return !Boolean(sMap.size)
    }
}
