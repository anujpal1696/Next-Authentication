import nodemailer from 'nodemailer'
import User from '@/models/userModel';
import bcryptjs from 'bcryptjs';
import { useId } from 'react';

export const sendEmail = async({email, emailType, userId}: any) => {
    try {
        const hashToken = await bcryptjs.hash(useId.toString(), 10)
        if(emailType === "VERIFY"){
            await User.findByIdAndUpdate(
                userId,
                {$set:{
                    verifyToken: hashToken,
                    verifyTokenExpiry: Date.now() + 3600000
                }}
            ) 
        }
        else if(emailType === "RESET"){
            await User.findByIdAndUpdate(
                userId,
                {$set:{
                    forgotPasswordToken: hashToken,
                    forgotPasswordTokenExpiry: Date.now() + 3600000
                }}
            ) 
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
        const transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "639d9a1e1204c6", // this should not be here 
            pass: "5142adf84c6d74" // this should not be here
        }
        });

        const mailOptions = {
            from: 'anuj@anuj.ai',
            to: email,
            subject: emailType === "VERIFY" ? "verify your emial": "reset  your  password ",
            text: "Hello world?", 
            html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser. <br> ${process.env.DOMAIN}/verifyemail?token=${hashToken}
            </p>` 
        }

        const mailResponse = await transport.sendMail(mailOptions)
    } catch (error:any) {
        throw new Error(error.mesage)
        
    }
}