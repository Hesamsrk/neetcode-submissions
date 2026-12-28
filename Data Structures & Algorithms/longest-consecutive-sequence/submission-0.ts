class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // forming exists set, takes O(n)
        const exists = new Set<number>(nums)

        // Iterate the array and find the starts of sequences O(n)

        const starts = new Set<number>()

        for (const item of nums) {
            if (exists.has(item - 1)) {
                continue
            }
            starts.add(item)
        }

        // For each start, calulate the longest consecutive sequence O(n)
        let maxCounter = 0
        for (const item of starts) {
            let counter = 0
            while (exists.has(item + counter)) {
                counter++
            }
            if (counter > maxCounter) {
                maxCounter = counter
            }
        }

        return maxCounter

    }
}
