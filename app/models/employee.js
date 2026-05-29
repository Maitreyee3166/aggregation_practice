const mongoose = require('mongoose');

const Schema = mongoose.Schema;


const EmployeeSchema = new Schema({

    name : {
        type: String,
    },
    department: {
        type: String,
        enum : ["IT", "HR", "Finance", "Marketing", "Sales", "Operations"],
        default : "IT"
    },
    salary: {
        type: Number,
    },
    age: {
        type: Number,
    },
    city: {
        type: String,
    },
    joiningDate: {
        type: Date,
    },
    status: {
        type: String,
        enum : ["Active", "Inactive"],
        default : "Active"
    }
    
});


const EmployeeModel = mongoose.model('Employee', EmployeeSchema);

module.exports = EmployeeModel;