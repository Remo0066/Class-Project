const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getuser} = require("../conrtoller/usercontroller")

router.post("/register",registerUser);
router.post("/login",loginUser)
router.get("/getusers",getuser);
module.exports = router;