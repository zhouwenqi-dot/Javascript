for(let i =1; i< 6; i++){
    console.log(`i am the number ${i}`)
}

const createPerson = (name,age,gender)=>({name,age,gender})

console.log(createPerson("wenqi",17,"male"))