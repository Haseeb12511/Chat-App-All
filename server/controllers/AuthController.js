import User from "../models/UserModel.js";
import { compare } from "bcrypt";
import jwt from "jsonwebtoken";

const maxAge = 3 * 24 * 60 * 60 * 1000;
const createToken = (email, userId) => {
  return jwt.sign({ email, userId }, process.env.JWT_KEY, {
    expiresIn: maxAge,
  });
};

export const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send("Email and password are required");
    }
    const user = await User.create({ email, password });
    res.cookie("jwt", createToken(email, user.id), {
      maxAge,
      secure: true,
      sameSite: "None",
    });
    return res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        profileSetup: user.profileSetup,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send("Internal Server Error");
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send("Email and password are required");
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).send("user with the given email not found");
    }
    const isMatch = await compare(password, user.password);
    if (!isMatch) {
      return res.status(400).send("Invalid password");
    }
    res.cookie("jwt", createToken(email, user.id), {
      maxAge,
      secure: true,
      sameSite: "None",
    });
    return res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        profileSetup: user.profileSetup,
        firstname: user.firstname,
        lastname: user.lastname,
        image: user.image,
        color: user.color,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send("Internal Server Error");
  }
};

export const getUserInfo = async (req, res) => {
  try {
    // return res.status(200).json({
    //   user: {
    //     id: user.id,
    //     email: user.email,
    //     profileSetup: user.profileSetup,
    //     firstname: user.firstname,
    //     lastname: user.lastname,
    //     image: user.image,
    //     color: user.color,
    //   },
    // });
  } catch (error) {
    console.log(error);
    return res.status(500).send("Internal Server Error");
  }
};
