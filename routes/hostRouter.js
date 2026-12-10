const express = require('express');
const path = require('path');
const hostRouter = express.Router();

//local module
const rootDir = require('../utils/pathUtils')
const { getAddHome, getHostHome, getEditHome } = require('../controllers/hostController')
const { postAddHome, postEditHome, postDeleteHome } = require('../controllers/hostController') 

hostRouter.get("/add-home", getAddHome)
hostRouter.get("/hostHomeList", getHostHome)
hostRouter.post("/add-home", postAddHome)
hostRouter.get("/editHome/:homeID", getEditHome)
hostRouter.post("/editHome", postEditHome)
hostRouter.post("/delete-Home/:homeID", postDeleteHome)

exports.hostRouter = hostRouter;
