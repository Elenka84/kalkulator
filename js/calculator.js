(function () {
  'use strict';

  const STORAGE_KEY = 'familyBudgetData';

  function getNumberValue(id) {
    const element = document.getElementById(id);
    const value = parseFloat(element.value);
    return isNaN(value) ? 0 : value;
  }

  function formatCurrency(value) {
    return value.toLocaleString('ru-RU') + ' ₽';
  }

  window.calculateBudget = function calculateBudget() {
    const salary1 = getNumberValue('salary1');
    const salary2 = getNumberValue('salary2');
    const extraIncome = getNumberValue('extraIncome');
    const otherIncome = getNumberValue('otherIncome');

    const totalIncome = salary1 + salary2 + extraIncome + otherIncome;

    const housing = getNumberValue('housing');
    const utilities = getNumberValue('utilities');
    const food = getNumberValue('food');
    const transport = getNumberValue('transport');
    const kids = getNumberValue('kids');
    const health = getNumberValue('health');
    const loans = getNumberValue('loans');
    const entertainment = getNumberValue('entertainment');
    const shopping = getNumberValue('shopping');
    const otherExpenses = getNumberValue('otherExpenses');

    const totalExpenses =
      housing +
      utilities +
      food +
      transport +
      kids +
      health +
      loans +
      entertainment +
      shopping +
      otherExpenses;

    const balance = totalIncome - totalExpenses;
    const expensePercent =
      totalIncome > 0 ? ((totalExpenses / totalIncome) * 100).toFixed(1) : 0;

    document.getElementById('totalIncome').textContent = formatCurrency(totalIncome);
    document.getElementById('totalExpenses').textContent = formatCurrency(totalExpenses);

    const balanceElement = document.getElementById('balance');
    balanceElement.textContent = formatCurrency(balance);

    balanceElement.classList.remove('positive', 'negative');
    if (balance >= 0) {
      balanceElement.classList.add('positive');
    } else {
      balanceElement.classList.add('negative');
    }

    document.getElementById('expensePercent').textContent = expensePercent + '%';
  };

  window.saveData = function saveData() {
    const data = {
      salary1: document.getElementById('salary1').value,
      salary2: document.getElementById('salary2').value,
      extraIncome: document.getElementById('extraIncome').value,
      otherIncome: document.getElementById('otherIncome').value,
      incomeNote: document.getElementById('incomeNote').value,

      housing: document.getElementById('housing').value,
      utilities: document.getElementById('utilities').value,
      food: document.getElementById('food').value,
      transport: document.getElementById('transport').value,
      kids: document.getElementById('kids').value,
      health: document.getElementById('health').value,
      loans: document.getElementById('loans').value,
      entertainment: document.getElementById('entertainment').value,
      shopping: document.getElementById('shopping').value,
      otherExpenses: document.getElementById('otherExpenses').value
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    alert('Данные сохранены!');
  };

  function loadData() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return;
    }

    const data = JSON.parse(savedData);

    document.getElementById('salary1').value = data.salary1 || '';
    document.getElementById('salary2').value = data.salary2 || '';
    document.getElementById('extraIncome').value = data.extraIncome || '';
    document.getElementById('otherIncome').value = data.otherIncome || '';
    document.getElementById('incomeNote').value = data.incomeNote || '';

    document.getElementById('housing').value = data.housing || '';
    document.getElementById('utilities').value = data.utilities || '';
    document.getElementById('food').value = data.food || '';
    document.getElementById('transport').value = data.transport || '';
    document.getElementById('kids').value = data.kids || '';
    document.getElementById('health').value = data.health || '';
    document.getElementById('loans').value = data.loans || '';
    document.getElementById('entertainment').value = data.entertainment || '';
    document.getElementById('shopping').value = data.shopping || '';
    document.getElementById('otherExpenses').value = data.otherExpenses || '';

    window.calculateBudget();
  }

  window.clearData = function clearData() {
    const confirmed = confirm('Вы точно хотите очистить все данные?');

    if (!confirmed) {
      return;
    }

    const ids = [
      'salary1',
      'salary2',
      'extraIncome',
      'otherIncome',
      'incomeNote',
      'housing',
      'utilities',
      'food',
      'transport',
      'kids',
      'health',
      'loans',
      'entertainment',
      'shopping',
      'otherExpenses'
    ];

    ids.forEach(function (id) {
      document.getElementById(id).value = '';
    });

    localStorage.removeItem(STORAGE_KEY);

    document.getElementById('totalIncome').textContent = '0 ₽';
    document.getElementById('totalExpenses').textContent = '0 ₽';

    const balanceElement = document.getElementById('balance');
    balanceElement.textContent = '0 ₽';
    balanceElement.classList.remove('positive', 'negative');

    document.getElementById('expensePercent').textContent = '0%';
  };

  function enableAutoCalculation() {
    const inputs = document.querySelectorAll('input');

    inputs.forEach(function (input) {
      input.addEventListener('input', window.calculateBudget);
    });
  }

  window.addEventListener('DOMContentLoaded', function () {
    enableAutoCalculation();
    loadData();
  });
})();
