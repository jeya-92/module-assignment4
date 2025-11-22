import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';


import connectDB from './config/mongodb.js'
import authRouter from './routes/authRoutes.js'
import customerRouter from './routes/customerRoutes.js'


const app = express();
const port = process.env.PORT || 4100;
connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: "http://localhost:4100",credentials:true}))


// api endpoints
app.get('/', (req, res) => res.send("Api is Working fine"));
app.use('/api/auth', authRouter);
app.use('/api/customer', customerRouter);


app.listen(port, () => console.log(`Server is running on PORT ${port}`));

