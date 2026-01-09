function createGrid(row,col){
   const grid = [ ];
   for (let i = 0; i < row; i++){
         grid.push([]);
         for (let j = 0; j < col; j++){
                grid[i].push(Math.floor(Math.random()*9)+1);
         }
   }
   return grid;
}

function rotateGrid_c90(grid){
    const n = grid.length;
    const c90_newgrid = [];
    for (let i = 0; i < n; i++){
        c90_newgrid.push([]);}
    for (let i = 0; i < n; i++){
        for (let j = 0; j < n; j++){
            c90_newgrid[j][n-1-i] = grid[i][j];
        }
    }
    return c90_newgrid;
}


function rotateGrid_a90(grid){
    const n = grid.length;
    const a90_newgrid = [];
    for (let i = 0; i < n; i++){
        a90_newgrid.push([]);}
    for (let i = 0; i < n; i++){
        for (let j = 0; j < n; j++){
            a90_newgrid[n-1-j][i] = grid[i][j];
        }
    }
    return a90_newgrid;
}


function rotateGrid_180(grid){
    return rotateGrid_c90(rotateGrid_c90(grid));
}

function printGrid(grid){
    for (let i = 0; i < grid.length; i++){
        console.log(grid[i].join(" "));
    }   
    console.log("------------");
}

function diagnoal_sum(grid){
    let sum = 0;     
    const n = grid.length;
    for (let i = 0; i < n; i++){
        sum += grid[i][i];
        sum += grid[i][n-1-i];
    }   
    return sum;
}


// Create 4x4 matrix
var P1_grid = createGrid(3,3);
var P2_grid = createGrid(3,3);

console.log("Original P1 Grid:");
printGrid(P1_grid);
console.log("Original P2 Grid:");
printGrid(P2_grid);



    var sum_P1 = diagnoal_sum(P1_grid)
    var sum_P2 = diagnoal_sum(P2_grid)
    console.log("P1 diagonal sum: " + sum_P1);
    console.log("P2 diagonal sum: " + sum_P2);
while (sum_P1 <200 && sum_P2 <200){
    var list = [-90,90,180]
    const randomDegree = list[Math.floor(Math.random() * list.length)];

    if (sum_P1 > sum_P2){
        switch(randomDegree){ 
            case -90:
                console.log("P2 rotates -90 degrees");
                P2_grid = rotateGrid_a90(P2_grid);
                printGrid(P2_grid);
                sum_P2 += diagnoal_sum(P2_grid);
                console.log("New P2 diagonal sum: " + sum_P2);
                break;
            case 90:
                console.log("P2 rotates 90 degrees");
                P2_grid = rotateGrid_c90(P2_grid);
                printGrid(P2_grid);
                sum_P2 += diagnoal_sum(P2_grid);
                console.log("New P2 diagonal sum: " + sum_P2);
                break;
            case 180:
                console.log("P2 rotates 180 degrees");
                P2_grid = rotateGrid_180(P2_grid);
                printGrid(P2_grid);
                sum_P2 += diagnoal_sum(P2_grid);
                console.log("New P2 diagonal sum: " + sum_P2);
                break;
       

        } 
    
    }else if (sum_P1 < sum_P2){
        switch(randomDegree){ 
            case -90:  
                console.log("P1 rotates -90 degrees");
                P1_grid = rotateGrid_a90(P1_grid);
                printGrid(P1_grid);
                sum_P1 += diagnoal_sum(P1_grid);
                console.log("New P1 diagonal sum: " + sum_P1);
                break;
            case 90: 
                console.log("P1 rotates 90 degrees");
                P1_grid = rotateGrid_c90(P1_grid);
                printGrid(P1_grid);
                sum_P1 += diagnoal_sum(P1_grid);
                console.log("New P1 diagonal sum: " + sum_P1);
                break;          
            case 180:
                console.log("P1 rotates 180 degrees");
                P1_grid = rotateGrid_180(P1_grid);
                printGrid(P1_grid);
                sum_P1 += diagnoal_sum(P1_grid);
                console.log("New P1 diagonal sum: " + sum_P1);
                break;
        }
    }else{
    console.log("Both players have the same diagonal sum."+sum_P1,sum_P2);
    switch(randomDegree){ 
            case -90:
                console.log("P2 rotates -90 degrees");
                P2_grid = rotateGrid_a90(P2_grid);
                printGrid(P2_grid);
                sum_P2 += diagnoal_sum(P2_grid);
                console.log("New P2 diagonal sum: " + sum_P2);
                break;
            case 90:
                console.log("P2 rotates 90 degrees");
                P2_grid = rotateGrid_c90(P2_grid);
                printGrid(P2_grid);
                sum_P2 += diagnoal_sum(P2_grid);
                console.log("New P2 diagonal sum: " + sum_P2);
                break;
            case 180:
                console.log("P2 rotates 180 degrees");
                P2_grid = rotateGrid_180(P2_grid);
                printGrid(P2_grid);
                sum_P2 += diagnoal_sum(P2_grid);
                console.log("New P2 diagonal sum: " + sum_P2);
                break;
    }
    switch(randomDegree){ 
            case -90:  
                console.log("P1 rotates -90 degrees");
                P1_grid = rotateGrid_a90(P1_grid);
                printGrid(P1_grid);
                sum_P1 += diagnoal_sum(P1_grid);
                console.log("New P1 diagonal sum: " + sum_P1);
                break;
            case 90: 
                console.log("P1 rotates 90 degrees");
                P1_grid = rotateGrid_c90(P1_grid);
                printGrid(P1_grid);
                sum_P1 += diagnoal_sum(P1_grid);
                console.log("New P1 diagonal sum: " + sum_P1);
                break;          
            case 180:
                console.log("P1 rotates 180 degrees");
                P1_grid = rotateGrid_180(P1_grid);
                printGrid(P1_grid);
                sum_P1 += diagnoal_sum(P1_grid);
                console.log("New P1 diagonal sum: " + sum_P1);
                break;
    }
    
 }
}

if (sum_P1 >= 200){
    console.log("P1 wins with diagonal sum: " + sum_P1);
}
if (sum_P2 >= 200){
    console.log("P2 wins with diagonal sum: " + sum_P2);
}






