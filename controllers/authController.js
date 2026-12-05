const User = require('../models/user');
const bcrypt = require('bcryptjs');
const { check, validationResult } = require('express-validator');
exports.getLogin = (req, res, next) => {
  res.render('auth/login',
    {
      pageTitle: 'login',
      currentPage: 'login',
      errors: [],
      oldInput: { email: '' }, 
      isLoggedIn: false,
      user: {},
    })
}

exports.postLogin = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email })
  if (!user) {
    return res.status(422).render('auth/login', {
      pageTitle: 'login',
      currentPage: 'login',
      isLoggedIn: false,
      errors: ['User does not exists'],
      oldInput: { email },
      user: {},
    });

  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(422).render('auth/login', {
      pageTitle: 'login',
      currentPage: 'login',
      isLoggedIn: false,
      errors: ['Invalid password'],
      oldInput: { email },
      user: {},
    });
  }
  req.session.isLoggedIn = true
  req.session.user = {
    _id: user._id.toString(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    userType: user.userType
  }

  res.redirect('/')
}

exports.getSignUp = (req, res, next) => {
  res.render('auth/signUp',
    {
      pageTitle: 'signUp',
      currentPage: 'signUp',
      isLoggedIn: false,
      errors: [],
      oldInput: { firstName: '', lastName: '', email: '', userType: '' },
      user: {},
    })
}

exports.postSignUp = [

  check('firstName')
    .trim()
    .isLength({ min: 2 })
    .withMessage('First name must be at least 2 characters long')
    .matches(/^[A-Za-z\s]+$/)
    .withMessage('First name must contain only letters'),

  check('lastName')
    .matches(/^[A-Za-z\s]*$/)
    .withMessage('Last name must contain only letters'),

  check('email')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),

  check('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter')
    .matches(/[a-z]/)
    .withMessage('Password must contain at least one lowercase letter')
    .matches(/[0-9]/)
    .withMessage('Password must contain at least one number')
    .matches(/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=]/)
    .withMessage('Password must contain at least one special character')
    .trim(),

  check('confirmPassword')
    .trim()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),

  check('userType')
    .notEmpty()
    .withMessage('Please select a user type')
    .isIn(['guest', 'host'])
    .withMessage('Invalid user type'),

  check('terms')
    .notEmpty()
    .withMessage('You must accept the terms and conditions')
    .custom((value) => {
      if (value !== 'on') {
        throw new Error('You must accept the terms and conditions');
      }
      return true;
    }),

  (req, res, next) => {
    console.log('req.body', req.body);
    const { firstName, lastName, email, password, userType } = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).render('auth/signUp', {
        pageTitle: 'Sign Up',
        currentPage: 'signUp',
        isLoggedIn: false,
        errors: errors.array().map(err => err.msg),
        oldInput: { firstName, lastName, email, password, userType },
        user: {},
      });
    }
    bcrypt.hash(password, 12)
      .then((hashedPassword) => {
        const user = new User({
          firstName: firstName,
          lastName: lastName,
          email: email,
          password: hashedPassword,
          userType: userType
        });
        return user.save()
          .then(() => {
            res.redirect('/login')
            console.log('User created successfully');
          })
          .catch((err) => {
            return res.status(422).render('auth/signUp', {
              pageTitle: 'Sign Up',
              currentPage: 'signUp',
              isLoggedIn: false,
              errors: [err.message],
              oldInput: { firstName, lastName, email, password, userType },
              user: {},
            });
          });

      })
  }
]


exports.postLogout = (req, res, next) => {
  req.session.destroy(() => {
    res.redirect('/login')
  })
} 
