exports.getLogin = (req, res, next) => {
  res.render("auth/login", {
    pageTitle: "Login",
    currentPage: "login",
    isLoggedIn: false
  });
};

exports.getSignup = (req, res, next) => {
  res.render("auth/signup", {
    pageTitle: "Sign Up",
    currentPage: "signup",
    isLoggedIn: false
  });
};

exports.postSignup = (req, res, next) => {
  // req.session.isLoggedIn = true;
  // res.cookie("isLoggedIn", true)
  // req.isLoggedIn = true
  res.redirect("/")
}



exports.postLogin = (req, res, next) => {
  req.session.isLoggedIn = true;
  // res.cookie("isLoggedIn", true)
  // req.isLoggedIn = true
  res.redirect("/")
}

exports.postLogout = (req, res, next) => {
  req.session.destroy(() => {
    res.redirect("/login")
  })
}
