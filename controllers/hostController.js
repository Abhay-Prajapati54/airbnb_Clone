const Home = require('../models/home')
const fs = require('fs')
exports.getAddHome = (req, res, next) => {
  res.render('host/editHome',
    {
      pageTitle: 'addHome',
      currentPage: 'addHome',
      editing: false,
      isLoggedIn: req.isLoggedIn,
      user: req.session.user
    })
}

exports.postAddHome = (req, res, next) => {
  console.log(req.file)
  const { houseName, price, location, rating } = req.body;

  if (!req.file) {
    return res.status(422).send('no image provided')
  }
  const photo = req.file.path

  const home = new Home({
    houseName,
    price,
    location,
    rating,
    photo
  });
  home.save()
    .then(() => {
      console.log("home saved successfully")
    });
  res.redirect("/host/hostHomeList")
}


exports.getHostHome = (req, res, next) => {
  Home.find().then(homeList => {
    res.render('host/hostHomeList',
      {
        homeList: homeList,
        pageTitle: 'homeList',
        currentPage: 'hostHomeList',
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
      })
  });
};

exports.getEditHome = (req, res, next) => {
  const homeID = req.params.homeID;
  const editing = req.query.editing === 'true';

  Home.findById(homeID).then(home => {
    if (!home) {
      console.log("home not found for editing");
      return res.redirect('/host/hostHomeList')
    } else {
      console.log(homeID, editing, home);
      res.render("host/editHome", {
        home: home,
        editing: editing,
        pageTitle: "Edit Your Home",
        currentPage: "hostHomeList",
        isLoggedIn: req.isLoggedIn,
        user: req.session.user
      })
    }
  })
}

exports.postEditHome = (req, res, next) => {
  const homeID = req.body.id;
  const { houseName, price, location, rating } = req.body;

  Home.findById(homeID).then((home) => {
    home.houseName = houseName,
      home.price = price,
      home.location = location,
      home.rating = rating;

    if (req.file) {
      fs.unlink(home.photo, (err) => {
        if (err) {
          console.log('error while deleting file', err)
        }
      });
      home.photo = req.file.path
    }

    home.save().then((result) => {
      console.log('home updated', result)
    })
    res.redirect("/host/hostHomeList")
  })
};

exports.postDeleteHome = (req, res, next) => {
  const homeID = req.params.homeID;
  Home.findByIdAndDelete(homeID).then(() => {
    res.redirect("/host/hostHomeList")
  })
    .catch(err => {
      console.log('error while deleting home', err);
    })
} 