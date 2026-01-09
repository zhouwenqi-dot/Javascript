let object = {"a" :  1, "b" : 2, "c" : 3}
function get(obj){
    const{a, b} = obj
    return [a, b]  
}
console.log(get(object))

 






/* 
var value_a = object.a
var value_b = object.b
var value_c = object.c
console.log(value_a,value_b,value_c) 


value_a2 = object["a"]
console.log(value_a2)

var obj = {1: "wenqi", 2: "zhouwenqi"}
console.log(obj[1])

object.d = 4 
console.log(object)

object["e"] = 5
console.log(object)

delete object.b
console.log(object)

function match(value){
    var result = ""
    mydict = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five"}
    if (value in mydict){
        result = mydict[value]
        return result
    }else{
        return "not in the list"
    }
}

console.log(match(3))

function check(obj,KEY){
    if(obj.hasOwnProperty(KEY)){
        return obj[KEY]
    }else{
        return "not found"
    }
    
}
console.log(check(object,"a"))
 */  
const AVG_TEMPERATURES = {
    today : 18,
    tomorrow : 13
}

function getTemOfTmrw(avgTemperature){
    const{tomorrow : tempOfTmorrow}=avgTemperature

    return tempOfTmorrow
}

console.log(getTemOfTmrw(AVG_TEMPERATURES))

function gettemp(tempt){
    const{today : tempofto}= tempt
    return tempofto
}

console.log(gettemp(AVG_TEMPERATURES))


const createPerson = (name, age, gender) => ({name, age, gender})
console.log(createPerson("zhouwenqi",56, "male"))