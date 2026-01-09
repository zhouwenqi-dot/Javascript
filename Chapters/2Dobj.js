function getObject(location, item){
    var mydict= {"inside house":{
    "living room":"sofa","bedroom":"bed","kitchen":"cooker"
        },
             "outside house":{
                "garden":"flowers","garage":"car"
            }
    }


    if(location in mydict){
        if(item in mydict[location]){
            object = mydict[location][item]
            return object
        }else{
            return "item not found"
        }
    }else{
        return "location not found"
    }
}
console.log(getObject("inside house","kitchen"))
console.log(getObject("outside house","garage"))
console.log(getObject("inside house","bathroom"))
console.log(getObject("school","classroom"))