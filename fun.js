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



//function with return keyword
function addtwonumber(a,b){
 let result=a+b
 return result
}
result= addtwonumber(5,2)
console.log("Result:",result)

function loggedin(username){
    if(username===undefined){
        console.log("enter your name")
        return
    }
    return `${username} logged in`
}
console.log(loggedin("kaveri"))

console.log(loggedin())
function first(){
    console.log("hello world")
}
first()

function add(a,b){
    return (a+b)
}
console.log(add(5,6))

let z=49
function check(){
    if(z%2==0){
        console.log("even")
    }
    else{
        console.log("odd")
    }
}
check()



let a=2
let b=7
let c=80
function largest(){
    if(a>b && a>c){
        console.log("a is largest")
    }
    else if(a<b && b>c){
        console.log("b is largest")
    }
    else{
        console.log("c is largest")
    }
}
largest()


    function marks(marks1,marks2,marks3){
        return marks1 + marks2 + marks3
    }
    let total=marks(20,30,40)
    console.log(total)

function sqaure(a){
    return a*a
}
let result=sqaure(2)
console.log(result)


function per(p,q,r,s,t){
    return p+q+r+s+t /5
}
let w=per(20,30,4,50,60)
console.log(w)
