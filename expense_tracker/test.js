import { saveToExcel, getExcelData } from './db.js';

const mockData = [
    { id: 1, item: 'Coffee', amount: 5 },
    { id: 2, item: 'Lunch', amount: 15 }
];

saveToExcel(mockData);
console.log("File created! Now reading it back...");

const currentData = getExcelData();
console.log(currentData);