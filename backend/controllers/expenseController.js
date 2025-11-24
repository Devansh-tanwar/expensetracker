const User= require('../models/User');
const Expense= require('../models/expense');
const xlsx= require('xlsx');



exports.addExpense= async(req,res)=>{
    const userId= req.user.id;
    try{

     const {amount, category, date, icon}= req.body;
     if(!amount || !category || !date){
        return res.status(400).json({message: 'Please fill all required fields'});
     }

     const newExpense= new Expense({
         userId,
         amount,
         category,
         date:new Date(date),
         icon
     });
     await newExpense.save();
     return res.status(201).json({message: 'Expense added successfully', data: newExpense});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.getAllExpense= async(req,res)=>{
    const userId= req.user.id;
    try{
        const expense= await Expense.find({userId});
        return res.status(200).json({data: expense});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.deleteExpense= async(req,res)=>{
    const userId= req.user.id;
    const {id}= req.params;
    try{
        const expense= await Expense.findOneAndDelete({userId, _id: id});
        if(!expense){
            return res.status(404).json({message: 'Expense not found'});
        }
        return res.status(200).json({message: 'Expense deleted successfully'});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.downloadExpenseExcel= async(req,res)=>{
    const userId= req.user.id;
    try{
        const expenses= await Expense.find({userId}).sort({date: -1 });

        const data = expenses.map((expense)=>({
            Category: expense.category,
            Amount: expense.amount,
            Date: expense.date,
        }));
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Expenses");
        xlsx.writeFile(wb, `expenses_details.xlsx`);
        res.download(`expenses_details.xlsx`);
        // Logic to generate and download Excel file
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}