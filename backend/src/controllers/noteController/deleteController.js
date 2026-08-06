import Note from "../../models/Notes.js";


export const deleteNoteController = async(req,res)=>{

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



        await note.destroy();



        return res.status(200).json({

            success:true,
            message:"Note deleted successfully"

        });



    }catch(error){


        console.error(error);



        return res.status(500).json({

            success:false,
            message:"Failed to delete note"

        });


    }

};