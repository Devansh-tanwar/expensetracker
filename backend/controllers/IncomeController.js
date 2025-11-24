const User= require('../models/User');
const Income= require('../models/Income');
const xlsx= require('xlsx');



exports.addIncome= async(req,res)=>{
    const userId= req.user.id;
    try{

     const {amount, source, date, icon}= req.body;
     if(!amount || !source || !date){
        return res.status(400).json({message: 'Please fill all required fields'});
     }

     const newIncome= new Income({
         userId,
         amount,
         source,
         date:new Date(date),
         icon
     });
     await newIncome.save();
     return res.status(201).json({message: 'Income added successfully', data: newIncome});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.getAllIncome= async(req,res)=>{
    const userId= req.user.id;
    try{
        const incomes= await Income.find({userId});
        return res.status(200).json({data: incomes});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.deleteIncome= async(req,res)=>{
    const userId= req.user.id;
    const {id}= req.params;
    try{
        const income= await Income.findOneAndDelete({userId, _id: id});
        if(!income){
            return res.status(404).json({message: 'Income not found'});
        }
        return res.status(200).json({message: 'Income deleted successfully'});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.downloadIncomeExcel= async(req,res)=>{
    const userId= req.user.id;
    try{
        const incomes= await Income.find({userId}).sort({date: -1 });

        const data = incomes.map((income)=>({
            Source: income.source,
            Amount: income.amount,
            Date: income.date,
        }));
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Incomes");
        xlsx.writeFile(wb, `incomes_details.xlsx`);
        res.download(`incomes_details.xlsx`);
        // Logic to generate and download Excel file
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}