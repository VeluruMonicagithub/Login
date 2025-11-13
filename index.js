function signup(userName){
    let existingUsernames = ["admin", "john_doe", "testuser123"];
    if (existingUsernames.includes(userName)){
        return "User Already Regsistered, Please Login";
    }
    else{
        existingUsernames.push(userName);
        return "Signup Sucessfull, Please Login";
    }
}
console.log(signup("admin"));
console.log(signup("newUser"));

function login(userName, password) {
    let existingUsernames = ["admin", "john_doe", "testuser123"];   
    if (existingUsernames.includes(userName)) {
        if (password === "Emp@123") {
            return "Login Successful.";
        } else {
            return "Wrong Password.";
        }
    } else {
        return "User Not Found, Please Signup";
    }
}
console.log(login("admin", "Emp@123"));
console.log(login("john_doe", "wrongpass"));
console.log(login("fake_user", "Emp@123"));