function numberType(num) {
if(num > 0) return 'positive'
else if(num < 0) return 'negative'
else if(num === 0) return 'neutral'
else return 'Invalid'
}
console.log(numberType('a'))
