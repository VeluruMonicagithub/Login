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