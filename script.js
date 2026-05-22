document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const expenseList = document.getElementById('expense-list');
    const totalAmount = document.getElementById('total-amount'); 
    const expenseNameInput = document.getElementById('expense-name'); 
    const expenseAmountInput = document.getElementById('expense-amount');  
    let expenses = [];

    // Load saved expenses (if any)
    try {
        const stored = localStorage.getItem('expenses');
        if (stored) expenses = JSON.parse(stored) || [];
    } catch (err) {
        expenses = [];
    }

    // Render existing expenses
    renderExpenses();
    updateTotal();

    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value.trim());

        // Validate: name required, amount must be positive number
        if (name !== "" && !isNaN(amount) && amount > 0) {
            const newExpense = {
                id: Date.now(),
                name,
                amount
            };

            expenses.push(newExpense);
            saveExpensesToLocal();
            renderExpenses();
            updateTotal();

            expenseNameInput.value = '';
            expenseAmountInput.value = '';
        }
    });

    function calculateTotalAmount() {
        return expenses.reduce((sum, expense) => sum + expense.amount, 0);
    }

    function saveExpensesToLocal() {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }

    function renderExpenses() {
        // Clear list
        expenseList.innerHTML = '';

        expenses.forEach((expense) => {
            const li = document.createElement('li');

            const nameSpan = document.createElement('span');
            nameSpan.className = 'expense-name';
            nameSpan.textContent = expense.name;

            const amountSpan = document.createElement('span');
            amountSpan.className = 'expense-amount';
            amountSpan.textContent = `$${Number(expense.amount).toFixed(2)}`;

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.textContent = 'Delete';
            delBtn.setAttribute('aria-label', `Delete ${expense.name}`);
            delBtn.addEventListener('click', () => {
                expenses = expenses.filter((e) => e.id !== expense.id);
                saveExpensesToLocal();
                renderExpenses();
                updateTotal();
            });

            li.appendChild(nameSpan);
            li.appendChild(amountSpan);
            li.appendChild(delBtn);
            expenseList.appendChild(li);
        });
    }


    function updateTotal() {
        const total = calculateTotalAmount();
        totalAmount.textContent = total.toFixed(2);
    }
})


