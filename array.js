let marks =[34,45,56,12]
let users = ['bimal','arun','anu']
let stud1 = ['arun',23,'pass']

console.log(marks[0]);
console.log(marks[10]);
console.log('marks array',marks);
marks[0]=55
delete marks[0]
console.log("marks array after update",marks);
marks[4]=100
console.log("marks array after addition",marks);
marks[10]=88
console.log(marks)
marks.pop()
delete marks[1]
marks.push(2)//add 2 at the end
console.log(marks)
marks.shift(1)//Removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
console.log(marks)
marks.unshift(1)
console.log(marks)
