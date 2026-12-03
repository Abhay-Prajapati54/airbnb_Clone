const getPageNotFound = (req, res, next) => {
  res.status(404).render('404', {
    pageTitle: 'Page Not Found',
    currentPage: "",
    isLoggedIn: req.isLoggedIn,
    user: req.session.user
  })
}

module.exports.getPageNotFound = getPageNotFound;
