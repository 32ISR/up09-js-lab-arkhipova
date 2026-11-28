const temperature = 36.6789
const result = Math.floor(temperature *10 ) / 10
console.log(result)

const a = 17
const b = 5
const result2 = 17/5
console.log(Math.floor(result2))

const randnum = Math.floor(Math.random() * 10) +1
console.groupCollapsed(randnum)

console.log(isNaN("100" / 5 ))
console.log(isNaN("сто" / 5 ))

const max = Math.max(14, -3, 77, 0, -100, 42)
const min = Math.min(14, -3, 77, 0, -100, 42)
console.log(max)
console.log(min)