const express = require('express');
const EmployeeController = require('../controller/employee.controller');

const router = express.Router();



router.post('/createemployee', EmployeeController.createEmployee);


router.get('/match1', EmployeeController.match1);
router.get('/match2', EmployeeController.match2);
router.get('/match3', EmployeeController.match3);
router.get('/match4', EmployeeController.match4);
router.get('/match5', EmployeeController.match5);


router.get('/group6', EmployeeController.group6);
router.get('/group7', EmployeeController.group7);
router.get('/group8', EmployeeController.group8);
router.get('/group9', EmployeeController.group9);
router.get('/group10', EmployeeController.group10);
router.get('/group11', EmployeeController.group11);
router.get('/group12', EmployeeController.group12);


router.get('/sort13', EmployeeController.sort13);
router.get('/sort14', EmployeeController.sort14);
router.get('/sort15', EmployeeController.sort15);
router.get('/sort16', EmployeeController.sort16);


router.get('/limit17', EmployeeController.limit17);
router.get('/limit18', EmployeeController.limit18);
router.get('/limit19', EmployeeController.limit19);


router.get('/skip20', EmployeeController.skip20);
router.get('/skip21', EmployeeController.skip21);
router.get('/skip22', EmployeeController.skip22);


router.get('/addfields23', EmployeeController.addfields23);
router.get('/addfields24', EmployeeController.addfields24);
router.get('/addfields26', EmployeeController.addfields26);


router.get('/sample27', EmployeeController.sample27);
router.get('/sample28', EmployeeController.sample28);


router.get('/mix29', EmployeeController.mix29);
router.get('/mix30', EmployeeController.mix30);


router.get('/advance31', EmployeeController.advance31);
router.get('/advance32', EmployeeController.advance32);
router.get('/advance33', EmployeeController.advance33);
router.get('/advance34', EmployeeController.advance34);
router.get('/advance35', EmployeeController.advance35);
router.get('/advance36', EmployeeController.advance36);
router.get('/advance37', EmployeeController.advance37);
router.get('/advance38', EmployeeController.advance38);



module.exports = router;