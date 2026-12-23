class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const visited = new Set<number>()
        
        for (let num of nums){
            if(visited.has(num)){
                return true
            }else{
                visited.add(num)
            }
        }
        return false
    }
}
