const express = require("express");
const router = express.Router();

const prisma = require("../helper/prisma");

const authProtect = require("../middleware/auth");



// updating user profile with authentication(auth)
router.put("/update",authProtect, async (req, res, next) => {
    try {
        const {fullName, bio, phoneNumber,profileImage} = req.body
        const {sub, isAdmin} = req.user

        if(fullName === "") {
            return res.status(400).json({message: "fullName is required"})
        }
        //update full name on database
        const profile = await prisma.profile.update({
            where: { userId: Number(sub) },
            data: { fullName, bio, phoneNumber, profileImage }
        })
        return res.status(201).json({message: "profile updated successfully", profile: profile})
    } catch (error) {
        next(error)
    }
})

router.get("/single", authProtect, async (req, res, next) => {
  try {
    //get oneUser
    const { sub, isAdmin} = req.user;

    //get info from user database
    const profile = await prisma.profile.findUnique({
      where: {
        userId: Number(sub),
      },
    });

    if (profile) {
      return res.status(200).json({ message: "profile fetched successfully", profile: profile });
    } else {
      return res.status(404).json({ message: "profile not found" });
    }
  } catch (error) {
    next(error);
  }
});

module.exports = router;