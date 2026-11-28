const num = [4, 5, 3, 5, 2, 4, 5, 3]
const fin = num.reduce((sum, num)=> sum + num, 0) / num.length
console.log('Средний балл: ' , fin.toFixed(2))

const num1 = num.filter(num => num > 3).map(num => "Оценка: " + num)
console.log(num1)

const fruit = ["банан", "яблоко", "вишня", "абрикос", "груша"]
const sort = fruit.sort().join(", ")
console.log(sort)

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const num2 = products.filter(products => products.price < 10000)
const prodName = products.map(products => products.name)
const prodSum = products.reduce((sum, products) => sum + products.price, 0)
console.log(num2)
console.log(prodName)
console.log(prodSum)

const num3 = [12, 45, 7, 33, 18]
const fin1 = num3.some(num3 => num3 > 40)
const fin2 = num3.every(num3 => num3 > 5)
console.log(fin1)
console.log(fin2)