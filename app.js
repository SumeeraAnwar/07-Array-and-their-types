// JavaScript Array Assignments 
// Question: 1 Create an array of 3 student names and add one more using push(). 

let studentnames = ["Sumeera" , "Anwar" , "Qadeer"];
// Push = Add new item in last of the array list 
studentnames.push("Nadeem"); 
// (.) is used for method 
console.log(studentnames);



// Question:2 Remove the last item from an array of fruits using pop(). 
let fruits = ["Apple", "Mango", "Watermelon", "Grapes"];
// pop = Remove last item in list
fruits.pop();
console.log(fruits);


// Question : 3 Add "Monday" to the beginning of a days array using unshift(). 
let days = ["Tuesday" , "Wednesday" , "Thursday" , "Friday", "Saturday" , "Sunday"];
// unshift = Add new item  in start of the array list 
days.unshift("Monday");
console.log(days);


// Question : 4 Remove the first item from an array of colors using shift(). 
let colour = ["Red", "blue" ,"Pink", "Yellow" , "Brown"];
// shift = Remove item  in start of the array list 
colour.shift();
console.log(colour);

// Question : 5 Use splice() to insert "Math" and "Science" at index 2 of a subjects array. 

let subjects = ["English" , "Urdu", "Social Science", "Computer"];
// you can add, delete or change in middle of the array in anyway
subjects.splice(2, 2, "Math", "Science")
console.log(subjects);

// Question: 6 Use splice() to remove 2 elements starting from index 1 of a cities array.
let cities = ["Karachi", "Quetta", "Multan"];
// you can add, delete or change in middle of the array in anyway here we remove 2 elements from list with index 1 is used for Quetta and 2 index is used for Multan index
cities.splice(1,2);
console.log(cities);

// Question : 7 Use slice() to get the first 3 items from a countries array. 
let countries = ["Pakistan", "UK" , "America" , "Canada", "france", "China" , "Suadi Arabia"];
// Slice = used for shallow copy of the array 
let threecountries = countries.slice(0,3);

console.log(threecountries);

// Question: 8 Convert the string "apple,banana,mango" into an array using split(). 
let fruit = "apple, banana,mango";

// Split the array  whereever there's comma turning it into an array
let newArray =  fruit.split("");
console.log(newArray);
 

// Question : 9 Join an array of characters ['J','S'] into a single string using join().
let characters = ['J', 'S', 'W', 'A'];
// join array in one line or array
let joinArray = characters.join("");
console.log(joinArray);

// Question: 10 Combine two arrays ['pen','pencil'] and ['eraser','sharpener'] using concat().

let combine1 = ['pen', 'pencil'];
let combine2 = ['eraser', 'sharpener'];
let combine3 = ['notebook', 'Register']
// tow or more array concate combine in one array 
let combinethem = combine1.concat(combine2).concat(combine3);
console.log(combinethem);


// Question : 11 Sort an array of numbers [10, 5, 2, 8] using sort() (as strings). 
let num1 = [10,5,2,8];
let sortingArray = num1.sort();
console.log(sortingArray);


// Question : 12 Sort an array of names alphabetically using sort(). 
let name = ["Sumeera", "Anwar", "Qadeer", "Nadeem", "Zahida" ,"Bushra",
    "Zeeshan", "Bano", "Muskan"];   
//sorting an array  
let sortingname = name.sort();
console.log(sortingname);
    
// Question : 13 Reverse the order of an array of numbers using reverse(). 
let num2 = [0,1,2,3,4,5,6,7,8,9,10]
// Reverse an order of the array
let reversenumber = num2.reverse()
console.log(reversenumber);

// Question: 14 Use indexOf() to find the index of "Blue" in a colors array. 
let colors = ["Pink", "Green", "Blue" ,"Purle", "Yellow"];
// Find index in array
let findindex = colors.indexOf("Blue");
let findindex2 = colors.indexOf("Yellow")
console.log(findindex);
console.log(findindex2);



// Question :15 Add three new items to an empty array using push(). 
let items = [];
items.push("Box","Pencil","Notebook");
console.log(items);


// Question : 16 Remove the middle item from an array of 5 numbers using splice(). 

let num3 = [4,9,12,45,70];
// Splice is used for remove items in middle of the array using index
num3.splice(2,1);
console.log(num3);



// Question : 17 Create a string "HTML CSS JavaScript" and convert it to an array using split().

let languages = "HTML CSS JavaScript";
// split is used for braking the array into pieces 
let changeintostring = languages.split(" ");
console.log(changeintostring);


// Question : 18 Create an array ['a', 'b', 'c'], reverse it, then join it with - in between.

let Arraylist = ['a', 'b', 'c'];
Arraylist.reverse();
let joiningletter = Arraylist.join('-')
console.log(joiningletter);


// Question : 19 Check if "Karachi" exists in an array using indexOf() and show its index. 
let findcity = ["Peshawar", "Karachi", "Quetta", "Multan"];
let find = findcity.indexOf("Karachi");
console.log(find);


// Question: 20 Concatenate two arrays of even and odd numbers using concat() and then reverse them.

let even = [2,4,6,8,10,12,14,16,18,20];
let odd = [1,3,5,7,9,11,13,15,17,19,21];

let combinenumbers = even.concat(odd);
console.log(combinenumbers);
let check =combinenumbers.reverse();
console.log(check);


