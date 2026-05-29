require('dotenv').config()
const express = require('express');
const DBCon = require('./app/config/db');


const app = express();

DBCon();

app.use(express.json());


const Router = require('./app/routes/employee.route');
app.use(Router);


const PORT = 3006;

app.listen(PORT, () => {
    console.log(`Server is listing on PORT ${PORT}`);
    
})