import Note from "../../models/Notes.js";


export const getAllNotesController   = async (req,res)=>{

    try{


        const notes = await Note.findAll({

            where:{
                userId:req.user.id
            },

            order:[
                ["createdAt","DESC"]
            ]

        });


        return res.status(200).json({

            success:true,
            notes

        });


    }catch(error){


        console.error(error);


        return res.status(500).json({

            success:false,
            message:"Failed to fetch notes"

        });

    }

};