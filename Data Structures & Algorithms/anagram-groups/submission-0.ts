class Solution {
    groupAnagrams(strs: string[]): string[][] {
        const wordGroups = new Map<string, string[]>();

        for (const word of strs) {
            const frequency = new Array<number>(26).fill(0);

            for (const char of word) {
                const index = char.charCodeAt(0) - 97; // a => 0
                frequency[index]++;
            }

            const key = frequency.join(",");

            if (!wordGroups.has(key)) {
                wordGroups.set(key, []);
            }

            wordGroups.get(key)!.push(word);
        }

        return Array.from(wordGroups.values());
    }
}