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



//with loop
//for loop
let fruuits=["apple","kiwi","orange","mango"]
for(i=0;i<fruuits.length;i++){
    console.log(fruuits[i])
}

let number=[50,60,70,80]
let total=0;
for(i=0;i<number.length;i++){
    total=total+number[i]
}
let average=total/number.length
console.log(average)