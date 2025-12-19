#!/usr/bin/env node
import inquirer from 'inquirer';
import chalk from 'chalk';
import Table from 'cli-table3';
import { v4 as uuidv4 } from 'uuid';
import { getExcelData, saveToExcel } from './db.js';

let currentUser = null;

// --- REUSABLE HEADER WITH EXPLICIT CHOICES ---
function showHeader(menuType = 'main') {
    console.clear(); 
    console.log(chalk.bold.bgMagenta.white('                                             '));
    console.log(chalk.bold.bgMagenta.white(`    ${currentUser.toUpperCase()}'S EXPENSE TRACKER    `));
    console.log(chalk.bold.bgMagenta.white('                                             '));
    console.log(chalk.dim(' Categories: Food, Transport, Rent, Work, Personal\n'));

    if (menuType === 'main') {
        console.log(chalk.bold.cyan(' AVAILABLE COMMANDS:'));
        console.log(chalk.white('  [1] Manage Expenses  [2] View Reports  [3] Instructions'));
        console.log(chalk.white('  [4] Logout           [0] Exit\n'));
    } else if (menuType === 'expense') {
        console.log(chalk.bold.cyan(' MANAGEMENT COMMANDS:'));
        console.log(chalk.white('  [1] Add New    [2] Modify    [3] Remove    [0] Back\n'));
    } else if (menuType === 'report') {
        console.log(chalk.bold.cyan(' REPORT COMMANDS:'));
        console.log(chalk.white('  [1] Show All   [2] Filter Category    [0] Back\n'));
    }
}

// --- AUTHENTICATION ---
async function login() {
    console.clear();
    console.log(chalk.bold.blue('\n--- USER ACCESS ---'));
    const { name } = await inquirer.prompt([
        { 
            name: 'name', 
            message: 'Enter your name to login (or create new):', 
            validate: (val) => val.length > 0 ? true : 'Name is required' 
        }
    ]);
    currentUser = name.toLowerCase();
    await mainMenu();
}

// --- MAIN MENU ---
async function mainMenu() {
    showHeader('main'); // Pass 'main' to show main choices

    const { choice } = await inquirer.prompt([{
        type: 'list',
        name: 'choice',
        message: 'SELECT OPTION:',
        choices: [
            '1. Manage Expenses (Add/Modify/Delete)',
            '2. View Reports & Summary',
            '3. How to Use (Instructions)',
            '4. Logout User',
            '0. Exit Application'
        ]
    }]);

    if (choice.startsWith('1')) {
        await expenseMenu();
    } 
    else if (choice.startsWith('2')) {
        await showSummary(currentUser);
        await pause();
        await mainMenu();
    } 
    else if (choice.startsWith('3')) {
        displayInstructions();
        await pause();
        await mainMenu();
    }
    else if (choice.startsWith('4')) {
        currentUser = null;
        await login();
    } else {
        console.log(chalk.yellow('\nExiting... Goodbye!'));
        process.exit();
    }
}

// --- SUB-MENU ---
async function expenseMenu() {
    showHeader('expense'); // Pass 'expense' to show sub-menu choices
    
    const { action } = await inquirer.prompt([{
        type: 'list',
        name: 'action',
        message: 'CHOOSE ACTION:',
        choices: [
            '1. Add New Expense',
            '2. Modify Existing (Update)',
            '3. Remove Expense (Delete)',
            '0. Back to Main Menu'
        ]
    }]);

    if (action.startsWith('1')) await addExpense();
    if (action.startsWith('2')) await modifyExpense();
    if (action.startsWith('3')) await deleteExpense();
    
    if (action.startsWith('0')) {
        await mainMenu();
    } else {
        await pause();
        await expenseMenu(); 
    }
}

// --- HELPER: PAUSE ---
async function pause() {
    await inquirer.prompt([{ type: 'input', name: 'continue', message: '\nPress ENTER to continue...' }]);
}

// --- INSTRUCTIONS ---
function displayInstructions() {
    console.log(chalk.bold.blue('\n--- OPERATION GUIDE ---'));
    console.log(`- Press the ${chalk.bold('number key')} to jump to any option.`);
    console.log(`- View Reports (${chalk.bold('2')}) to see your unique ID codes.`);
    console.log(`- Use those codes in ${chalk.bold('Modify')} or ${chalk.bold('Remove')} tasks.`);
}

// --- CRUD FUNCTIONS ---

async function addExpense() {
    showHeader('expense'); // Keeps the command guide visible
    console.log(chalk.bold.cyan('---  RECORDING NEW ENTRY ---'));

    const answers = await inquirer.prompt([
        { 
            type: 'list',
            name: 'category', 
            message: 'What did you spend on? (Select Category):', 
            choices: ['Food', 'Transport', 'Rent', 'Work', 'Personal'] 
        },
        { 
            type: 'input',
            name: 'item', 
            message: 'Enter a description (What was this for?):',
            validate: (val) => val.length > 0 ? true : 'Please provide a description to help you remember.'
        },
        { 
            type: 'input',
            name: 'place', 
            message: 'Where did this take place? (Store/Location):', 
            default: 'N/A' 
        },
        { 
            type: 'number',
            name: 'amount', 
            message: 'How much did you spend?:',
            validate: (val) => !isNaN(val) && val > 0 ? true : 'Please enter a valid amount.'
        },
        { 
            type: 'input',
            name: 'note', 
            message: 'Any extra notes for your future self?:', 
            default: 'None' 
        }
    ]);

    const data = getExcelData(currentUser);
    data.push({
        id: uuidv4().slice(0, 5),
        date: new Date().toLocaleDateString(),
        ...answers
    });

    saveToExcel(currentUser, data);
    console.log(chalk.green('\n✔ Expense saved successfully!'));
}

async function modifyExpense() {
    const data = getExcelData(currentUser);
    if (data.length === 0) return console.log(chalk.red('No expenses found.'));

    const { idToEdit } = await inquirer.prompt([{ name: 'idToEdit', message: 'Enter Expense ID:' }]);
    const index = data.findIndex(ex => ex.id === idToEdit);

    if (index === -1) return console.log(chalk.red('ID not found.'));

    const updates = await inquirer.prompt([
        { name: 'item', message: 'New Item Name:', default: data[index].item },
        { name: 'amount', message: 'New Amount:', type: 'number', default: data[index].amount }
    ]);

    data[index] = { ...data[index], ...updates };
    saveToExcel(currentUser, data);
    console.log(chalk.blue('\n✔ Updated!'));
}

async function deleteExpense() {
    const data = getExcelData(currentUser);
    const { idToDelete } = await inquirer.prompt([{ name: 'idToDelete', message: 'Enter ID to remove:' }]);
    
    const filtered = data.filter(ex => ex.id !== idToDelete);
    if (data.length === filtered.length) return console.log(chalk.red('ID not found.'));

    const { confirm } = await inquirer.prompt([{ type: 'confirm', name: 'confirm', message: 'Confirm deletion?' }]);
    if (confirm) {
        saveToExcel(currentUser, filtered);
        console.log(chalk.red('\n✔ Deleted.'));
    }
}

async function showSummary(user) {
    showHeader('report'); // Displays the [1], [2], [0] guide at the top

    const allData = getExcelData(user);
    if (allData.length === 0) {
        console.log(chalk.red('\nYour spreadsheet is currently empty.'));
        return;
    }

    const { viewType } = await inquirer.prompt([{
        type: 'list',
        name: 'viewType',
        message: 'HOW WOULD YOU LIKE TO VIEW YOUR DATA?',
        choices: [
            '1. Show All Expenses',
            '2. Filter by Category',
            '0. Back to Main Menu'
        ]
    }]);

    // Handle "Back"
    if (viewType.startsWith('0')) return;

    let displayData = allData;
    let reportTitle = "FULL EXPENSE REPORT";

    // Handle "Filter by Category"
    if (viewType.startsWith('2')) {
        const { catToFilter } = await inquirer.prompt([{
            type: 'list',
            name: 'catToFilter',
            message: 'Select category to display:',
            choices: ['Food', 'Transport', 'Rent', 'Work', 'Personal']
        }]);
        displayData = allData.filter(ex => ex.category === catToFilter);
        reportTitle = `${catToFilter.toUpperCase()} REPORT`;
    }

    // --- DISPLAY LOGIC ---
    console.log(chalk.bold.cyan(`\n--- ${reportTitle} ---`));
    
    if (displayData.length === 0) {
        console.log(chalk.yellow('No entries found for this selection.'));
    } else {
        const table = new Table({ 
            head: [chalk.blue('ID'), chalk.blue('Date'), chalk.blue('Description'), chalk.blue('Amt'), chalk.blue('Place')],
            colWidths: [8, 12, 20, 10, 15]
        });

        displayData.forEach(ex => {
            table.push([ex.id, ex.date, ex.item, `$${ex.amount}`, ex.place]);
        });

        console.log(table.toString());

        const total = displayData.reduce((sum, row) => sum + Number(row.amount), 0);
        console.log(chalk.bold.yellow(`TOTAL EXPENDITURE: $${total}\n`));
    }
}

login();