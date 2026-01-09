var Mylist = [1,2,3,4,5]
function fun_1(list,num){
    list.push(num)
    console.log("inside num",list.shift())
    return list
}
console.log("before",Mylist)
console.log("after",fun_1 (Mylist,6))
