let name=prompt("enter tour name")
let age=Number(prompt("enter tour age"))
let grade=Number(prompt("enter your result"))
alert('hello '+ name)
if(grade==100){
    alert("your grade is A+")
}
else if(grade<=99 && grade>=90){
    alert("your grade is A")
}
else if(grade<=89 && grade>=80){
    alert("your grade is B")
}
else if(grade<=79 && grade>=70){
    alert("your grade is C")
}
else if(grade<=69 && grade>=60){
    alert("your grade is D")
}
else if(grade<60){
    alert("your grade is F")
}