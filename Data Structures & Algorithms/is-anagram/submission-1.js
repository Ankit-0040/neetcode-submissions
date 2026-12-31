class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // if(s.length === t.length){
        //     const characterS = s.split('').sort().join()
        //     const characterT = t.split('').sort().join()
        //     return characterS == characterT;
        // }
        let count = new Map();

        for (let character of s) {
            count.set(character, (count.get(character) || 0) + 1);
        }

        for (let char of t) {
            if (!count.has(char)) return false; // If char not found, not an anagram
            count.set(char, count.get(char) - 1);
            if (count.get(char) === 0) count.delete(char);
        }

        return count.size === 0;
    }
    }
