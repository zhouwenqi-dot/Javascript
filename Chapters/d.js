const name = "Alice";
const age = 25;


// 模板字面量写法
console.log(`My name is ${name} and I'm ${age} years old.`);
console.log(`I am ${age} years old` )

const names = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace"];

// 简单的名字列表
const nameList = `
<ul>
  ${names.map(name => `<li>${name}</li>`).join('')}
</ul>
`;

console.log(nameList);