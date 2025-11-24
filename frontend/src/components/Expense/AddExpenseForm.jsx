import React, {useState} from 'react'
import Input from '../Inputs/Input'
import EmojiPickerPopup from '../EmojiPickerPopup'
const AddExpenseForm = ({onAddExpense}) => {
const [incomeData,setIncomeData]= useState({
    amount:'',
    category: '',
    date:'',
    icon:'',
  });

  const handleChange=(key,value)=>{
    setIncomeData({...incomeData,[key]: value});
  };

  return (
    <div>
        <EmojiPickerPopup
        icon={incomeData.icon}
        onSelect={(icon)=>handleChange('icon',icon)}
        />
        <Input
        value={incomeData.category}
        onChange={(e)=>handleChange('category',e.target.value)}
        label="Category"
        placeholder="Enter expense category"
        type="text"
        />
        <Input
        value={incomeData.amount}
        onChange={(e)=>handleChange('amount',e.target.value)}
        label="Amount"
        placeholder="Enter income amount"
        type="number"
        />
        <Input
        value={incomeData.date}
        onChange={(e)=>handleChange('date',e.target.value)}
        label="Date"
        placeholder="Enter income date"
        type="date"
        />
        <div className='flex justify-end mt-4'>
            <button
            type='button'
            onClick={()=>onAddExpense(incomeData)}
            className='add-btn add-btn-fill'>
                Add Expense
            </button>
        </div>
    </div>
  )
}

export default AddExpenseForm
