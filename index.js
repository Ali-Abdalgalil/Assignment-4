const express = require('express')
const fs = require('fs');
const app = express()
app.use(express.json())
function readUsers() {
    const data = fs.readFileSync('data.json')
    return JSON.parse(data)
}
function writeUsers(users) {
    fs.writeFileSync('data.json', JSON.stringify(users));
}
let users = readUsers()

//1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1 Grades)
//o URL: POST / user

app.post('/add-user', (req, res) => {
    const { name, email } = req.body
    // let users = readUsers()
    const exsistEmail = users.find(user => user.email == email)
    if (exsistEmail) {
        res.json({ message: "Email is exsist" })
        return
    } else {
        const id = users.length + 1
        users.push({ id, name, email })
        writeUsers(users);
        res.json({ message: "user is added", users })
    }
})

//2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. //(1 Grade)
//Note: Remember to update the corresponding values in the JSON file

app.patch('/update-user/:id', (req, res) => {
    let { id } = req.params
    let userIndex = users.findIndex(user => user.id == id)
    if (userIndex == -1) {
        res.json({ message: "user not found" })
        return
    } else {
        let { name, email } = req.body
        name ? users[userIndex].name = name : null
        email ? users[userIndex].email = email : null
        writeUsers(users)
        res.json({ message: "user updated", users })
    }
})

//3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
//Note: Remember to delete the user from the file

app.delete('/delete-user/:id', (req, res) => {
    let { id } = req.params
    userIndex = users.findIndex(user => user.id == id)
    if (userIndex == -1) {
        res.json({ message: " user not found" })
    } else {
        users.splice(userIndex, 1)
        writeUsers(users)
        res.json({ message: " user deleted", users })
    }
})

// 4. Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// o URL: GET / user / getByName

app.get('/get-user-by-name/:userName', (req, res) => {
    let { userName } = req.params
    let users = readUsers()
    const userExsist = users.find(user => user.name == userName)
    if (userExsist) {
        res.json({ message: "User found", userData: userExsist })
    } else {
        res.json({ message: "User not found" })
    }
})

//5. Create an API that gets all users from the JSON file. (1 Grade)
//o URL: GET / user

app.get('/get-all-users', (req, res) => {
    res.json({ message: "hello from all users", users })
})


//6. Create an API that filters users by minimum age. (1 Grade)
//o URL: GET / user / filter

app.get('/user/filter', (req, res) => {
    let { minAge } = req.query
    minAge = parseInt(minAge)
    if (isNaN(minAge)) {
        return res.json({ message: "valid minAge" })
    } else {
        let users = readUsers();
        const filteredUsers = users.filter(user => user.age >= minAge)
        res.json({ message: "Filtered users", users: filteredUsers })
    }
});

//7. Create an API that gets User by ID. (1 Grade)

app.get('/get-user-by-id/:userId', (req, res) => {
    let { userId } = req.params
    const userExsist = users.find(user => user.id == userId)
    if (userExsist) {
        res.json({ message: "User found", userData: userExsist })
    } else {
        res.json({ message: "User not found" })
    }
})



app.listen(6000, () => {
    console.log("app is running on port 6000");

})