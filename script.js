// taking the elements
const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");


let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

function addTransaction(e) {

    e.preventDefault();

    // get the forms value
    const description = descriptionEl.value.trim() //value is a property not function and trim is a function 
    const amount = parseFloat( amountEl.value); // change the type from string to number

    //transaction
    transactions.push({
    id: Date.now(),
    description,
    amount
});

    //localstorage value string set means storing
 
    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();

    //update summary list
    updateSummary();

    transactionFormEl.reset();
};

//after click the changes which happens
function updateTransactionList() {
    transactionListEl.innerHTML = "";

    const sortedTransactions = [...transactions].reverse(); //spread operaator for array destructuring

    sortedTransactions.forEach((transaction) => {
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl);
    });
};

// createTransaction element 
function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction")
    li.classList.add(transaction.amount > 0 ? "income" : "expense");

    li.innerHTML = `
        <span>${transaction.description}</span>
        <span>

        ${formatCurrency(transaction.amount)}
        <button class="delete-btn" onClick="removeTransaction(${transaction.id})">x</button>
        </span>
    `
    return li;
};

function updateSummary()
 {
    // 100 , -50 , 200 , -200 => 50
    const balance = transactions
    .reduce((acc,transaction) => acc + transaction.amount, 0 ); // reduce method is used in arrays we can create an accounting through this

    const income = transactions
    .filter(transaction => transaction.amount > 0)
    .reduce((acc,transaction) => acc + transaction.amount, 0 );

    const expenses = transactions
    .filter(transaction => transaction.amount < 0)
    .reduce((acc,transaction) => acc + transaction.amount, 0 );

    //update ui fix the formatting
    balanceEl.textContent = formatCurrency(balance);
    incomeAmountEl.textContent = formatCurrency(income);
    expenseAmountEl.textContent = formatCurrency(expenses);
 }

 function formatCurrency(number) {
    return new Intl.NumberFormat("en-US" , {
        style:"currency",
        currency:"USD"
    }).format(number);
 }

 function removeTransaction(id) {
    transactions =  transactions.filter(transaction => transaction.id !== id)

    localStorage.setItem("transactions", JSON.stringify(transactions))

    updateTransactionList();
    updateSummary();
 }

 // initial render
 updateTransactionList();
 updateSummary();




