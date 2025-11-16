
const express = require('express');
const router = express.Router();
const { getAllStudents, getOneStudent, createStudent ,updateStudent,deleteStudent } = require('../Controller/Studentsconstroller');

router.get('/', getAllStudents);
router.get('/:studentid', getOneStudent);
router.post('/', createStudent);
router.put('/:studentid', updateStudent);
router.delete('/:studentid', deleteStudent);
module.exports = router;