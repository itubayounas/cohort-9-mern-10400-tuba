import Note from "../../models/Notes.js";


export const getSingleNoteController = async(req,res)=>{

    try{


        const {id}=req.params;


        const note = await Note.findOne({

            where:{

                id,

                userId:req.user.id

            }

        });



        if(!note){

            return res.status(404).json({

                success:false,
                message:"Note not found"

            });

        }



        return res.status(200).json({

            success:true,
            note

        });



    }catch(error){


        console.error(error);



        return res.status(500).json({

            success:false,
            message:"Failed to fetch note"

        });


    }

};