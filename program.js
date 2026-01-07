var productExceptSelf = function(nums) {
    let n = nums.length;
    let answer = new Array(n).fill(1);

    let leftProduct = 1;
    for(let i=0; i<n; i++){
        answer[i] = leftProduct;
        leftProduct *= nums[i];
    }

    let rightProduct = 1;
    for(let j = n-1; j>=0; j--){
        answer[j] *= rightProduct;
        rightProduct *= nums[j];
    }

    return answer;
};
