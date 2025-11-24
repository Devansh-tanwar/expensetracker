import React from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import { useUserAuth } from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apipath';
import { useEffect } from 'react';
import InfoCard from '../../components/Cards/InfoCard';
import { IoMdCard } from 'react-icons/io';
import { addThousandSeparators } from '../../utils/helper';
import{LuHandCoins, LuWalletMinimal} from 'react-icons/lu';
import RecentTransaction from '../../components/Dashboard/RecentTransaction';
import FinanceOverview from '../../components/Dashboard/FinanceOverview';
import ExpenseTransactions from '../../components/Dashboard/ExpenseTransactions';
import RecentIncome from '../../components/Dashboard/RecentIncome';
import RecentSee from '../../components/Dashboard/RecentSee';
import Last60DaysExpenses from '../../components/Dashboard/Last60DaysExpenses';


const Home=() => {
  useUserAuth();

  const navigate= useNavigate();

  const[dashboardData, setdashboardData]= useState(null);
  const[loading, setloading]= useState(false);

  const fetchDashboardData= async()=>{
    if(loading) return;
    setloading(true);
    try{
      const response= await axiosInstance.get (API_PATHS.DASHBOARD.GET_DATA);
      if(response.data){
      setdashboardData (response.data);
      //console.log(response.data);
    }
  } catch(err){
      console.log("error fetching dashboard data", err);
    } finally {
      setloading(false);
    }
  };

  useEffect(()=>{
    fetchDashboardData();
    return ()=>{};
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <InfoCard
          icon={<IoMdCard />}
          label="Total Balance"
          value={addThousandSeparators(dashboardData?.totalBalance || 0)}
          color="bg-purple-500"
          />

           <InfoCard
          icon={<LuWalletMinimal/>}
          label="Total Income"
          value={addThousandSeparators(dashboardData?.totalIncome || 0)}
          color="bg-orange-500"
          />

           <InfoCard
          icon={<LuHandCoins/>}
          label="Total Expense"
          value={addThousandSeparators(dashboardData?.totalExpense || 0)}
          color="bg-red-500"
          />
          </div>
          <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-6'>
            <RecentTransaction
            transactions={dashboardData?.lastTransactions || []}
            onSeeMore={() => navigate ("/expense")}
            />
            <FinanceOverview
            totalBalance={dashboardData?.totalBalance||0}
            totalIncome={dashboardData?.totalIncome||0}
            totalExpense={dashboardData?.totalExpense||0}/>

            <ExpenseTransactions
            transactions={dashboardData?.last60DaysExpense?.transactions||[]}
            onSeeMore={()=>navigate("/expense")}/>

            <Last60DaysExpenses
            data={dashboardData?.last60DaysExpense?.transactions||[]}/> 

            <RecentIncome
            data={dashboardData?.last60DaysIncome?.transactions?.slice(0,4)||[]}
            totalIncome={dashboardData?.totalIncome || 0}
            />

            <RecentSee
            transactions={dashboardData?.last60DaysIncome?.transactions|| []}
            onSeeMore={()=>navigate("/income")}/>

            </div>

      </div>
      
    </DashboardLayout>
  );
};

export default Home;
