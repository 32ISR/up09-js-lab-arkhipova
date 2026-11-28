const sentence = " javascript - это просто! "
const a = sentence.trim()
const b = a[0].toUpperCase() + a.slice(1)
console.log(b)

const name = "иваноы иван"
const group = "ИСР-32"
const srball = 4.75
console.log(`студет ${name}, группа ${group}, средний балл: ${srball}`)

const datestart = "2025-03-15"
const [year, month, day] = datestart.split("-")
console.log(`${day}.${month}.${year}`)

const c = "Node.js разработчик"
console.log(c.startsWith("Node"))
console.log(c.endsWith("разработчик"))

const num = 42
const num1 = ('00000000' + num).slice(-8)
console.log(num1)