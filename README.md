# SpendWise – JavaScript Foundation

## About the project
SpendWise is a simple budget tracker that helps users record money received and money spent. It displays total income, total expenses and the available balance in Kenyan shillings. Users can also view and delete their transaction records.

## Project files
- `index.html` – provides the page structure, summary cards, transaction form and transaction table.
- `style.css` – controls the colours, spacing, cards, form, table and responsive layout.
- `script.js` – collects form information, stores transactions, performs calculations and updates the page.
- `README.md` – explains the project and how it works.

## JavaScript concepts implemented
The project uses variables, constants, arrays, objects, functions, event listeners, conditional statements, array methods and DOM manipulation.

## How variables are used
`const` is used for elements selected from the HTML page because those references do not need to be reassigned. The `transactions` variable uses `let` because the list changes when a user adds or deletes a record. Each transaction is stored as an object containing its type, description, amount, category, date and ID.

## How user input is collected
The user enters information in the HTML form. JavaScript listens for the form's submit event and reads the values from the input and select fields. The script checks that the description, category and date are provided and that the amount is a valid number greater than zero.

## How calculations are performed
The `updateSummary()` function uses `filter()` and `reduce()` to add income records and expense records separately. It then subtracts total expenses from total income to calculate the available balance. The `formatMoney()` function displays amounts as Kenyan shillings.

## How functions organise the code
- `formatMoney()` formats amounts as currency.
- `saveTransactions()` saves the transaction array in browser local storage.
- `updateSummary()` calculates and displays the totals.
- `displayTransactions()` adds transaction records to the table.
- `deleteTransaction()` removes a selected record and refreshes the page.
The form submit event adds a new transaction after validation.

## Saving data
SpendWise uses the browser's `localStorage` to keep transaction records when the page is refreshed on the same browser and device. This is a learning project and does not use an online database.

## How to run the project
1. Download or clone this repository.
2. Keep all four project files in the same folder.
3. Open `index.html` in a modern web browser.
4. Add an income or expense record and check that the totals update.
5. Refresh the page to confirm that saved records remain visible.

## Testing checklist
- Add a valid income record and confirm that total income and balance update.
- Add a valid expense record and confirm that total expenses and balance update.
- Try submitting an empty form or an amount of zero and confirm that it is rejected.
- Delete a record and confirm that the totals change.
- Refresh the browser and confirm that records remain saved.


## This week's prompt-based JavaScript exercise
The **Run budget check** button uses JavaScript `prompt()` boxes to collect a starting budget, the number of expenses, each expense name and each expense amount. The values are checked before they are used.

The exercise stores the starting amount in `budgetAmount` and expense records in the `promptedExpenses` array. It uses:
- `collectBudgetInput()` to collect and validate the user's answers.
- `calculateTotalExpenses()` to add all entered expenses.
- `calculateRemainingBudget()` to subtract total expenses from the starting budget.
- `runBudgetCheck()` to run the exercise and display clearly labelled results using `console.log()` and `console.table()`.

To see the results, open the project in a browser, click **Run budget check**, answer the prompts, then open Developer Tools with **F12** and select the **Console** tab. The existing transaction form and summary dashboard continue to work separately.
