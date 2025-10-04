// Task 1: Create the Profile
// Profile array structure: [name, age, subscriptionStatus, location, hobbiesArray]
const profile = [
  "Ava Brooks",       // user name
  28,                  // age
  true,                // subscription status (true = active)
  "Portland, OR",     // user's location
  ["hiking", "photography"] // user's hobbies (at least two)
];

// Task 2: Access and Log Profile Details
console.log("User's name:", profile[0]);
console.log("User's second hobby:", profile[4][1]);

// Task 3: Modify the Profile
// Update the user's age
profile[1] = 29;
// Add a new hobby
profile[4].push("cooking");

// Task 4: Display the Updated Profile
console.log("Updated profile:", profile);
