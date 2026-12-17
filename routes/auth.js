const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
//import prisma to our app
const prisma = require("../helper/prisma");
const userSchema = require("../joischema/userSchema");
const argon = require("argon2");
const config = require("config")
const { OAuth2Client } = require("google-auth-library");

const appSecret = config.get("appSecret")
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);



router.post("/google-login", async (req, res, next) => {
  try {
    const { googleToken } = req.body;
    if (!googleToken) {
      return res.status(400).json({ message: "Missing Google token." });
    }

    let googlePayload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: googleToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      googlePayload = ticket.getPayload();
    } catch (verifyError) {
      return res
        .status(401)
        .json({ message: "Google sign-in could not be verified." });
    }

    // Only trust an email address that Google has verified.
    if (!googlePayload?.email || !googlePayload.email_verified) {
      return res
        .status(401)
        .json({ message: "Your Google email address is not verified." });
    }

    const { email } = googlePayload;

    let user = await prisma.user.findUnique({ where: { email } });
    let isNewUser = false;

    if (!user) {
      // Create a new user if not found
      user = await prisma.user.create({
        data: {
          email,
          profile: { create: {} },
        },
      });
      isNewUser = true;
    }

    const payload = {
      sub: user.id,
      email: user.email,
      isAdmin: user.isAdmin,
    };
    const jwtOption = { expiresIn: 3600 };
    const token = await jwt.sign(payload, config.get("appSecret"), jwtOption);

    return res.status(200).json({
      message: isNewUser ? "Account created" : "Login successful",
      token,
      email: user.email,
      isNewUser,
    });
  } catch (error) {
    next(error);
  }
});



router.post("/login", async (req, res, next) => {
  try {
    //user validation of inputs using joi
    const valResult = userSchema.userVal.validate(req.body, {
      abortEarly: false,
    });

    if (valResult.error) {
      return res.status(400).send(valResult.error.details);
    }

    const { email, password } = req.body;

    //check if the user already on the database
    const existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    //same answer whether the email is unknown or the password is wrong
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    //accounts created with Google have no password
    if (!existingUser.password) {
      return res.status(401).json({
        message:
          "This account uses Google sign-in. Please continue with Google.",
      });
    }

    //verify password
    const verifyPassword = await argon.verify(existingUser.password, password);

    if (!verifyPassword) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    //create payload and define jwtOption
    const payload = {
      sub: existingUser.id,
      email: existingUser.email,
      isAdmin: existingUser.isAdmin,
    };

    const jwtOption = { expiresIn: 3600 };

    //sign the token
    const token = await jwt.sign(payload, config.get("appSecret"), jwtOption);

    //return the token to client
    return res.status(200).json({
      message: "Login successful",
      token,
      email: existingUser.email,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
