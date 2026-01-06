//======================Javascript Arrays================================

//JS Set to Array Conversion
// a. Using Spread Operator 
let tags = new Set(['javascript', 'css', 'html']);
let tagArray = [...tags]
console.log(tagArray);  // javascript css html



// b.Using Array.from()
const scores = new Set([85,90,85,95]);
let scoreArray = Array.from(scores);
console.log(scoreArray); // [85,90,95]

// Insert element in an Array
// a. Inserting at the beginning with unshift()
let tasks = ['study', 'exercise','callFriend'];
let PriorityTask = 'Buy groceris'
tasks.unshift(PriorityTask);
console.log(tasks); // buy groceries, study, exercise, call frined

// b.Inserting at the end with push
let cart = ['shirt', 'pants', 'shoes'];
let newItem = 'Hat';
cart.push(newItem);
console.log(cart); // [shirt,pants, shoes, hats]