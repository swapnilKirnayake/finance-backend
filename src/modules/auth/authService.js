let users = [];
const { generateToken } = require("../../utils/jwt");

 const registerUser = async(data) => {
    const { name, email, password } = data;

    //validation
    if(!email || !password) {
        throw new Error("Email and Password are required");

    }

    //duplicate check
    const exists = users.find((u) => u.email === email);
    if(exists){
        throw new Error("User already exists");
    }

 const user = {
    id: users.length + 1,
    name,
    email,
    password,
    role: data.role || "ADMIN",
 };

 users.push(user);

 return user;
};

const loginUser = async(data) => {
    const{ email, password } = data;

    //find user
    const user = users.find((u) => u.email === email);
    if(!user) {
        throw new Error("User not found");
    }

    //check password
    if(user.password !== password) {
        throw new Error(" Invalid Credentials");
    }

    //Token generate
    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });

    return { token };
}

module.exports = { registerUser, loginUser };