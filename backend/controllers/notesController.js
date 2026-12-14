const Note = require("../models/Note")

const createNote = async (req, res)=>{
    try{
        const {title, description} = req.body;

        if(!title?.trim() || !description?.trim()){
            return res.status(400).json({
                message: "Title and Description are required"
            });
        }

        const note = await Note.create({
            title : title.trim(),
            description: description.trim(),
            user: req.user.userId
        });

        return res.status(201).json({
            message: "Note created successfully",
            note
        });

    }
    catch(error){
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

const getAllNote = async(req, res) =>{
    try{
        const notes = await Note.find({
            user: req.user.userId
        }).sort({createdAt: -1});

        return res.status(200).json({
            message: "Notes Fetched successfully",
            count: notes.length,
            notes
        });
    }
    catch(error){
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
}

module.exports = {createNote, getAllNote}