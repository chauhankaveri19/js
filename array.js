let mobiles=["samsung","iphone"]
mobiles.push("realme")
console.log(mobiles)
console.log(mobiles.length)

let fruits = ["Apple", "Mango"];

fruits.push("Banana");
fruits.unshift("Orange");
fruits.pop();

console.log(fruits);
console.log(fruits.length);

let subjects=["dm","aws","python"]
console.log(subjects.indexOf("aws"))
console.log(subjects.includes("aws"))
console.log(subjects.includes("django"))
console.log(subjects.splice(0,2))