import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

//Create
router.post("/", async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.json(employee);
    } catch (err) {
        res.send(400).json({error: err.message});
    }
});

//Read (all)
router.get("/", async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

//Update
router.put("/:id", async (req, res) => {
    try{
        const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.json(employee);
    } catch (err) {
        res.status(400).json({error: err.message});
    }
});

//Delete
router.delete("/:id", async (req, res) => {
    try{
        await Employee.findByIdAndDelete(req.params.id);
        res.json({message: "Employee deleted"});
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

export default router;