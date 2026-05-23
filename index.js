const transactions = [
    { date: '2026-05-01', category: 'Pendapatan Desa', description: 'Dana Desa Triwulan I', type: 'income', amount: 90000000 },
    { date: '2026-05-10', category: 'Pendidikan', description: 'Biaya operasional PAUD', type: 'expense', amount: 12500000 },
    { date: '2026-05-18', category: 'Kesehatan', description: 'Pembelian obat puskesmas', type: 'expense', amount: 8500000 },
    { date: '2026-05-22', category: 'Pendapatan Desa', description: 'Iuran warga', type: 'income', amount: 1500000 },
];

const transactionBody = document.getElementById('transaction-body');
const incomeTotalEl = document.getElementById('income-total');
const expenseTotalEl = document.getElementById('expense-total');
const balanceTotalEl = document.getElementById('balance-total');
const form = document.getElementById('transaction-form');

function formatRupiah(value) {
    return value.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 });
}

function updateSummary() {
    const incomeTotal = transactions
        .filter(item => item.type === 'income')
        .reduce((sum, item) => sum + item.amount, 0);
    const expenseTotal = transactions
        .filter(item => item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0);
    const balance = incomeTotal - expenseTotal;

    incomeTotalEl.textContent = formatRupiah(incomeTotal);
    expenseTotalEl.textContent = formatRupiah(expenseTotal);
    balanceTotalEl.textContent = formatRupiah(balance);
}

function renderTransactions() {
    transactionBody.innerHTML = '';

    transactions.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.date}</td>
            <td>${item.category}</td>
            <td>${item.description}</td>
            <td>${item.type === 'income' ? 'Pendapatan' : 'Pengeluaran'}</td>
            <td>${formatRupiah(item.amount)}</td>
        `;
        transactionBody.appendChild(row);
    });
}

function addTransaction(event) {
    event.preventDefault();
    const date = document.getElementById('date').value;
    const category = document.getElementById('category').value.trim();
    const description = document.getElementById('description').value.trim();
    const type = document.getElementById('type').value;
    const amount = Number(document.getElementById('amount').value);

    if (!date || !category || !description || !amount || amount <= 0) {
        alert('Silakan lengkapi semua data transaksi dengan benar.');
        return;
    }

    transactions.push({ date, category, description, type, amount });
    renderTransactions();
    updateSummary();
    form.reset();
}

form.addEventListener('submit', addTransaction);
renderTransactions();
updateSummary();
