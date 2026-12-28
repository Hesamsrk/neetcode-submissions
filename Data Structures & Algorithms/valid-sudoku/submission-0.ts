class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        // Investigate Rows O(n^2)
        for (const row of board) {
            const exist = new Set<string>()
            for (const item of row) {
                if (item === ".") {
                    continue
                }
                if (exist.has(item)) {
                    return false
                }
                exist.add(item)

            }
        }

        // Investigate Columns O(n^2)

        for (let i = 0; i < board.length; i++) {
            const exist = new Set<string>()
            for (let j = 0; j < board.length; j++) {
                const item = board[j][i]
                if (item === ".") {
                    continue
                }
                if (exist.has(item)) {
                    return false
                }
                exist.add(item)

            }
        }

        // Investigate Squares O(n^2)
        for (let n = 0; n < 3; n++) {
            for (let m = 0; m < 3; m++) {
                const exist = new Set<string>()
                for (let i = 0 + 3 * n; i < 3 + 3 * n; i++) {
                    for (let j = 0 + 3 * m; j < 3 + 3 * m; j++) {
                        const item = board[i][j]
                        if (item === ".") {
                            continue
                        }
                        if (exist.has(item)) {
                            return false
                        }
                        exist.add(item)

                    }
                }
            }
        }
        return true
    }
}
