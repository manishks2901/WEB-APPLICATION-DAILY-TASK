export const generateMonth = (year, month) => {
  const days = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // Day of week for padding

  const monthData = [];
  
  // Padding for correct day alignment
  for(let i=0; i<firstDay; i++) {
    monthData.push({ day: '', date: `pad-${i}`, pad: true });
  }

  // Actual days
  for(let i=1; i<=days; i++) {
    const dateStr = `${year}-${String(month+1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    monthData.push({ day: i, date: dateStr, pad: false });
  }

  return monthData;
};

export const getTodayStr = () => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
};

export const getMonthName = (monthIndex) => {
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEPT", "OCT", "NOV", "DEC"];
  return months[monthIndex];
};
