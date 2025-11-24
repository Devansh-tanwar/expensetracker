import moment from "moment";

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export const getInitials = (name) => { if(!name) return "";
  const names = name.split(" ");
  let initials = "";

  for(let i = 0; i < Math.min(2, names.length); i++) {
    initials += names[i].charAt(0).toUpperCase();
  }
  
  return initials;
};

export const addThousandSeparators = (number) => {
  if(number === null || number === undefined) return "0";
  const [integerPart, decimalPart] = number.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
};

export const prepareExpenseBarChartData=(data=[])=>{
  const chartData =data.map((item)=>({
    month:moment(item?.date).format("Do MMM"),
    category:item?.category,
    amount:item?.amount,
  }));
  return chartData;
};
export const prepareIncomeBarChartData = (data = []) => {
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM"),
    amount: item?.amount,
    source: item?.source,
  }));
  return chartData;
};

export const prepareExpenseLineChartData = (data = []) => {
   const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM"),
    amount: item?.amount,
    category: item?.category,
  }));
  return chartData;
};
