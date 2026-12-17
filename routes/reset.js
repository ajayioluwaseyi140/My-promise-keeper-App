const express = require("express");
const router = express.Router();

//importing prisma, joischema and argon2
const prisma = require("../helper/prisma");
const userSchema = require("../joischema/userSchema");
const argon = require("argon2");

const { sendEmail } = require("../services/mailServices");

//reset password request
router.post("/request", async (req, res, next) => {
    const sixDigitCode = Math.floor(100000 + Math.random() * 900000); // Generate a random six-digit code
    try {
        const {email} = req.body

        const foundEmail = await prisma.user.findUnique({
            where:{
                email: email
            }
        })

        if (!foundEmail) {
            return res.status(400).json({message: "if email exist, you would be sent the reset code to your email"})
        }


        //add six digit to db
        const addTokenToDB = await prisma.userToken.create({
            data:{
                token: sixDigitCode.toString(),
                userId: foundEmail.id
            }
        })

        await sendEmail({to : email, subject: "Reset Password Code", html: `<p>${sixDigitCode} </p>` })

        res.status(200).json({message: "reset code sent successfully"})

    } catch (error) {
        next(error)
    }
})


//reset the password
 router.put("/password-reset", async (req, res, next) => {
    try {
         const {sixDigitCode, newPassword, email} = req.body

        //check if the six digit code exist in the database
        const findUser = await prisma.user.findUnique({
            where:{
                email: email
            }
        })

        if (!findUser) {
            return res.status(400).json({message: "user not found"})
        }

        const findToken = await prisma.userToken.findFirst({
            where:{
                token: sixDigitCode.toString(),
                userId: findUser.id
            }
        })

        if (!findToken) {
            return res.status(400).json({message: "invalid reset code"})
        }

        //hash the new password
        const hashedPassword = await argon.hash(newPassword)

        //update the user's password
        await prisma.user.update({
            where:{
                id: findUser.id
            },
            data:{
                password: hashedPassword
            }
        })

        res.status(200).json({message: "password reset successfully"})
    } catch (error) {
        next(error)
    }
 })


module.exports = router