let numbersPerBet = 15;
let baseBetPerNumber = 10;
let currentBetPerNumber = baseBetPerNumber;
let totalNumbers = 49;
let totalInvestment = 0;
let totalProfit = 0;
let winCount = 0;
let loseCount = 0;
let consecutiveLosses = 0;
let roundHistory = [];
let drawnNumbersHistory = [];

// 初始选择15个号码
let myNumbers = [];
while (myNumbers.length < numbersPerBet) {
    let randomNum = Math.floor(Math.random() * totalNumbers) + 1;
    if (!myNumbers.includes(randomNum)) {
        myNumbers.push(randomNum);
    }
}
myNumbers.sort((a, b) => a - b);

console.log("🎯 中奖加注 + 换号策略");
console.log("初始号码：" + myNumbers.join(","));
console.log("基础下注：" + baseBetPerNumber + "元/号码");
console.log("策略：");
console.log("1. 中奖后把赢的钱加进去继续下注");
console.log("2. 中奖后随机换一个号码（不与现有号码重复）");
console.log("");

console.log("=== 模拟8轮开奖 ===");

for (let round = 1; round <= 8; round++) {
    // 确定本轮下注金额（中奖后使用赢的钱加注）
    if (round === 1) {
        currentBetPerNumber = baseBetPerNumber;
    } else {
        currentBetPerNumber = baseBetPerNumber + (consecutiveLosses * 10);
    }
    
    let totalBetThisRound = numbersPerBet * currentBetPerNumber;
    totalInvestment += totalBetThisRound;
    
    // 开奖
    let drawnNumber = Math.floor(Math.random() * totalNumbers) + 1;
    drawnNumbersHistory.push(drawnNumber);
    
    let isWin = myNumbers.includes(drawnNumber);
    
    if (isWin) {
        winCount++;
        let winAmount = currentBetPerNumber * 47;
        let roundProfit = winAmount - totalBetThisRound;
        totalProfit += roundProfit;
        
        // 中奖后逻辑
        consecutiveLosses = 0;
        
        // 1. 中奖后换一个号码
        let oldNumberToReplace = myNumbers[Math.floor(Math.random() * myNumbers.length)];
        let newNumber;
        do {
            newNumber = Math.floor(Math.random() * totalNumbers) + 1;
        } while (myNumbers.includes(newNumber));
        
        // 替换号码
        let index = myNumbers.indexOf(oldNumberToReplace);
        myNumbers[index] = newNumber;
        myNumbers.sort((a, b) => a - b);
        
        roundHistory.push({
            round: round,
            betPerNumber: currentBetPerNumber,
            totalBet: totalBetThisRound,
            drawnNumber: drawnNumber,
            result: "中奖",
            winAmount: winAmount,
            profit: roundProfit,
            consecutiveLosses: 0,
            numberReplaced: oldNumberToReplace,
            newNumber: newNumber,
            currentNumbers: [...myNumbers]
        });
        
        console.log(`第${round}轮：✅ 中奖！`);
        console.log(`   每个号码下注: ${currentBetPerNumber}元`);
        console.log(`   总下注金额: ${totalBetThisRound}元`);
        console.log(`   开奖号码: ${drawnNumber}`);
        console.log(`   中奖金额: ${winAmount}元`);
        console.log(`   本轮盈利: ${roundProfit}元`);
        console.log(`   累计盈利: ${totalProfit}元`);
        console.log(`   🔄 换号: ${oldNumberToReplace} → ${newNumber}`);
        console.log(`   新号码组: ${myNumbers.join(",")}`);
        console.log(`   💰 下轮使用赢的钱加注`);
        
    } else {
        loseCount++;
        consecutiveLosses++;
        totalProfit -= totalBetThisRound;
        
        roundHistory.push({
            round: round,
            betPerNumber: currentBetPerNumber,
            totalBet: totalBetThisRound,
            drawnNumber: drawnNumber,
            result: "未中奖",
            winAmount: 0,
            profit: -totalBetThisRound,
            consecutiveLosses: consecutiveLosses,
            numberReplaced: null,
            newNumber: null,
            currentNumbers: [...myNumbers]
        });
        
        console.log(`第${round}轮：❌ 未中奖`);
        console.log(`   每个号码下注: ${currentBetPerNumber}元`);
        console.log(`   总下注金额: ${totalBetThisRound}元`);
        console.log(`   开奖号码: ${drawnNumber}`);
        console.log(`   本轮亏损: ${totalBetThisRound}元`);
        console.log(`   累计盈利: ${totalProfit}元`);
        console.log(`   连续未中奖: ${consecutiveLosses}次`);
        
        if (consecutiveLosses > 0) {
            let nextBet = baseBetPerNumber + (consecutiveLosses * 10);
            console.log(`   ⬆️  下轮每个号码加注至: ${nextBet}元`);
        }
    }
    console.log("---");
}

console.log("\n=== 详细统计 ===");
console.log(`中奖次数: ${winCount}次`);
console.log(`未中奖次数: ${loseCount}次`);
console.log(`最终连续未中奖: ${consecutiveLosses}次`);
console.log(`中奖率: ${((winCount / 8) * 100).toFixed(1)}%`);
console.log(`总投入: ${totalInvestment}元`);
console.log(`总盈利: ${totalProfit}元`);
console.log(`最终余额: ${totalProfit > 0 ? "+" : ""}${totalProfit}元`);
console.log(`回报率: ${((totalProfit / totalInvestment) * 100).toFixed(2)}%`);

// 换号统计
console.log(`\n=== 换号统计 ===`);
let totalNumbersReplaced = roundHistory.filter(round => round.numberReplaced !== null).length;
console.log(`总换号次数: ${totalNumbersReplaced}次`);
console.log(`已开号码历史: ${drawnNumbersHistory.join(",")}`);
console.log(`最终号码组: ${myNumbers.join(",")}`);

// 显示换号历史
console.log(`\n=== 换号历史 ===`);
roundHistory.forEach(round => {
    if (round.numberReplaced !== null) {
        console.log(`第${round.round}轮: ${round.numberReplaced} → ${round.newNumber}`);
    }
});

// 下注分析
console.log(`\n=== 下注分析 ===`);
console.log("轮次 | 每个号码下注 | 总下注 | 开奖号 | 结果 | 换号 | 盈利");
console.log("----|------------|--------|--------|------|------|------");
roundHistory.forEach(round => {
    let resultIcon = round.result === "中奖" ? "✅" : "❌";
    let profitSign = round.profit >= 0 ? "+" : "";
    let replaceInfo = round.numberReplaced ? `${round.numberReplaced}→${round.newNumber}` : "-";
    console.log(`${round.round}   | ${round.betPerNumber}元       | ${round.totalBet}元 | ${round.drawnNumber}    | ${resultIcon}   | ${replaceInfo} | ${profitSign}${round.profit}元`);
});