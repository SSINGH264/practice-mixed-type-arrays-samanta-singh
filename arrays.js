//Task 1:
let newUserProfile = [
  "Jane Austin",                   // User name (string)
  38,                             // Age (number)
  true,                          // Subscription status (boolean: true = subscribed)
  "New York, USA",              // Location (string)
  ["reading", "writing"]      // Hobbies (array of strings)
  ];

//Task 2:

console.log("User's Name:", newUserProfile[0]);               // Accessing the user name
console.log("Second Hobby:", newUserProfile[4][1]);           // Accessing the second hobby

// Task 3:

newUserProfile[1] = 29;
newUserProfile[4][2] = "painting";

// Task 4:

console.log("Updated User Profile:", newUserProfile);