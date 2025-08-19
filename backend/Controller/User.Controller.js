import User from "../Models/User.Model.js"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
import "dotenv/config"


const UserController = {
// ------------- AllUsers------------

    async getAllUsers(req, res) {
        try {
            const users = await User.find({});
            res.json(users);

        } catch (error) {
            res.status(500)
            .json({message: error.message});
        }
    }, 
    // ------------- By Id: ------------
    async getUserById(req, res) {
        try {
            //const oneUser = await User.findById({id:req.params.id});
            const oneUser = await User.findById(req.params.id);

            if(oneUser) res.json(oneUser);
            else res.status(404).json({ message: "User not found"})

        } catch (error) {
            res.status(500)
            .json({message: error.message});
        }
    },

    // ------------- Login ------------

    async loginUser(req,res){
        let {email, password} = req.body;
        let user = await User.findOne({email})

        if(!user){
           return res.json({message: "User not found!"});
        }

        let validPassword = await bcrypt.compare(password, user.password);

        if(!validPassword){
           return res.json({message: "Invalid Password!"});
        }

        let token = jwt.sign({id: user.id}, process.env.SECRET_KEY,{expiresIn: '30d'});
        res.json({token,user})
    },

    // ------------- SignUp ------------

    async createUser(req, res) {
        let {name,email,password,profilePicture,age,role} = req.body;

        const newUser = new User({
            name,
            email,
            password: await bcrypt.hash(password, 10),
            profilePicture,
            age,
            role,
        });
        try {
             let savedUser = await newUser.save();
            // let savedUser = await savedUser.save();
            let Res = {
                token: jwt.sign(
                    {id: savedUser.id},
                    process.env.SECRET_KEY,
                    {expiresIn: '30d'}
                ),
                user: savedUser
            }
            res.json(Res);

        } catch (error) {
            res.status(500)
            .json({message: error.message});
        }
    },

    // ------------- Update--------------

    async updateUser(req, res) {
        try 
        {
            let updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {new:true});
            res.json(updatedUser)

        } catch (error) {
            res.status(500)
            .json({message: error.message});
        }
    },

    // ------------- Delete--------------
    async deleteUser(req, res) {
        try {
            let deleted = await User.findByIdAndDelete(req.params.id);
            res.json(deleted)

        } catch (error) {
            res.status(500)
            .json({message: error.message});
        }
    },
}

export  default UserController;