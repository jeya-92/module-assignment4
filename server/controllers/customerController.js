import mongoose from "mongoose";
import customerModel from "../models/customerModel.js";

// To create a task post
export const createTask = async  (req, res) => {
    const {name,email,phoneno} = req.body;
    try { 
        const task = await customerModel.create({name,email,phoneno});
        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

// To get all tasks get
export const getTasks = async (req, res) => {
    try {
        const tasks = await customerModel.find({});
        res.status(200).json(tasks);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

//To Get a update task - patch
export const updateTask = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: "Task not found" });

    }
    try{
        const task = await customerModel.findByIdAndUpdate({
            _id:id
        },
        {
            ...req.body
        },
    { new: true });
        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

//DELETE a task - delete
export const deleteTask = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: "Task not found" });
    }
    try {
        const task = await customerModel.findByIdAndDelete(id);
            res.status(200).json(task);
        }
     catch (error) {
        res.status(400).json({error: error.message});
     }
    }

    








