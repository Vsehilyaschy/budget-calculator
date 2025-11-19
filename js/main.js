// DATA - данные программы
const budget = [];

// Поиск DOM элементов на странице
const form = document.querySelector('#form');

const type = document.querySelector('#type');
const title = document.querySelector('#title');
const value = document.querySelector('#value');

const incomesList = document.querySelector('#incomes-list');
const expensesList = document.querySelector('#expenses-list');

const budgetEl = document.querySelector('#budget');
const totalIncomeEl = document.querySelector('#total-income');
const totalExpenseEl = document.querySelector('#total-expense');
const percentsWrapper = document.querySelector('#expense-percents-wrapper');

const monthEl = document.querySelector('#month');
const yearEl = document.querySelector('#year');

// Functions - раздел с функциями

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
})

function insertTestData () {
  const testData = [
    {type: 'inc', title: 'Фриланс', value: 1500},
    {type: 'inc', title: 'Зарплата', value: 2000},
    {type: 'inc', title: 'Бизнес', value: 2000},
    {type: 'inc', title: 'Рента', value: 1000},
    {type: 'exp', title: 'Продукты', value: 300},
    {type: 'exp', title: 'Кафе', value: 200},
    {type: 'exp', title: 'Транспорт', value: 200},
    {type: 'exp', title: 'Квартира', value: 500},
  ];

  function getRandomInt (max) {
    return Math.floor(Math.random() * max);
  }

  const randomIndex = getRandomInt(testData.length);

  // Получить рандомный индекс от 0 до 7 (testData.length - 1) для массива выше
  console.log(randomIndex);
  console.log(testData[randomIndex]);

  const randomData = testData[randomIndex];

  type.value = randomData.type;
  title.value = randomData.title;
  value.value = randomData.value;
}

function clearForm () {
  form.reset();
}

function calcBudget () {
  // Считаем общий доход
  const totalIncome = budget.reduce(function (total, element) {
    if (element.type === 'inc') {
      return total + element.value;
    } else {
      return total;
    }
  }, 0);
  
  console.log('totalIncome', totalIncome);

  // Считаем общий расход
  const totalExpense = budget.reduce(function (total, element) {
    if (element.type === 'exp') {
      return total + element.value;
    } else {
      return total;
    }
  }, 0);

  console.log('totalExpense', totalExpense);

  const totalBudget = totalIncome - totalExpense;
  console.log('totalBudget', totalBudget);

  let expensePercents = 0;
  if (totalIncome > 0) {
    expensePercents = Math.round((totalExpense * 100) / totalIncome);
  }
  console.log('expensePercents', expensePercents);

  // budgetEl.innerHTML = totalBudget;
  budgetEl.innerHTML = priceFormatter.format(totalBudget);
  // totalIncomeEl.innerHTML = totalIncome;
  totalIncomeEl.innerHTML = '+ ' + priceFormatter.format(totalIncome);
  // totalExpenseEl.innerHTML = totalExpense;
  totalExpenseEl.innerHTML = '- ' + priceFormatter.format(totalExpense);

  if (expensePercents) {
    const html = `<div class="badge">${expensePercents}%</div>`;
    percentsWrapper.innerHTML = html;
  } else {
    percentsWrapper.innerHTML = '';
  }
}

function displayMonth () {
  const now = new Date();
  const year = now.getFullYear(); // 2025

  const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
    month: 'long'
  });
  const month = timeFormatter.format(now);

  console.log(year);
  console.log(month);

  monthEl.innerHTML = month;
  yearEl.innerHTML = year;
}

// Actions - действия
displayMonth ();
insertTestData ();
calcBudget ();

// Добавление записи
form.addEventListener('submit', function (event) {
    event.preventDefault();
    
    // Проверка формы на заполненность
    if (title.value.trim() === '') {
      title.classList.add('form__input--error');
      return;
    } else {
      title.classList.remove('form__input--error');
    }

    if (value.value.trim() === '' || +value.value <= 0) {
      value.classList.add('form__input--error');
      return;
    } else {
      value.classList.remove('form__input--error');
    }

    // Расчёт ID
    let id = 1;
    if (budget.length > 0) {
        // Последний элемент в массиве
        const lastElement = budget[budget.length - 1];

        // ID последнего элемента
        const lastElID = lastElement.id;

        // Сформировать новый ID = старый + 1
        id = lastElID + 1;
    }

    // Формируем запись
    const record = {
        id: id,
        type: type.value,
        title: title.value.trim(),
        value: +value.value
    }
    console.log(record);

    // Добавляем запись в данные
    budget.push(record);

    // Отображаем Доход на странице
    if (record.type === 'inc') {
        const html = `<li data-id="${record.id}" class="budget-list__item item item--income">
            <div class="item__title">${record.title}</div>
            <div class="item__right">
              <div class="item__amount">+ ${priceFormatter.format(record.value)}</div>
              <button class="item__remove">
                <img src="./img/circle-green.svg" alt="delete" />
              </button>
            </div>
          </li>`;

      incomesList.insertAdjacentHTML('afterbegin', html);
    }

    // Отображаем Расход на странице
    if (record.type === 'exp') {
      const html = `<li data-id="${record.id}" class="budget-list__item item item--expense">
            <div class="item__title">${record.title}</div>
            <div class="item__right">
              <div class="item__amount">- ${priceFormatter.format(record.value)}</div>
              <button class="item__remove">
                <img src="./img/circle-red.svg" alt="delete" />
              </button>
            </div>
          </li>`;

      expensesList.insertAdjacentHTML('afterbegin', html);
    }

    // Посчитать бюджет
    calcBudget ();

    console.log(budget);
    clearForm ();
    insertTestData ();
});

// Удаление записи
document.body.addEventListener('click', function (event) {
  // Кнопка удалить
  if (event.target.closest('button.item__remove')) {
    const recordElement = event.target.closest('li.budget-list__item');
    const id = +recordElement.dataset.id;

    const index = budget.findIndex(function (element) {
      if (id === element.id) {
        return true;
      }
    })

    // Удалить из массива
    budget.splice(index, 1);

    // Удалить со страницы
    recordElement.remove();

    // Посчитать бюджет
    calcBudget ();
  }
})