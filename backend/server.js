require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectDb = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const notesRoutes = require('./routes/noteRoutes');
const visitRoutes = require('./routes/visitRoutes');
const userRoutes =  require('./routes/userRoutes');

const app = express()

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:4173", "http://192.168.6.83:4173"],
    methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json())
const PORT = process.env.PORT || 3000


app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/visit', visitRoutes);
app.use('/api/users', userRoutes);



const startServer = async()=>{
    await connectDb();

    app.listen(PORT, ()=>{
        console.log(`server is running on : ${PORT  }`);
    });
};

startServer();