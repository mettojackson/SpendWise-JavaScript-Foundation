// SpendWise: handles form input, calculations and transaction display.

const transactionForm = document.getElementById('transaction-form');
const typeInput = document.getElementById('type');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('transaction-date');
const transactionList = document.getElementById('transaction-list');
const emptyMessage = document.getElementById('empty-message');
const formMessage = document.getElementById('form-message');

// Budget data used by the prompt-based JavaScript exercise.
let budgetAmount = 0;
let promptedExpenses = [];

const budgetPromptButton = document.getElementById('budget-prompt-button');
const budgetResult = document.getElementById('budget-result');

// Ask the user for a budget and a list of expenses using browser prompts.
function collectBudgetInput() {
  const budgetAnswer = prompt('Enter your total budget in KSh:');
  if (budgetAnswer === null) return null;

  const enteredBudget = Number(budgetAnswer);
  if (budgetAnswer.trim() === '' || !Number.isFinite(enteredBudget) || enteredBudget < 0) {
    alert('Please enter a valid budget amount (zero or more).');
    return null;
  }

  const expenseCountAnswer = prompt('How many expenses would you like to enter?');
  if (expenseCountAnswer === null) return null;

  const expenseCount = Number(expenseCountAnswer);
  if (!Number.isInteger(expenseCount) || expenseCount < 0 || expenseCount > 50) {
    alert('Enter a whole number of expenses between 0 and 50.');
    return null;
  }

  const enteredExpenses = [];
  for (let index = 0; index < expenseCount; index += 1) {
    const expenseName = prompt(`Enter the name of expense ${index + 1}:`);
    if (expenseName === null) return null;

    const expenseAnswer = prompt(`Enter the amount for ${expenseName} in KSh:`);
    if (expenseAnswer === null) return null;

    const expenseAmount = Number(expenseAnswer);
    if (expenseAnswer.trim() === '' || !Number.isFinite(expenseAmount) || expenseAmount < 0) {
      alert('Please enter a valid expense amount (zero or more). Run the budget check again.');
      return null;
    }

    enteredExpenses.push({
      name: expenseName.trim() || `Expense ${index + 1}`,
      amount: expenseAmount
    });
  }

  budgetAmount = enteredBudget;
  promptedExpenses = enteredExpenses;
  return { budget: budgetAmount, expenses: promptedExpenses };
}

// Calculate the total expenses from the expense data.
function calculateTotalExpenses(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

// Calculate the money remaining after expenses have been deducted.
function calculateRemainingBudget(budget, expenses) {
  return budget - calculateTotalExpenses(expenses);
}

// Run the prompt exercise and clearly label the results in the browser console.
function runBudgetCheck() {
  const budgetData = collectBudgetInput();
  if (budgetData === null) {
    budgetResult.textContent = 'Budget check cancelled or invalid input. No results were calculated.';
    return;
  }

  const totalSpent = calculateTotalExpenses(budgetData.expenses);
  const remaining = calculateRemainingBudget(budgetData.budget, budgetData.expenses);

  console.log('SPENDWISE BUDGET CHECK');
  console.log('Starting budget:', formatMoney(budgetData.budget));
  console.log('Expenses entered:');
  console.table(budgetData.expenses);
  console.log('Total expenses:', formatMoney(totalSpent));
  console.log('Remaining balance:', formatMoney(remaining));

  budgetResult.textContent =
    `Budget: ${formatMoney(budgetData.budget)} | Spent: ${formatMoney(totalSpent)} | Remaining: ${formatMoney(remaining)}. Open the browser console (F12) to view the detailed results.`;
}

budgetPromptButton.addEventListener('click', runBudgetCheck);


let transactions = JSON.parse(localStorage.getItem('spendwiseTransactions')) || [];

const today = new Date();
dateInput.value = today.toISOString().split('T')[0];
document.getElementById('today-date').textContent =
  today.toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function formatMoney(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 2
  }).format(amount);
}

function saveTransactions() {
  localStorage.setItem('spendwiseTransactions', JSON.stringify(transactions));
}

function updateSummary() {
  // reduce() adds the amounts for each transaction type.
  const totalIncome = transactions
    .filter(item => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  document.getElementById('income-total').textContent = formatMoney(totalIncome);
  document.getElementById('expense-total').textContent = formatMoney(totalExpenses);
  document.getElementById('balance-total').textContent = formatMoney(totalIncome - totalExpenses);
  document.getElementById('transaction-count').textContent =
    `${transactions.length} ${transactions.length === 1 ? 'record' : 'records'}`;
}

function displayTransactions() {
  transactionList.innerHTML = '';

  emptyMessage.hidden = transactions.length > 0;

  // Show the newest transaction first.
  const newestFirst = [...transactions].reverse();

  newestFirst.forEach(transaction => {
    const row = document.createElement('tr');

    const descriptionCell = document.createElement('td');
    descriptionCell.textContent = transaction.description;

    const categoryCell = document.createElement('td');
    categoryCell.textContent = transaction.category;

    const dateCell = document.createElement('td');
    dateCell.textContent = transaction.date;

    const amountCell = document.createElement('td');
    amountCell.textContent = `${transaction.type === 'income' ? '+' : '-'} ${formatMoney(transaction.amount)}`;
    amountCell.className = transaction.type === 'income' ? 'amount-income' : 'amount-expense';

    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.className = 'delete-button';
    deleteButton.setAttribute('aria-label', `Delete ${transaction.description}`);
    deleteButton.addEventListener('click', () => deleteTransaction(transaction.id));
    actionCell.appendChild(deleteButton);

    row.append(descriptionCell, categoryCell, dateCell, amountCell, actionCell);
    transactionList.appendChild(row);
  });

  updateSummary();
}

function deleteTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);
  saveTransactions();
  displayTransactions();
  formMessage.textContent = 'Transaction deleted.';
}

transactionForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;
  const type = typeInput.value;

  if (!description || !category || !date || !Number.isFinite(amount) || amount <= 0) {
    formMessage.textContent = 'Please enter a description, category, date and a valid amount.';
    return;
  }

  const newTransaction = {
    id: Date.now(),
    type: type,
    description: description,
    amount: amount,
    category: category,
    date: date
  };

  transactions.push(newTransaction);
  saveTransactions();
  displayTransactions();

  transactionForm.reset();
  dateInput.value = today.toISOString().split('T')[0];
  typeInput.value = 'expense';
  formMessage.textContent = 'Your transaction has been added successfully.';
});

displayTransactions();
