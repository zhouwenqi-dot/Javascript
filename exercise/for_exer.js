function multiplyAll(list){
    var product = 1;
    for (var i =0; i < list.length; i++){
        for (var j = 0; j < list[i].length; j++){
            product *= list[i][j];
        }
    }
    return product;
}

var prod = multiplyAll([[1,2],[3,4],[5,6,7]]);
console.log(prod);