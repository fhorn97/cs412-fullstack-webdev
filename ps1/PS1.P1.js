const alpha = str => {
    return str.split('').sort().join('').trim();
}
console.log(alpha('supercalifragilisticexpialidocious'));