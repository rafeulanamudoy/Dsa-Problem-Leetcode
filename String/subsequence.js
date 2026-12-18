var isSubsequence = function (s, t) {
   

    if(s.length==0 && t.length===0){
        return true
    }
    let slow = 0
 
    for (let i = 0; i < t.length; i++) {

        console.log(slow, "chekc slow")


        if (t[i] === s[slow]) {


            slow++

        }

        if (slow == s.length) {

            return true
        }

    }

    return false
};


const result = isSubsequence("", "")

console.log(result)