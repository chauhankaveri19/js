let mobile={
    brand:"samsung",
    model:"s24",
    price:"50000",
    color:"black"
}
mobile.price="54000"
mobile.ram="8gb"
console.log("brand:",mobile.brand)
console.log("color:",mobile.color)
console.log("model:",mobile.model)
console.log("price:",mobile.price)
console.log("ram:",mobile.ram)


let student={   
    name:"john",
    course:"bca",

    introduce:function(){
        console.log("my name is :"+this.name)
        console.log("my course is:"+this.course)
    }
}
student.introduce()