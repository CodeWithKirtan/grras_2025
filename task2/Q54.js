let correctUsername = "admin";
let correctPassword = "12345";

function login(username, password) {
    if (username === correctUsername && password === correctPassword) {
        console.log("Login successful! Welcome, " + username);
    } else {
        console.log(" Invalid username or password!");
    }
}


