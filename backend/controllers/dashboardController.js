const Income= require('../models/Income');
const Expense= require('../models/expense');
const { isValidObjectId, Types } = require('mongoose');

exports.getDashboardData= async(req,res)=>{
    try{
        const userId = req.user.id;
        const userObjectId = new Types.ObjectId(String(userId));
        
        const totalIncome= await Income.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);
        const totalExpense= await Expense.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        const last60Days= await Income.find({userId, date: { $gte: new Date(Date.now() - 60*24*60*60*1000) }}).sort({date: -1});

        const last60DaysIncome= last60Days.reduce((acc, income) => acc + income.amount, 0);
        const last60DaysExpense= await Expense.find({userId, date: { $gte: new Date(Date.now() - 60*24*60*60*1000) }}).sort({date: -1}); 

        const last60DaysExpenseAmount= last60DaysExpense.reduce((acc, expense) => acc + expense.amount, 0);

        const  lastTransactions=[
            ...(await Income.find({userId}).sort({date:-1}).limit(5)).map(t => ({ ...t.toObject(), type:"income" })),
            ...(await Expense.find({userId}).sort({date:-1}).limit(5)).map(t => ({ ...t.toObject(), type:"expense", })),
        ].sort((a,b) => b.date - a.date);

        

//        const incomes = (await Income.find({userId}).sort({date:-1}).limit(5))
//   .map(t => ({ ...t.toObject(), type:"income" }));

// const expenses = (await Expense.find({userId}).sort({date:-1}).limit(5))
//   .map(t => ({ ...t.toObject(), type:"expense" }));

res.json({

      totalBalance: (totalIncome.length > 0 ? totalIncome[0].total : 0) - (totalExpense.length > 0 ? totalExpense[0].total : 0),
            totalIncome: totalIncome.length > 0 ? totalIncome[0].total : 0,
            totalExpense: totalExpense.length > 0 ? totalExpense[0].total : 0,
          
            last60DaysIncome:{
                total: last60DaysIncome,
                transactions: last60Days
            },
            last60DaysExpense:{
                total: last60DaysExpenseAmount,
                transactions: last60DaysExpense
            },
            lastTransactions: lastTransactions
            
        });
    }catch(error){
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
}