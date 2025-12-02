const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/itm');

const db=mongoose.connection;

db.on('connected',()=>{
    console.log('DataBase connected successfully...');
});

db.on('error',()=>
{
    console.log('Database connection failed...');
});

module.exports=db;