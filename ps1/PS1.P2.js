const getOperator = expression => {
    switch (expression.substring(1, 2)) {
        case '+': return (left, right) => left + right;
            break;

        case '*': return (left, right) => left * right;
            break;

        case '-': return (left, right) => left - right;
            break;

        case '/': return (left, right) => left / right;
            break;
    }
}
const expression = '4/3';
const mathFunction = (expression) => {getOperator(expression);}
console.log(`${mathFunction}`);
console.log(`${expression} = ${mathFunction(expression.charAt(0), expression.charAt(2))}`)