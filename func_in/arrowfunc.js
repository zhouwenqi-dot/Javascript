const randomnum = (min,max) => Math.floor(Math.random()*(max - min + 1))+ min
//onsole.log(randomnum(2,8))


list = [1,2,3,4,5,6,7]
list_1 = [1,2,3,4,5,6]


const multiplyAll = (...arrays) => {
    let result = 1
    for (let arr of arrays) {
        for (let num of arr) {
            result *= num
        }
    }
    return result
}

console.log(multiplyAll(list_1, list))  // 正确：计算所有数组元素的乘积

