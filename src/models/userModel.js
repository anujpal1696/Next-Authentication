import mongoose from "mongoose";
// we generally  do not provide pre hook in next js (standard practice)

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please provide username"],
        unique: [true, "username should be unique"]
    },
    email: {
        type: String,
        required: [true, "Please provide Email"],
        unique: [true, "Email should be unique"]
    },
    password: {
        type: String,
        required: [true, "Please provide password"],
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    forgotPasswordToken: String,
    forgotPasswordTokenExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry: Date
})
const User = mongoose.models.users || mongoose.model("users",userSchema)
export default User