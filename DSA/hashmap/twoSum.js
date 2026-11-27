//   Given an array of integers nums and an integer target, return the indices i and j such that nums[i] + nums[j] == target and i != j.
// You may assume that every input has exactly one pair of indices i and j that satisfy the condition.
// Input: 
// nums = [3,4,5,6], target = 7

// Output: [0,1]

// Approach 1: Brute Force (Nested Loops)
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
}

console.log(twoSum([3, 4, 5, 6], 7));
// [0, 1]


// How it works:
// -The outer loop selects the first element.
// -The inner loop checks every element after it.
// -If the sum equals the target, return both indices.
// -j = i + 1 ensures that we don't use the same element twice or check duplicate pairs.

// Complexity:

// Time: O(n²) – Two nested loops check all possible pairs.
// Space: O(1) – No additional data structure is used.


// Approach 2: Optimised (Hash Map)
// Idea: Instead of checking every possible pair, use a Hash Map (Map in JavaScript) to remember previously visited elements and their indices.
// For every element, calculate its complement:
// complement = target - nums[i]
// Check whether the complement already exists in the map.
// If it exists, we have found the required pair.
// Otherwise, store the current element and its index in the map.

let nums=[3,4,5,6],target = 7
  function twoSum(nums, target) {
        let mp=new Map()
        for(let i=0;i<nums.length;i++){
            let cp=target-nums[i]
            if(mp.has(cp)) return [mp.get(cp),i]
            mp.set(nums[i],i)
        }
  }
console.log(twoSum(nums,target));


// Key takeaway:

// Instead of searching for the required pair using nested loops, use a Hash Map to store previously visited elements. For each new element, search for its complement.
// This reduces the time complexity from O(n²) to O(n) on average.
// Important: Check whether the complement exists before inserting the current element. This ensures that an element is never paired with itself.