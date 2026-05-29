
const Employee = require('../models/employee');


class EmployeeController {
    async createEmployee(req, res) {
        try {
            let employees = [
                {

                    "name": "John",
                    "department": "IT",
                    "salary": 50000,
                    "age": 28,
                    "city": "Kolkata",
                    "joiningDate": "2024-01-15",
                    "status": "Active"
                },
                {

                    "name": "Alice",
                    "department": "HR",
                    "salary": 45000,
                    "age": 26,
                    "city": "Delhi",
                    "joiningDate": "2023-11-10",
                    "status": "Active"
                },
                {

                    "name": "Michael",
                    "department": "Finance",
                    "salary": 62000,
                    "age": 32,
                    "city": "Mumbai",
                    "joiningDate": "2022-08-05",
                    "status": "Inactive"
                },
                {

                    "name": "Sophia",
                    "department": "Marketing",
                    "salary": 47000,
                    "age": 27,
                    "city": "Bangalore",
                    "joiningDate": "2024-03-12",
                    "status": "Active"
                },
                {

                    "name": "David",
                    "department": "Sales",
                    "salary": 52000,
                    "age": 30,
                    "city": "Chennai",
                    "joiningDate": "2021-06-18",
                    "status": "Active"
                },
                {

                    "name": "Emma",
                    "department": "IT",
                    "salary": 68000,
                    "age": 29,
                    "city": "Hyderabad",
                    "joiningDate": "2020-09-20",
                    "status": "Inactive"
                },
                {

                    "name": "Daniel",
                    "department": "Finance",
                    "salary": 59000,
                    "age": 35,
                    "city": "Pune",
                    "joiningDate": "2023-02-11",
                    "status": "Active"
                },
                {

                    "name": "Olivia",
                    "department": "HR",
                    "salary": 43000,
                    "age": 24,
                    "city": "Ahmedabad",
                    "joiningDate": "2024-05-01",
                    "status": "Active"
                },
                {

                    "name": "James",
                    "department": "Operations",
                    "salary": 55000,
                    "age": 31,
                    "city": "Jaipur",
                    "joiningDate": "2022-12-25",
                    "status": "Inactive"
                },
                {

                    "name": "Mia",
                    "department": "Marketing",
                    "salary": 48000,
                    "age": 25,
                    "city": "Lucknow",
                    "joiningDate": "2023-07-14",
                    "status": "Active"
                },
                {

                    "name": "Ethan",
                    "department": "IT",
                    "salary": 72000,
                    "age": 33,
                    "city": "Kolkata",
                    "joiningDate": "2021-01-30",
                    "status": "Active"
                },
                {

                    "name": "Charlotte",
                    "department": "Finance",
                    "salary": 61000,
                    "age": 29,
                    "city": "Delhi",
                    "joiningDate": "2020-11-17",
                    "status": "Inactive"
                },
                {

                    "name": "Benjamin",
                    "department": "Sales",
                    "salary": 53000,
                    "age": 34,
                    "city": "Mumbai",
                    "joiningDate": "2022-04-09",
                    "status": "Active"
                },
                {

                    "name": "Amelia",
                    "department": "HR",
                    "salary": 46000,
                    "age": 27,
                    "city": "Bangalore",
                    "joiningDate": "2023-09-21",
                    "status": "Active"
                },
                {

                    "name": "Lucas",
                    "department": "Operations",
                    "salary": 57000,
                    "age": 36,
                    "city": "Chennai",
                    "joiningDate": "2021-03-15",
                    "status": "Inactive"
                },
                {

                    "name": "Harper",
                    "department": "IT",
                    "salary": 75000,
                    "age": 30,
                    "city": "Hyderabad",
                    "joiningDate": "2020-07-08",
                    "status": "Active"
                },
                {

                    "name": "Henry",
                    "department": "Marketing",
                    "salary": 49000,
                    "age": 28,
                    "city": "Pune",
                    "joiningDate": "2024-02-28",
                    "status": "Active"
                },
                {

                    "name": "Evelyn",
                    "department": "Finance",
                    "salary": 64000,
                    "age": 31,
                    "city": "Ahmedabad",
                    "joiningDate": "2022-10-13",
                    "status": "Inactive"
                },
                {

                    "name": "Alexander",
                    "department": "Sales",
                    "salary": 56000,
                    "age": 29,
                    "city": "Jaipur",
                    "joiningDate": "2023-06-19",
                    "status": "Active"
                },
                {

                    "name": "Ella",
                    "department": "HR",
                    "salary": 44000,
                    "age": 26,
                    "city": "Lucknow",
                    "joiningDate": "2024-04-22",
                    "status": "Active"
                }
            ];

            const createEmp = await Employee.insertMany(employees)

            if (!createEmp) {
                return res.status(400).json({
                    success: false,
                    message: "Employee not created",
                });
            }

            return res.status(201).json({
                success: true,
                message: "Employee created successfully",
                totalLength: createEmp.length,
                data: createEmp
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }

    async match1(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: { department: 'IT' }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async match2(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: { salary: { $gt: 50000 } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async match3(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: { status: "Active" }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async match4(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: { age: { $gte: 25, $lte: 35 } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async match5(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: { city: "Kolkata", salary: { $gt: 40000 } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group6(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: { _id: "$department", totalEmployee: { $sum: 1 } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group7(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: { _id: "$department", totalSalary: { $sum: "$salary" } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group8(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: { _id: "$department", avgSalary: { $avg: "$salary" } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group9(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: { _id: "$department", maxSalary: { $max: "$salary" } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group10(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: { _id: "$department", minSalary: { $min: "$salary" } }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group11(req, res){
        try {
            let result = await Employee.aggregate([
                {   
                    $group: {_id: "$city", totalEmp : {$sum : 1}}
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async group12(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        totalEmployee: { $sum: 1 }
                    },

                },
                {
                    $match: { totalEmployee: { $gt: 5 } }
                }

            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sort13(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        salary: 1
                    }

                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sort14(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        salary: -1
                    }

                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sort15(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        age: -1
                    }

                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sort16(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        department: -1,
                        salary: -1
                    }

                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sort16(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        department: 1,
                        salary: -1
                    }

                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async limit17(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        salary: -1
                    }

                },
                {
                    $limit: 5
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async limit18(req, res) {
        try {
            let result = await Employee.aggregate([

                {
                    $limit: 10
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async limit19(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        age: 1
                    }
                },
                {
                    $limit: 3
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async skip20(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $skip: 5
                }

            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async skip21(req, res) {
        try {
            const page = 2;

            let result = await Employee.aggregate([
                {
                    $skip: (page - 1) * pageSize
                },
                {
                    $limit: 10
                }

            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async skip22(req, res) {
        try {

            const page = 3;

            let result = await Employee.aggregate([
                {
                    $skip: (page - 1) * pageSize
                },
                {
                    $limit: 20
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async skip22(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $skip: 5
                }

            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async skip21(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $skip: 5
                }

            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async skip22(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $skip: 5
                }

            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async addfields23(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $addFields: {
                        bonus: { $multiply: ["$salary", 0.10] }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async addfields24(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $addFields: {
                        annualSalary: { $multiply: ["$salary", 12] }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async addfields26(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $addFields: {
                        employeelabel: {
                            $concat: [
                                "$name",
                                " - ",
                                "$department",
                                " ",
                                "Department"
                            ]
                        }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sample27(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sample: {
                        size: 5
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async sample28(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: {
                        department: 'IT'
                    }
                },
                {
                    $sample: {
                        size: 3
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async mix29(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: {
                        status: "Active"
                    }
                },
                {
                    $group: {
                        _id: '$department', averageSalary: { $avg: "$salary" }
                    }
                },
                {
                    $sort: {
                        averageSalary: -1

                    }
                },
                {
                    $limit: 5
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async mix30(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: '$department', totalEmployee: { $sum: 1 }, totalSalary: { $sum: '$salary' }, averageSalary: { $avg: '$salary' }, maxSalary: { $max: '$salary' }, minSalary: { $min: '$salary' }
                    }
                },
                {
                    $sort: {
                        averageSalary: -1
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance31(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $sort: {
                        salary: -1
                    }
                },
                {
                    $skip: 1
                },
                {
                    $limit: 1
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance32(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $match: {
                        $expr: {
                            $eq: [
                                { $year: "$joiningDate" },
                                { $year: new Date() }
                            ]
                        }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance33(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        employeeNames: {
                            $push: "$name"
                        }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance34(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: "$city",
                        averageSalary: { $avg: '$salary' }
                    }
                },
                {
                    $match: {
                        averageSalary: { $gt: 50000 }

                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance35(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        maxEmployee: { $sum: 1 }
                    }
                },
                {
                    $sort: {
                        maxEmployee: -1
                    }
                },
                {
                    $limit: 3
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance36(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $addFields: {
                        experienceYears: {
                            $dateDiff: {
                                startDate: "$joiningDate",
                                endDate: new Date(),
                                unit: "year"
                            }
                        }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance37(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: "$name",
                        count: { $sum: 1 }
                    }
                },
                {
                    $match: {
                        count: { $gt: 1 }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    async advance38(req, res) {
        try {
            let result = await Employee.aggregate([
                {
                    $group: {
                        _id: "$department",
                        averageSalary: { $avg: "$salary" }
                    }
                },
                {
                    $match: {
                        averageSalary: { $gt: 60000 }
                    }
                }
            ])

            return res.status(200).json({
                success: true,
                message: "Employee founds successfully",
                data: result
            })

        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

}

module.exports = new EmployeeController()