const express = require('express');
const path = require('path')
const storeRouter = express.Router();


//local module
const rootDir = require('../utils/pathUtils')
const { getHome, getBooking, getFavourite, getindex, getHomeDetails, postAddfavouritie, postRemoveFavourite } = require('../controllers/storeController')

storeRouter.get("/", getindex)
storeRouter.get("/index", getHome)
storeRouter.get("/booking", getBooking)
storeRouter.get("/favouriteList", getFavourite)
storeRouter.get("/homes/:homeID", getHomeDetails)
storeRouter.post("/favourites", postAddfavouritie)
storeRouter.post("/favourites/delete/:homeID", postRemoveFavourite)

module.exports = storeRouter;