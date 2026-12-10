const express = require('express');
const { getLogin, postLogin  , postLogout, getSignUp, postSignUp} = require('../controllers/authController');
const authRouter = express.Router();

authRouter.get("/login", getLogin)
authRouter.post('/login', postLogin)
authRouter.get("/signUp", getSignUp)
authRouter.post('/signUp', postSignUp) 
authRouter.post('/logout' , postLogout)

exports.authRouter = authRouter;
