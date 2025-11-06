let users = [
  { id: 1, name: "Kirtan" },
  { id: 2, name: "darsh" },
  { id: 3, name: "Meera" },
  { id: 2, name: "Raj Duplicate" },
  { id: 1, name: "Kirtan Again" }
];

let uniqueIds = [...new Set(users.map(user => user.id))];

console.log(uniqueIds);
