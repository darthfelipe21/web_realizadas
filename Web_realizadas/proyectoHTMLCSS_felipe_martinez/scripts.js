$(document).ready(function () {
    // Inicializar balanceGeneral, depositoGeneral y retiroGeneral desde localStorage
    let balanceGeneral = parseFloat(localStorage.getItem("balanceGeneral")) || 0;
    let depositoGeneral = parseFloat(localStorage.getItem("depositoGeneral")) || 0;
    let retiroGeneral = parseFloat(localStorage.getItem("retiroGeneral")) || 0;

    // Restaurar transacciones desde localStorage
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    let totalAmount = transactions.reduce((total, transaction) => total + transaction.amount, 0);

    function addTransactionRow(transaction) {
        let newRow = '<tr>' +
            '<td>' + transaction.date + '</td>' +
            '<td>' + transaction.type + '</td>' +
            '<td>' + transaction.description + '</td>' +
            '<td>' + transaction.amount.toFixed(2) + '</td>' +
            '<td>' + transaction.category + '</td>' +
            '<td>' + transaction.status + '</td>' +
            '<td><button>Editar</button></td>' +
            '</tr>';

        $('#transaction-table tbody').append(newRow);

        // Actualizar el total del monto
        totalAmount += transaction.amount;
        $('#total-amount').text('Total: ' + totalAmount.toFixed(2));
    }

    function updateLocalStorage() {
        // Guardar balanceGeneral, depositoGeneral, retiroGeneral y transacciones en localStorage
        localStorage.setItem("balanceGeneral", balanceGeneral);
        localStorage.setItem("depositoGeneral", depositoGeneral);
        localStorage.setItem("retiroGeneral", retiroGeneral);
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }

        // Restaurar transacciones en la tabla al cargar la página
        transactions.forEach(transaction => {
            addTransactionRow(transaction);
        });

    // Función para manejar el depósito
    $('#deposit-form').submit(function (event) {
        event.preventDefault(); // Evita el envío del formulario por defecto

        let depositAmount = parseFloat($('#deposit-amount').val());
        if (!isNaN(depositAmount) && depositAmount > 0) {
            let depositTransaction = {
                date: getCurrentDate(),
                type: 'Depósito',
                description: 'Depósito realizado',
                amount: depositAmount,
                category: 'Ingreso',
                status: 'Completado'
            };
            transactions.push(depositTransaction); // Agregar transacción al array
            addTransactionRow(depositTransaction); // Agregar fila a la tabla
            balanceGeneral += depositAmount; // Actualizar el balance general
            depositoGeneral += depositAmount;
            updateBalanceDisplay(); // Actualizar la visualización del balance general
            updateLocalStorage(); // Actualizar localStorage
            $('#deposit-amount').val(''); // Limpiar el campo de monto
            alert('Depósito completado');
        } else {
            alert('Monto ingresado es inválido');
        }
    });

    // Función para manejar el retiro
    $('#withdraw-form').submit(function (event) {
        event.preventDefault(); // Evita el envío del formulario por defecto

        let withdrawAmount = parseFloat($('#withdraw-amount').val());
        if (!isNaN(withdrawAmount) && withdrawAmount > 0 && withdrawAmount <= balanceGeneral) {
            let withdrawTransaction = {
                date: getCurrentDate(),
                type: 'Retiro',
                description: 'Retiro realizado',
                amount: withdrawAmount,
                category: 'Gasto',
                status: 'Completado'
            };
            transactions.push(withdrawTransaction); // Agregar transacción al array
            addTransactionRow(withdrawTransaction); // Agregar fila a la tabla
            balanceGeneral -= withdrawAmount; // Actualizar el balance general
            retiroGeneral += withdrawAmount;
            updateBalanceDisplay(); // Actualizar la visualización del balance general
            updateLocalStorage(); // Actualizar localStorage
            $('#withdraw-amount').val(''); // Limpiar el campo de monto
            alert('Retiro completado');
        } else {
            alert('Monto ingresado es inválido o mayor al saldo disponible');
        }
    });

    // Función auxiliar para obtener la fecha actual en el formato YYYY-MM-DD
    function getCurrentDate() {
        let now = new Date();
        let year = now.getFullYear();
        let month = ('0' + (now.getMonth() + 1)).slice(-2);
        let day = ('0' + now.getDate()).slice(-2);
        return year + '-' + month + '-' + day;
    }

    // Función para actualizar la visualización del balance general
    function updateBalanceDisplay() {
        $('.card1 p').text("Monto disponible: $" + balanceGeneral.toFixed(2));
        $('.amount-value').text(balanceGeneral.toFixed(2));
        $('.amount-value-d').text(depositoGeneral.toFixed(2));
        $('.amount-value-r').text("-" + retiroGeneral.toFixed(2));
    }

    // Llama a esta función después de cargar la página
    updateBalanceDisplay();
});

