import readline from 'node:readline';
import { getExcelData, saveToExcel } from './db.js';

class ExpenseTracker {
    constructor() {
        this.currentUser = null;
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    // Utilities
    ask(question) {
        return new Promise((resolve) => this.rl.question(`\n${question} `, resolve));
    }

    clear() {
        console.clear();
        console.log("========================================");
        console.log(`   ${this.currentUser?.toUpperCase() || 'USER'}'S PERSONAL TRACKER`);
        console.log("========================================");
    }

    async pause() {
        await this.ask("Press Enter to return to the menu...");
    }

    // --- CORE LOGIC ---

    async start() {
        console.clear();
        console.log("Welcome to your simple expense manager.");
        const name = await this.ask("What is your name?");
        
        if (!name) {
            console.log("A name is required to keep your records separate.");
            return this.start();
        }

        this.currentUser = name.trim().toLowerCase();
        await this.mainMenu();
    }

    async mainMenu() {
        this.clear();
        console.log("1. Manage Expenses\n2. View Reports\n3. Instructions\n4. Logout\n0. Exit");
        
        const choice = await this.ask("Select an option (0-4):");

        switch (choice) {
            case '1': await this.expenseMenu(); break;
            case '2': await this.showSummary(); break;
            case '3': 
                this.displayInstructions(); 
                await this.pause(); 
                await this.mainMenu(); 
                break;
            case '4': this.currentUser = null; await this.start(); break;
            case '0': 
                console.log("\nTake care! See you next time.");
                this.rl.close();
                process.exit();
            default:
                console.log("Invalid choice, let's try that again.");
                await this.mainMenu();
        }
    }

    async expenseMenu() {
        this.clear();
        console.log("1. Add New\n2. Modify Existing\n3. Remove\n0. Back");
        
        const action = await this.ask("What would you like to do?");

        switch (action) {
            case '1': await this.addExpense(); break;
            case '2': await this.modifyExpense(); break;
            case '3': await this.deleteExpense(); break;
            case '0': return this.mainMenu();
            default: console.log("Option not recognized.");
        }
        await this.expenseMenu();
    }

    // --- CRUD OPERATIONS ---

    async addExpense() {
        console.log("\n--- NEW ENTRY ---");
        const category = await this.ask("Category (Food/Work/Rent/Personal):");
        const item = await this.ask("Description:");
        const amount = parseFloat(await this.ask("Amount:"));

        if (isNaN(amount)) {
            console.log("That doesn't look like a number. Entry cancelled.");
            return;
        }

        const data = getExcelData(this.currentUser);
        
        // --- NUMERIC ID LOGIC ---
        // If data exists, get the ID of the last item and add 1. Else, start at 1.
        const nextId = data.length > 0 ? Number(data[data.length - 1].id) + 1 : 1;

        const entry = {
            id: nextId, 
            date: new Date().toLocaleDateString(),
            category: category || "General",
            item: item || "No Description",
            amount: amount
        };

        data.push(entry);
        saveToExcel(this.currentUser, data);
        console.log(`\nSaved! Your ID for this item is: ${entry.id}`);
        await this.pause();
    }

    async showSummary() {
        this.clear();
        const data = getExcelData(this.currentUser);

        if (data.length === 0) {
            console.log("Your ledger is currently empty.");
        } else {
            console.log("ID\tDATE\t\tDESC\t\tAMT");
            console.log("----------------------------------------");
            
            let total = 0;
            data.forEach(ex => {
                console.log(`${ex.id}\t${ex.date}\t${ex.item.padEnd(12)}\t$${ex.amount}`);
                total += Number(ex.amount);
            });
            
            console.log("----------------------------------------");
            console.log(`TOTAL SPENT: $${total.toFixed(2)}\n`);
        }
        await this.pause();
        await this.mainMenu();
    }

    async modifyExpense() {
        const data = getExcelData(this.currentUser);
        const inputId = await this.ask("Enter the ID number to edit:");
        const index = data.findIndex(ex => String(ex.id) === inputId);

        if (index === -1) {
            console.log("I couldn't find an entry with that ID.");
            return;
        }

        const newDesc = await this.ask(`New description (current: ${data[index].item}):`);
        const newAmt = await this.ask(`New amount (current: ${data[index].amount}):`);

        if (newDesc) data[index].item = newDesc;
        if (newAmt) data[index].amount = parseFloat(newAmt);

        saveToExcel(this.currentUser, data);
        console.log("Successfully updated.");
    }

    async deleteExpense() {
        const data = getExcelData(this.currentUser);
        const inputId = await this.ask("Enter the ID to remove:");
        const filtered = data.filter(ex => String(ex.id) !== inputId);

        if (data.length === filtered.length) {
            console.log("No match found.");
            return;
        }

        const confirm = await this.ask("Are you sure? (y/n):");
        if (confirm.toLowerCase() === 'y') {
            saveToExcel(this.currentUser, filtered);
            console.log("Record deleted.");
        }
    }

    displayInstructions() {
        console.log("\n--- QUICK GUIDE ---");
        console.log("1. Add expenses by following the prompts.");
        console.log("2. Each item gets a simple number ID (1, 2, 3...) for easy reference.");
        console.log("3. Use these numbers when you want to Edit or Delete a specific entry.");
    }
}

const app = new ExpenseTracker();
app.start();