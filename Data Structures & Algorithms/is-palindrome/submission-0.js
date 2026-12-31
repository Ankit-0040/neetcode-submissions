class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let updatedString = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
        // console.log(updatedString);
        let left = 0;
        let right = updatedString.length - 1
        while(left < right){
            if(updatedString[left] === updatedString[right]){
                left++;
                right--;
            }else return false;
        }
        return true;
    }
}
