function createGrid() {
    const grid = [];
    const values = new Set(); // 用Set避免重复

    for (let row = 0; row < 3; row++) {
        const rowArray = [];
        for (let col = 0; col < 3; col++) {
            while (true) {
                const value = Math.floor(Math.random() * 20) + 1;
                if (!values.has(value)) {
                    rowArray.push(value);
                    values.add(value);
                    break;
                }
            }
        }
        grid.push(rowArray);
    }
    return grid;
}

function displayGrid(grid) {
    for (const row of grid) {
        console.log(row.join(' '));
    }
    console.log("-----------");
}

function checkGrid(grid, value) {
    // 检查value是否在grid中
    for (const row of grid) {
        if (row.includes(value)) {
            return true;
        }
    }
    return false;
}

function changeGrid(grid, value) {
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === value) {
                grid[r][c] = 'X';
            }
        }
    }
    return grid;
}

function checkWin(grid) {
    // 检查行
    for (const row of grid) {
        if (row.every(cell => cell === 'X')) {
            return true;
        }
    }
    // 检查列
    for (let c = 0; c < 3; c++) {
        let allX = true;
        for (let r = 0; r < 3; r++) {
            if (grid[r][c] !== 'X') {
                allX = false;
                break;
            }
        }
        if (allX) return true;
    }
    // 检查两条对角线
    if (grid[0][0] === 'X' && grid[1][1] === 'X' && grid[2][2] === 'X') {
        return true;
    }
    if (grid[0][2] === 'X' && grid[1][1] === 'X' && grid[2][0] === 'X') {
        return true;
    }
    return false;
}

// 主程序逻辑
const grid1 = createGrid();
const grid2 = createGrid();

console.log("Player 1's grid:");
displayGrid(grid1);
console.log("Player 2's grid:");
displayGrid(grid2);

const usedNumbers = new Set();

while (true) {
    const num = Math.floor(Math.random() * 20) + 1;
    if (usedNumbers.has(num)) continue;
    usedNumbers.add(num);

    console.log(`\nNumber drawn: ${num}`);

    if (checkGrid(grid1, num)) {
        changeGrid(grid1, num);
        console.log("Player 1's grid:");
        displayGrid(grid1);
        if (checkWin(grid1)) {
            console.log("Player 1 wins!");
            break;
        }
    } else {
        console.log("Number not in Player 1's grid");
    }

    if (checkGrid(grid2, num)) {
        changeGrid(grid2, num);
        console.log("Player 2's grid:");
        displayGrid(grid2);
        if (checkWin(grid2)) {
            console.log("Player 2 wins!");
            break;
        }
    } else {
        console.log("Number not in Player 2's grid");
    }
}
