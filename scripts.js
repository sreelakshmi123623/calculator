// 1. display number in text box

function displayNumber(num){
    result.value+=num
}

//2. clear text box

function clearBox(){
    result.value=""
}

//3.evaluate expression

function evaluateExpression(){
    result.value=eval(result.value)//eval() A String value that contains valid JavaScript code.Evaluates JavaScript code and executes it.
}

//4.remove last item from text box

function removeLast(){
    result.value=result.value.slice(0,-1)//String.slice(start?: number, end?: number): string
}