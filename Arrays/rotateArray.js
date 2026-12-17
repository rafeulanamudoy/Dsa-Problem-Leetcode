// var rotate = function (nums, k) {








//     for (let i = 0; i < k; i++) {

//         nums.unshift(nums[nums.length - 1])
//         nums.pop()
//     }
  
//     return nums
// };



var rotate = function(nums, k) {
    const n = nums.length;
    k = k % n;

    function reverse(left, right) {
        while (left < right) {
            [nums[left], nums[right]] = [nums[right], nums[left]];
            left++;
            right--;
        }
    }

    reverse(0, n - 1);
    reverse(0, k - 1);
    reverse(k, n - 1);

    return nums;
};



const result = rotate([1,2,3,4,5,6,7], 3)

console.log(result)