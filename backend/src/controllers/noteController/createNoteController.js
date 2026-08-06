import Note from "../../models/Notes.js";

export const createNoteController = async (req, res) => {
  try {

    const { title, content } = req.body;


    // Validation
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required"
      });
    }


    const note = await Note.create({

      title,
      content,

      // Relation with logged-in user
      userId: req.user.id

    });


    return res.status(201).json({

      success: true,
      message: "Note created successfully",
      note

    });


  } catch (error) {

    console.error(error);

    return res.status(500).json({

      success:false,
      message:"Failed to create note"

    });

  }
};