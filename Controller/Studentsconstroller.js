const Students = require('../models/Students');


const getAllStudents = async (req, res) => {
    try {
        const students = await Students.find({});
        res.status(200).json({success: true, students , Message: "All students fetched successfully"});
    } catch (error) {
        res.status(500).json({ success: false, error });
    }

}

const getOneStudent = async (req, res) => {
    const { studentid } = req.params;   
    try {
      const student = await Students.findById({_id: studentid });
      res.status(200).json({ success: true, student , Message: `Student id:${studentid} fetched successfully`});
    } catch (error) {
      res.status(500).json({ success: false, error, message: `Error fetching student with ID ${studentid}` });
    }
}

const createStudent = async (req, res) => {
    const { name, age, course, id } = req.body;
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ success: false, message: "Request body is missing" });
    }try {
        const student = await Students.create(req.body);
        res.status(201).json({ success: true, student, message: "Student created successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error, message: "Error creating student" });
    }
}

const updateStudent = async (req, res) => {
    const { studentid } = req.params;
    try {
        const student = await Students.findByIdAndUpdate(studentid, req.body, { new: true });
        res.status(200).json({ success: true, student, message: "Student updated successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error, message: "Error updating student" });
    }
}

const deleteStudent = async (req, res) => {
    const { studentid } = req.params;
    try {
        await Students.findByIdAndDelete(studentid);
        res.status(200).json({ success: true, message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error, message: "Error deleting student" });
    }
}

module.exports = {
    getAllStudents,
    getOneStudent,
    createStudent,
    updateStudent,
    deleteStudent   

}