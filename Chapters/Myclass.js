class SpaceShuttle{
    constructor(targetPlanet){
        this.targetPlanet = targetPlanet;
    }
}

var zeus = new SpaceShuttle("jupiter")
console.log(zeus.targetPlanet)

function makeclass(){
    class vegetable{
        constructor(name){
            this.name = name
        }
    }
    return vegetable
}

const vegetable = makeclass();
const carrot = new vegetable("carrot")
console.log(carrot.name);


class Book{
    constructor(author){
        this.author = author;
    }


    get writer(){
        return this._author;
    }

    set writer(UpdatedAuthor){
        this._author = UpdatedAuthor;
    }
}

function makeClass(){
    class Thermostat{
        constructor(temp){
            this._temp = 5/9 * (temp - 32);
        }
        get temperature(){
            return this._temp;
        }
        set temperature(updatedTemp){
            this._temp = updatedTemp;
        }
    }
    return Thermostat;
}

const Thermostat = makeClass();
const thermos = new Thermostat(76);
let temp = thermos.temperature;
console.log(temp)
thermos.temperature =26;
temp = thermos.temperature;
console.log(temp)