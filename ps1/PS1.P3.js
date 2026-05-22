const FunctionP3 = (originalString, decorator) => {
    let processed = decorator(originalString);
    return processed;
}

const lambda1 = (originalString) => originalString.replace(/c/gi, '#c').split('#');

const lambda2 = (originalString) => {
    let myObject = {
        originalString: originalString,
        modifiedString: originalString.replace(/a/gi, 'A'),
        numberReplaced: originalString.match(/a/gi).length,
        length: originalString.replace(/a/gi, 'A').length
    };
    console.log(`originalString: ${myObject.originalString}; modifiedString: ${myObject.modifiedString}; numberReplaced: ${myObject.numberReplaced}; length: ${myObject.length}`);
    return myObject;}

console.log(`${FunctionP3('supercalifragilisticexpialidocious', lambda1)}`);
console.log(`${FunctionP3('supercalifragilisticexpialidocious', lambda2)}`);