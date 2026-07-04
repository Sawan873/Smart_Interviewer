import User from "../models/user.model.js";
import generateToken from "../config/token.js";

export const GoogleAuth = async (req, res) => {
    try {
        const { name, email, avatar } = req.body;

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({
                name,
                email,
                avatar
            });
        }

        const token = generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            token,
            user
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

export const Logout = (req, res) => {
    res.cookie("token", "", {
        expires: new Date(0)
    });

    return res.json({
        success: true,
        message: "Logout Successful"
    });
};