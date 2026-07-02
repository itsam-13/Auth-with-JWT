const express = require('express')
const userModel = require('../model/user.model')
const jwt = require('jsonwebtoken')

const router = express.Router()

router.post('/register', async (req, res) => {
    const { username, password } = req.body

    const user = await userModel.create({
        username, password
    })

    const token = jwt.sign({
        id: user._id,

    }, process.env.JWT_SECRET)

    res.status(201).json({
        message: "user registered!",
        user,
        token
    })
})


router.post('/login', async (req, res) => {
    const { username, password } = req.body

    const user = await userModel.findOne({
        username: username
    })

    if (!user) {
        return res.status(401).json({
            message: "User not Found... [invalid username]"
        })
    }

    const isPassword = password == user.password

    if (!isPassword) {
        return res.status(401).json({
            message: " [ invalid password ] "
        })
    }

    res.status(201).json({
        message: "user LoggedIN successfully!",

    })
})













module.exports = router