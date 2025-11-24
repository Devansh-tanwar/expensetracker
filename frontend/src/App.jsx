import React from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom"
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import Home from './pages/Dashboard/Home'
import Expense from './pages/Dashboard/Expense'
import Income from './pages/Dashboard/Income'
import UserProvider from './context/userContext' 
import {Toaster} from "react-hot-toast";

const App = () => {
  return (
    <UserProvider>
    <div>
      
      <Router>
        <Routes>
          <Route path="/" element={<Root />} />
           <Route path="/login" exact element={<Login/>} />
          <Route path="/dashboard" exact element={<Home />} />
           <Route path="/expense" exact element={<Expense />} />
            <Route path="/income" exact element={<Income />} />
             <Route path="/signup" exact element={<Signup />} />
        </Routes>
      </Router>  
   </div>

   <Toaster
         toastOptions={{
          className:"",
          style:{
            fontSize:'13px'
          },
         }}
         />
    </UserProvider>
  );
};

export default App


const Root=()=>{
  const isauth = !!localStorage.getItem("token");
  return isauth ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
}
