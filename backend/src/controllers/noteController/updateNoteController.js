import Note from "../../models/Notes.js";


export const updateNoteController = async(req,res)=>{

    try{


        const {id}=req.params;

        const {title,content}=req.body;



        // Validation

        if(!title || !content){

            return res.status(400).json({

                success:false,
                message:"Title and content are required"

            });

        }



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



        await note.update({

            title,
            content

        });



        return res.status(200).json({

            success:true,
            message:"Note updated successfully",
            note

        });



    }catch(error){


        console.error(error);


        return res.status(500).json({

            success:false,
            message:"Failed to update note"

        });


    }

};