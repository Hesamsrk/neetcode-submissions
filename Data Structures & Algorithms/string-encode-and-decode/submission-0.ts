class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let result = "";
        for (const str of strs){
            result+=`${Array.from(str).length}#${str}`
        }
        return result
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        // I am not using split, as it might be memory intensive, and I also want to treat the input like an stream of charrecters coming through
        let state: State = State.READING_LENGTH
        let stringHolder:string = ""
        let wordLength: number = -1 //initial state
        const words: string[] = []
        for (const char of str){
            if(char==="#" && state===State.READING_LENGTH){
                state = State.READING_STRING
                wordLength = Number(stringHolder)
                stringHolder = ""
                continue
            }
            if (wordLength===0 && state === State.READING_STRING){
                state = State.READING_LENGTH
                words.push(stringHolder)
                stringHolder = ""
            }

            switch(state){
                case State.READING_LENGTH:
                    stringHolder+=char
                    break;
                case State.READING_STRING:
                    stringHolder+=char
                    wordLength--
                    break;
            }
        }
        if (state === State.READING_STRING && wordLength === 0) {
            words.push(stringHolder);
        }
        
        return words
    }
}

enum State {
    READING_LENGTH,
    READING_STRING
}
