import XLSX from 'xlsx';
import fs from 'fs';

const FILE_NAME = 'expenses.xlsx';

export function getExcelData(userName) {
    if (!fs.existsSync(FILE_NAME)) return [];
    
    const workbook = XLSX.readFile(FILE_NAME);
    const sheetName = userName.toLowerCase();

    if (!workbook.Sheets[sheetName]) return [];

    return XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
}

export function saveToExcel(userName, dataArray) {
    let workbook;
    const sheetName = userName.toLowerCase();

    if (fs.existsSync(FILE_NAME)) {
        workbook = XLSX.readFile(FILE_NAME);
    } else {
        workbook = XLSX.utils.book_new();
    }

    const worksheet = XLSX.utils.json_to_sheet(dataArray);

    if (workbook.Sheets[sheetName]) {
        workbook.Sheets[sheetName] = worksheet;
    } else {
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    }

    XLSX.writeFile(workbook, FILE_NAME);
}