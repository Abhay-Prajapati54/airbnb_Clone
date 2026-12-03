const express = require('express');

const path = require('path')
const rootDir = require('./utils/pathUtils')


const storeRouter = require('./routes/storeRouter')
const { hostRouter } = require('./routes/hostRouter')
const { getPageNotFound } = require('./controllers/errors');
const { default: mongoose } = require('mongoose');
const { authRouter } = require('./routes/authRouter');
const session = require('express-session')
const mongoStore = require('connect-mongodb-session')(session)
const multer = require('multer')
const dns = require("dns");
const mongoURL = "mongodb+srv://abhayprajapati9654_db_user:jpmkZW3ubeA9usmP@cluster0.o7uymdh.mongodb.net/airbnb?appName=Cluster0";

dns.setServers([
  "1.1.1.1",
  "8.8.8.8"
]);

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

const randomString = (length) => {
  const character = 'abcdefghijklmnopqrstuvwxyz'
  let result = '';
  for (let i = 0; i < length; i++) {
    result += character.charAt(Math.floor(Math.random() * character.length))
  }
  return result
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },

  filename: (req, file, cb) => {
    cb(null, randomString(10) + '-' + file.originalname)
  }
})

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/jpg' || 'image/jpeg' || 'image/png') {
    cb(null, true)
  } else {
    cb(null, false)
  }
}

const multerOptions = {
  storage, fileFilter
}

app.use(express.urlencoded());
app.use(multer(multerOptions).single('photo'))
app.use(express.static(path.join(rootDir, 'public'))) // serving static css file for styling
app.use("/uploads/", express.static(path.join(rootDir, 'uploads')))
app.use("/host/uploads/", express.static(path.join(rootDir, 'uploads')))
app.use("/homes/uploads/", express.static(path.join(rootDir, 'uploads')))

const store = new mongoStore({
  uri: mongoURL,
  collection: 'sessions'
})

app.use(session({
  secret: 'This is my dummy session',
  resave: false,
  saveUninitialized: true,
  store: store
}))

app.use((req, res, next) => {
  req.isLoggedIn = req.session.isLoggedIn
  next();
})
app.use(authRouter)
app.use(storeRouter);
app.use("/host", (req, res, next) => {
  if (req.isLoggedIn) {
    next();
  } else {
    res.redirect('/login')
  }
})
app.use("/host", hostRouter)
app.use(getPageNotFound)

const port = 3001;
mongoose.connect(mongoURL).then(() => {
  console.log('connection successfully')
  app.listen(port, () => {
    console.log(`server running on port: http://localhost:${port}`)
  })
}).catch(err => {
  console.log('error while connection', err)
})
