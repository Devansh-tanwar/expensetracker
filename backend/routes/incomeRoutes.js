const express = require("express");
const{
    addIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel
}= require("../controllers/IncomeController");
const {protect}= require("../middleware/authMiddle");

const router= express.Router();
router.post("/add",protect,addIncome);
router.get("/get",protect,getAllIncome);
router.get("/downloadexcel",protect,downloadIncomeExcel);
router.delete("/:id",protect,deleteIncome);

module.exports= router;