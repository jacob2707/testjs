// 1. មុខងារស្វាគមន៍ (Function)
function greetUser(name) {
  return `សួស្តី ${name}! រីករាយស្វាគមន៍មកកាន់ JavaScript។`;
}

// 2. ការប្រើ Array និង Loop
const students = ["សុខា", "វណ្ណា", "ចាន់ធី"];

console.log(greetUser("Jacob"));
console.log("--- បញ្ជីឈ្មោះ ---");

for (let i = 0; i < students.length; i++) {
  console.log(`${i + 1}. ${students[i]}`);
}

// 3. ការគណនាលេខសាមញ្ញ (Arrow Function)
const sum = (a, b) => a + b;
console.log("ផលបូក 5 + 10 =", sum(5, 10));