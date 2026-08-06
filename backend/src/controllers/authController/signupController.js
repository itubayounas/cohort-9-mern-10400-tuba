import bcrypt from "bcrypt";
import User from "../../models/User.js";



export const signupController = async(req,res)=>{

    try{

        const {fullName,email,password}=req.body;


        if(!fullName || !email || !password){

            return res.status(400).json({
                message:"All fields are required"
            });

        }


        const existingUser = await User.findOne({
            where:{email}
        });


        if(existingUser){

            return res.status(400).json({
                message:"User already exists"
            });

        }



        const hashedPassword = await bcrypt.hash(
            password,
            10
        );



        const newUser = await User.create({

            fullName,
            email,
            password:hashedPassword

        });



        return res.status(201).json({

            message:"User created successfully",

            user:{
                id:newUser.id,
                fullName:newUser.fullName,
                email:newUser.email
            }

        });


    }
    catch(error){

        console.error(
            "Signup Error:",
            error.message
        );


        return res.status(500).json({
            message:"Internal server error"
        });

    }

};