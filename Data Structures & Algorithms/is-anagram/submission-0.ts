class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length){
            return false
        }

        const sFrequencyMap = new Map<string,number>()
        const tFrequencyMap = new Map<string,number>()
        for(const char of s){
            sFrequencyMap.set(
                char,(sFrequencyMap.get(char) ?? 0) + 1)
            
        }

        for(const char of t){
            tFrequencyMap.set(
                char,(tFrequencyMap.get(char) ?? 0) + 1)
        }

        for (const [key,sFrequency] of sFrequencyMap){
            const tFrequency = tFrequencyMap.get(key)
            if(tFrequency!==sFrequency){
                return false
            }
        }

        return true
    }
}
