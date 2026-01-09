function checksign(num){
    return num > 0 ? "positive" : "negative";
}

console.log(checksign(10));
console.log(checksign(-5));

function checksign_2(num){
    return num > 0 ? "positive" : num < 0? "negative": "zero";
}
console.log(checksign_2(0));
