class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // Create a frequency map of all items
        // Time Complexity: O(n)

        const frequencyMap = new Map<number,number>()

        for (const item of nums){
            frequencyMap.set(item,(frequencyMap.get(item) ?? 0) + 1)
        }

        // Bucket sort, we need n+1 buckets as max frequency is n

        const buckets: number[][] = Array.from(
            { length: nums.length + 1 },
            () => []
        );

        // Worst case O(n), max length of frequencyMap is n
        for(const [num,frequency] of frequencyMap){
            buckets[frequency].push(num)
        }
        
        const priority = [] // of length k
        
        while(buckets.length>0){
            const bucket = buckets.pop()
            for(const item of bucket){
                priority.push(item)
                if(priority.length===k){
                    return priority
                }
            }
        }

        return []
    }
}
