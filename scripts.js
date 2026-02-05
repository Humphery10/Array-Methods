const students = ["Francis" , "Nichole" , "Humphery" , "David" , ];

console.log(students);

// // push methods adds to the end of the array
// students.push("Sam")
// console.log(students);

// // pop methods adds to the end of the array
// students.pop()
// console.log(students);

// // shifts method removes from the beginning of the Array
// students.shift()
// console.log(students)

// // unshift methods adds to the beginning of the Array
// students.unshift()
// console.log(students)

// // join method adds a seperator in between an Array
// console.log(students.join("-"))

// delete students[2]
// console.log(students)


// students.splice(startIndex ,  num-of-items-to-delete , items-to-add)
// students.splice(2, 0 , "Josh")
// console.log(students)


const cars = ["Mercedes benz" , "Cadillac" , "Volkswagon" , "Honda" , "Rolls Royces"]

console.log(cars);
// slice method removes items from an array starting from the start index to the end index and returns a new array
console.log(cars.slice(0, 2));


// reverse method revereses the order of the items in an array
// cars.reverse()
// console.log(cars)


// console.log(cars.indexOf("Volkswagon"))

// // find returns to the first item that satisifes a specific command 
// const search = cars.find(item => item.includes("l"))
// console.log(search)


// // filter returns an array that begins/satisfies a specific command
// const searchItems = cars.filter(item => item.includes("a"))
// console.log(searchItems)



// // forEach runs a function for each item in the array
// cars.forEach((item , index) => {
// //     console.log(index+1 +"-" +" " + item)
// })


// map method can be used to change value in the UI
cars.map(item => console.log(item))

console.log(cars.length)

console.log(cars[2])

// Return


