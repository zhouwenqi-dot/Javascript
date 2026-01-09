var list = []
for (var i = 0; i <10; i ++){
    list.push([])
    for (var j = 1 ;j<=10; j++){
        list[i].push(j)
    }
}
console.log(list)

var total = 0
for (var x = 0; x < list.length; x++){
    var rowtotal = 0
    for (var y = 0; y < list[x].length; y++){
       total += list[x][y]
       rowtotal += list[x][y]
    }
}

var total_2 = total /list.length
console.log(total)
console.log(total_2)
console.log(rowtotal)

