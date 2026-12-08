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


let Student={
    name:"alice",

    Introduce:function(city){
        console.log("my name is:"+this.name)
        console.log("my city is:"+city)
    }
}
Student.Introduce("SURAT")
Student.Introduce("rajkot")

let Mobile={
    brand:"iphone",

    showdetail:function(price,color){
        console.log(this.brand+" price is"+" "+price+"and color is"+" " +color)
    }
}
Mobile.showdetail(50000,"black")

let sale={
    product:"headphone",

   
    greet:function(price,discount){
         let result=(price-discount)
        console.log("headphone price is  "+" "+price+"discount is:"+" "+discount+"final price is:"+result)

    }
}
sale.greet(20000,5000)



