function greet(){
    console.log("hello")
}
greet()

function addition(){
    let a=20;
    let b=50;
    console.log(a+b);
}

function student(){
   let  name="kaveri";
    let course="bca";
    let college="silver oak ";
    let semester=5;
    console.log("name is:"+name ,
        "course is:"+course,
        "college is:"+college,
        "semester is :"+semester)
}
student()

function example(name){
    console.log("hello"+ "   "+ name)
}
example("kaveri")
example("john")

function sum(x,y){
    console.log(x+y)

}
sum(10,20)
sum(50,30)

function summ(e,f){
    return e+f;

}
let show=summ(20+30)

function percentage(obtainedmarks,totalmarks){
    return (obtainedmarks/totalmarks)*100;
}
let percent=percentage(450,500)

function square(q) {
    return q * q;
}

let ans = square(5);

console.log(ans);