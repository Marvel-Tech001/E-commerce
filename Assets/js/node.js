const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi']

fruits.push(5);
console.log(fruits);
fruits.pop();
fruits.shift()
console.log(fruits)
fruits.unshift('strewbarry');
console.log(fruits);
console.log(fruits.includes('orange'));
console.log(fruits.indexOf('orange'));

const newfruits = fruits.map(fruits => fruits.UpperCase());
console.log(newfruits);

const name = ['John', 'Jane', 'Doe', 'smith', 'Emaily']
const newnames = name.map(name => " MR " + name);
console.log(newnames);

const numbers = [1, 2, 3, 4, 5]
const numbers2 = numbers.map(num => num + 2);
console.log(number2);

const numbers3 = numbers.map(num => num ==3);
console.log(numbers3);