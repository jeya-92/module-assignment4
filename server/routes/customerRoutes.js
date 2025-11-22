import express from 'express'
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/customerController.js';

const customerRouter = express.Router();


customerRouter.post('/newTask', createTask);


customerRouter.get('/getAllTasks', getTasks);


customerRouter.patch('/updateTask/:id', updateTask);

customerRouter.delete('/deleteTask/:id', deleteTask);

export default customerRouter;
