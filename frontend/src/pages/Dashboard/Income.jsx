import React, { useEffect ,useState} from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apipath';
import IncomeOverview from '../../components/Income/IncomeOverview';
//import { ModuleGraph } from 'vite';
import Modal from '../../components/Modal';
import AddIncomeForm from '../../components/Income/AddIncomeForm';
import IncomeList from '../../components/Income/IncomeList';
import { toast } from 'react-hot-toast';
import { useUserAuth } from '../../hooks/useUserAuth';
import DeleteAlert from '../../components/DeleteAlert';

const Income = () => {
  useUserAuth();

  const [incomeData,setIncomeData]=useState([]);
  const [loading,setloading]= useState(false);
  const[openDeleteAlert, setOpenDeleteAlert]= useState({
    show:false,
    data:null,
  });

  const [openAddIncomeModal,setOpenAddIncomeModal]= useState(false);


  const fetchIncomeDetails=async()=>{
    if(loading)return;
    setloading(true);
    try{
      const response= await axiosInstance.get(`${API_PATHS.INCOME.GET_ALL_INCOME}`);
       console.log("Income API response =>", response.data);
       console.log("response.data.data =>", response.data.data);

      if(response.data){
        setIncomeData(response.data.data||[]);
      }
    }catch(error){
      console.log("something went wrong.please try again",error);
    } finally{
      setloading(false);
    }
  };
  const handleAddIncome= async(income)=>{
    const {amount,source,date,icon}= income;

    if(!source.trim())
{
  toast.error("Income source is required");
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
      await axiosInstance.post(`${API_PATHS.INCOME.ADD_INCOME}`,{
        amount,
        source,
        date,
        icon,
      });
      setOpenAddIncomeModal(false);
      fetchIncomeDetails();
    }catch(error){
      console.log("something went wrong.please try again",error);
    }
  };
  const deleteIncome=async(id)=>{
    try{
      //await axiosInstance.delete(`${API_PATHS.INCOME.DELETE_INCOME}/${id}`);
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));

      setOpenDeleteAlert({show:false,data:null});
      fetchIncomeDetails();
    }
    catch(error){
      console.log("something went wrong.please try again",error);
    }
  };
  const handleDownloadIncomeDetails=async () => { try{
      const response= await axiosInstance.get(API_PATHS.INCOME.DOWNLOAD_INCOME,{
        responseType:"blob",
      });
      const url= window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href=url;
      link.setAttribute("download","income_details.xlsx");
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
    fetchIncomeDetails();
    return ()=>{};
  },[]);
  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto">
        <div className='grid grid-cols-1 gap-6'>
          <div className=''>
            <IncomeOverview
            transactions={incomeData}
            onAddIncome={()=>setOpenAddIncomeModal(true)}/>
          </div>
          <IncomeList
          transactions={incomeData}
          onDelete={(id)=>{setOpenDeleteAlert({show:true,data:id})}}
          onDownload={handleDownloadIncomeDetails}
          />
        </div>
        <Modal 
        isOpen={openAddIncomeModal}
        onClose={()=>setOpenAddIncomeModal(false)}
        title="Add Income">
          <AddIncomeForm
          onAddIncome={handleAddIncome}
          />
        </Modal>
        <Modal
        isOpen={openDeleteAlert.show}
        onClose={()=>setOpenDeleteAlert({show:false,data:null})}
        title="Delete Income">
          <DeleteAlert content="Are you sure you want to delete this income?" onDelete={() => deleteIncome(openDeleteAlert.data)} />
            </Modal>
      </div>
      </DashboardLayout>
  )
}

export default Income;
