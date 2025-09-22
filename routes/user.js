const { Router } = require('express');
const User = require('../models/user');

const router = Router();

router.get('/login', (req,res) => {
    return res.render('login');
})

router.get('/signup', (req,res) => {
    return res.render('signup');
})

router.get('/logout', (req,res) => {
    res.clearCookie('token').redirect('/');
})

router.post('/login',async (req,res) => {
    const { email, password } = req.body;
    try {
        const token = await User.matchPassword(email,password);
        return res.cookie('token',token).redirect('/');
    } 
    catch (error) {
        return res.render('login',{
            error : "Incorrect email or password"
        })
    }
})

router.post('/signup', (req,res) => {
    const { fullName, email, password } = req.body;
    User.create({
        fullName,
        email,
        password,
    });

    return res.redirect('/');
})



module.exports = router;