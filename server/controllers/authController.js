const jwt = require("jsonwebtoken");

const login = (req, res) => {
  const { email, password } = req.body;

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.json({
      message: "Connexion réussie",
      token,
    });
  }

  res.status(401).json({
    message: "Email ou mot de passe incorrect",
  });
};

module.exports = { login };