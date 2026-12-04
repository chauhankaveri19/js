function checkmarks(marks){
    if(marks>=35){
        return "pass"
    }
    else{
        return "fail"
    }
}
console.log(checkmarks(30))
console.log(checkmarks(90))