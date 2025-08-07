const User = require('../models/userModel');

exports.getAllUsers = async(req,res) => {
    const users = await User.find();
    res.status(200).json(users);
};


exports.createUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json(newUser);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({
                message: "Name or Email already exists."
            });
        }
        res.status(500).json({
            message: "Server error",
            error: err.message
        });
    }
};