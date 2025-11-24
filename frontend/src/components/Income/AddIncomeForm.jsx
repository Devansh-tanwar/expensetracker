import React ,{useState} from 'react'
import Input from '../Inputs/Input';
import EmojiPickerPopup from '../EmojiPickerPopup';

const AddIncomeForm = ({onAddIncome}) => {
    const [incomeData,setIncomeData]= useState({
    amount:'',
    source: '',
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
        value={incomeData.source}
        onChange={(e)=>handleChange('source',e.target.value)}
        label="Source"
        placeholder="Enter income source"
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
            onClick={()=>onAddIncome(incomeData)}
            className='add-btn add-btn-fill'>
                Add Income
            </button>
        </div>
    </div>
  )
}

export default AddIncomeForm;
