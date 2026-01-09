function wordblanks (myNoun, myAdjective, myVerb, myAdverb){
    var result = ""
    result += "The"+' '+myNoun+' '+myAdjective+' '+myVerb+' '+myAdverb+'.'
    return result

}

console.log(wordblanks("dog","big","ass","quicilly"))