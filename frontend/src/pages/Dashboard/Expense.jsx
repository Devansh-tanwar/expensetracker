import React,{useEffect, useState} from 'react'
import { useUserAuth } from '../../hooks/useUserAuth'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import Modal from '../../components/Modal';
import AddExpenseForm from '../../components/Expense/AddExpenseForm';
import ExpenseList from '../../components/Expense/ExpenseList';
import ExpenseOverview from '../../components/Expense/ExpenseOverview';

import { toast } from 'react-hot-toast';
//import { useUserAuth } from '../../hooks/useUserAuth';
import DeleteAlert from '../../components/DeleteAlert';
import { API_PATHS } from '../../utils/apipath';
import axiosInstance from '../../utils/axiosinstance';

const Expense = () => {
  useUserAuth();
  const [expenseData,setExpenseData]=useState([]);
    const [loading,setloading]= useState(false);
    const[openDeleteAlert, setOpenDeleteAlert]= useState({
      show:false,
      data:null,
    });
  
    const [openAddExpenseModal,setOpenAddExpenseModal]= useState(false);


     const fetchExpenseDetails=async()=>{
    if(loading)return;
    setloading(true);
    try{
      const response= await axiosInstance.get(`${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`);
      // console.log("Expense API response =>", response.data);
      // console.log("response.data.data =>", response.data.data);

      if(response.data){
        setExpenseData(response.data.data||[]);
      }
    }catch(error){
      console.log("something went wrong.please try again",error);
    } finally{
      setloading(false);
    }
  };
  const handleAddExpense= async(expense)=>{
    const {amount,category,date,icon}= expense;

    if(!category.trim())
{
  toast.error("Expense category is required");
  return;
} if(!amount || isNaN(amount) || Number(amount)<=0){
  toast.error("Please enter a valid amount");
  return;
};
    if(!date){
      toast.error("Please select a valid date");
      return;
    }
    try{
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE,{
        amount,
        category,
        date,
        icon,
      });
      setOpenAddExpenseModal(false);
      fetchExpenseDetails();
    }catch(error){
      console.log("something went wrong.please try again",error);
    }
  };
  const deleteExpense=async(id)=>{
    try{
      //await axiosInstance.delete(`${API_PATHS.EXPENSE.DELETE_EXPENSE}/${id}`);
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));

      setOpenDeleteAlert({show:false,data:null});
      fetchExpenseDetails();
    }
    catch(error){
      console.log("something went wrong.please try again",error);
    }
  };
  const handleDownloadExpenseDetails=async () => {
    try{
      const response= await axiosInstance.get(API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,{
        responseType:"blob",
      });
      const url= window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href=url;
      link.setAttribute("download","expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    }catch(error){
      console.log(error);
      toast.error("failed to download");
    }
  }; 

  useEffect(()=>{
    fetchExpenseDetails();
    return()=>{};
  },[]);

  return (
   <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className='grid grid-cols-1 gap-6'>
          <div className='card'><ExpenseOverview transactions={expenseData} onExpenseIncome={()=>setOpenAddExpenseModal(true)}/></div>

           <ExpenseList
          transactions={expenseData}
          onDelete={(id)=>{setOpenDeleteAlert({show:true,data:id})}}
          onDownload={handleDownloadExpenseDetails}
          />
        </div>
        <Modal 
        isOpen={openAddExpenseModal}
        onClose={()=>setOpenAddExpenseModal(false)}
        title="Add Expense">
          <AddExpenseForm
          onAddExpense={handleAddExpense}
          />
        </Modal>
         <Modal
        isOpen={openDeleteAlert.show}
          onClose={()=>setOpenDeleteAlert({show:false,data:null})}
          title="Delete Expense">
            <DeleteAlert content="Are you sure you want to delete this expense?" onDelete={() => deleteExpense(openDeleteAlert.data)} />
            </Modal>
        
      </div>
   </DashboardLayout>
  )
}

export default Expense
