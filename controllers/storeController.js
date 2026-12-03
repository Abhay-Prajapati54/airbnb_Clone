const Home = require('../models/home');
const User = require('../models/user');

exports.getindex = (req, res, next) => {
  console.log('session', req.session)
  Home.find()
    .then(homeList => {
      res.render('store/index', {
        homeList: homeList,
        pageTitle: 'index',
        currentPage: 'index',
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
      });
    })
};

exports.getHome = (req, res, next) => {
  Home.find()
    .then(homeList => {
      res.render('store/Welcome', {
        homeList: homeList,
        pageTitle: 'Welcome',
        currentPage: 'Home',
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
      })
    });
};

exports.getBooking = (req, res, next) => {
  res.render('store/booking', {
    pageTitle: 'MyBooking',
    currentPage: 'booking',
    isLoggedIn: req.isLoggedIn,
    user: req.session.user
  });
};

exports.getFavourite = async (req, res, next) => {
  const userID = req.session.user._id;
  const user = await User.findOne({ _id: userID }).populate('favouriteHomes');
  res.render('store/favouriteList', {
    favouriteHomesList: user.favouriteHomes,
    pageTitle: 'myFavourite',
    currentPage: 'favourite',
    isLoggedIn: req.isLoggedIn,
    user: req.session.user
  });
}

exports.postAddfavouritie = async (req, res, next) => {
  const homeID = req.body.homeID;
  const userID = req.session.user._id;
  const user = await User.findOne({ _id: userID });
  if (!user.favouriteHomes.includes(homeID)) {
    user.favouriteHomes.push(homeID);
    await user.save();
  }
  res.redirect('/favouriteList');
};

exports.postRemoveFavourite = async (req, res, next) => {
  const homeID = req.params.homeID;
  const userID = req.session.user._id;
  const user = await User.findOne({ _id: userID });

  if (user.favouriteHomes.includes(homeID)) {
    user.favouriteHomes.pull(homeID)
    await user.save();
  }
  res.redirect('/favouriteList') 
};

exports.getHomeDetails = (req, res, next) => {
  const homeID = req.params.homeID;
  Home.findById(homeID).then(home => {
    if (!home) {
      res.redirect('/index')
    } else {
      console.log(home);
      res.render('store/homeDetail', {
        pageTitle: 'home-Details',
        currentPage: 'Home',
        home: home,
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
      })
    }
  })
};