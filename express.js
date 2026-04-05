
const express = require('express');
const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Alice" }
];

app.get('/users', (req, res) => {
    res.status(200).json({
        message: "All users fetched successfully",
        data: users
    });
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
});

app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created successfully",
        data: newUser
    });
});

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name;

    res.status(200).json({
        message: "User updated successfully",
        data: user
    });
});

app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users.splice(index, 1);

    res.status(200).json({
        message: "User deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

