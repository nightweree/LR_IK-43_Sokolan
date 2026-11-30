// =====================================================================
// ЛАБОРАТОРНА РОБОТА №4
// Основи JavaScript у HTML-документі. Шаблонні рядки. Керування порядком
// обчислень. Масиви. Методи масивів. Функції.
// Виконав: Соколан Валерій, ІК-43, №17 у списку групи
// (непарний номер → завдання 1–6 з колонки «непарні»; варіант 7 для завдань 7 і 9)
// =====================================================================


// ---------------------------------------------------------------------
// ЗАВДАННЯ 1 (prompt(), alert())
// Збережіть введене значення (використати метод prompt()) у змінну value.
// Вивести це значення у Console, використовуючи шаблонний рядок.
// Перевірити: введене значення від'ємне? Додатнє? Дорівнює нулю?
// Відповідь вивести за допомогою alert().
// Наприклад: при введенні 80 виведе «Число додатнє».
// Підказка: при введенні значень не забудьте зробити ряд перевірок.
// ---------------------------------------------------------------------
function task1() {
  const value = prompt('Завдання 1. Введіть число:');
  console.log(`Завдання 1. Введене значення: ${value}`);

  if (value === null) {
    alert('Введення скасовано');
    return;
  }
  if (value.trim() === '') {
    alert('Ви нічого не ввели');
    return;
  }

  const number = Number(value.replace(',', '.'));

  if (Number.isNaN(number)) {
    alert(`«${value}» — це не число`);
  } else if (number > 0) {
    alert('Число додатнє');
  } else if (number < 0) {
    alert("Число від'ємне");
  } else {
    alert('Число дорівнює нулю');
  }
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 2 (prompt(), alert())
// Змінна number може набувати 4 значення: '1', '2', '3' або '4'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну result запишіть 'зима',
// якщо має значення '2' — 'весна' і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач
// введе в prompt щось інше. Значення змінної result виведіть в консоль.
// ---------------------------------------------------------------------
function task2() {
  const number = prompt('Завдання 2. Введіть номер пори року (1–4):');
  let result;

  switch (number) {
    case '1':
      result = 'зима';
      break;
    case '2':
      result = 'весна';
      break;
    case '3':
      result = 'літо';
      break;
    case '4':
      result = 'осінь';
      break;
    default:
      result = `невідоме значення «${number}» — введіть 1, 2, 3 або 4`;
  }

  console.log(`Завдання 2. number = ${number} → result = ${result}`);
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 3 (prompt(), alert())
// Є Admin та User, з відповідними паролями (об'явити, проініціалізувати).
// Написати програмний код, який запитуватиме у користувача логін
// (використати prompt) і виводить результат в консоль браузера,
// використовуючи шаблонний рядок. Після цього додайте перевірку:
//  - якщо відвідувач вводить "Admin", то prompt запитує пароль.
//    У випадку вдалої ідентифікації в alert вивести «Hello, Admin»;
//  - якщо нічого не ввели або натиснули Cancel, то вивести в alert "Cancelled";
//  - в іншому випадку вивести в alert рядок "I don't know you".
// Теж саме виконати з User.
// ---------------------------------------------------------------------
const ADMIN_LOGIN = 'Admin';
const ADMIN_PASSWORD = 'admin123';
const USER_LOGIN = 'User';
const USER_PASSWORD = 'user123';

function task3() {
  const login = prompt('Завдання 3. Введіть логін:');
  console.log(`Завдання 3. Введений логін: ${login}`);

  if (login === null || login.trim() === '') {
    alert('Cancelled');
    return;
  }

  let expectedPassword;
  if (login === ADMIN_LOGIN) {
    expectedPassword = ADMIN_PASSWORD;
  } else if (login === USER_LOGIN) {
    expectedPassword = USER_PASSWORD;
  } else {
    alert("I don't know you");
    return;
  }

  const password = prompt(`Введіть пароль для ${login}:`);

  if (password === null || password === '') {
    alert('Cancelled');
  } else if (password === expectedPassword) {
    alert(`Hello, ${login}`);
    console.log(`Завдання 3. Успішний вхід: ${login}`);
  } else {
    alert('Wrong password');
    console.log(`Завдання 3. Невірний пароль для ${login}`);
  }
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 4
// Станція з продажу ремонтних дроїдів.
// Оголоси функцію makeTransaction, яка очікує два параметри:
//  • quantity — число, що містить кількість замовлених дроїдів
//  • pricePerDroid — число, що містить вартість одного дроїда
// Напиши код функції так, щоб вона повертала рядок з повідомленням:
// "You ordered <quantity> droids worth <totalPrice> credits!"
// ---------------------------------------------------------------------
function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task4() {
  console.log('Завдання 4.');
  console.log(makeTransaction(5, 3000)); // You ordered 5 droids worth 15000 credits!
  console.log(makeTransaction(3, 1000)); // You ordered 3 droids worth 3000 credits!
  console.log(makeTransaction(10, 500)); // You ordered 10 droids worth 5000 credits!
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 5
// Функція checkForSpam(message) приймає рядок (параметр message),
// перевіряє його на вміст заборонених слів spam і sale, і повертає
// результат перевірки. Слова можуть бути в довільному регістрі (SPAM, sAlE).
//  - Якщо знайдено заборонене слово — функція повертає true
//  - Якщо заборонених слів немає — функція повертає false
// ---------------------------------------------------------------------
function checkForSpam(message) {
  const text = message.toLowerCase();
  return text.includes('spam') || text.includes('sale');
}

function task5() {
  console.log('Завдання 5.');
  console.log(checkForSpam('Latest technology news'));            // false
  console.log(checkForSpam('JavaScript weekly newsletter'));      // false
  console.log(checkForSpam('Get best sale offers now!'));         // true
  console.log(checkForSpam('Amazing SalE, only tonight!'));       // true
  console.log(checkForSpam('Trust me, this is not a spam message')); // true
  console.log(checkForSpam('[SPAM] How to earn fast money?'));    // true
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 6
// Напиши функцію filterArray(numbers, value), яка приймає масив чисел
// (numbers) та значення (value). Функція повинна повертати новий масив
// лише тих чисел із масиву numbers, які більші за значення value.
// Усередині функції:
//  - створи порожній масив, у який будеш додавати підходящі числа;
//  - використай цикл для ітерації кожного елемента масиву numbers;
//  - використовуй if усередині циклу для перевірки кожного елемента;
//  - поверни новий масив з підходящими числами.
// ---------------------------------------------------------------------
function filterArray(numbers, value) {
  const result = [];
  for (let i = 0; i < numbers.length; i += 1) {
    if (numbers[i] > value) {
      result.push(numbers[i]);
    }
  }
  return result;
}

function task6() {
  console.log('Завдання 6.');
  console.log(filterArray([1, 2, 3, 4, 5], 3));         // [4, 5]
  console.log(filterArray([12, 24, 8, 41, 76], 38));    // [41, 76]
  console.log(filterArray([12, 24, 8, 41, 76], 20));    // [24, 41, 76]
  console.log(filterArray([1, 2, 3], 10));              // []
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 7 (варіант 7)
// 1. Створити одновимірний масив. Знайти найбільший серед від'ємних та
//    найменший серед додатних елементів масиву. Застосувати функції.
// 2. Упорядкувати масив у порядку зменшення методом вибору.
//    Надрукувати вхідний та вихідний масиви. Застосувати функції.
// ---------------------------------------------------------------------
function createRandomArray(length, min = -50, max = 50) {
  const array = [];
  for (let i = 0; i < length; i += 1) {
    array.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return array;
}

function maxNegative(array) {
  let result = null;
  for (const item of array) {
    if (item < 0 && (result === null || item > result)) {
      result = item;
    }
  }
  return result; // null — якщо від'ємних немає
}

function minPositive(array) {
  let result = null;
  for (const item of array) {
    if (item > 0 && (result === null || item < result)) {
      result = item;
    }
  }
  return result; // null — якщо додатних немає
}

// Сортування вибором за зменшенням: на кожному кроці шукаємо максимум
// серед невідсортованої частини і ставимо його на поточну позицію
function selectionSortDesc(source) {
  const array = [...source]; // копія, щоб не змінювати вхідний масив
  for (let i = 0; i < array.length - 1; i += 1) {
    let maxIndex = i;
    for (let j = i + 1; j < array.length; j += 1) {
      if (array[j] > array[maxIndex]) {
        maxIndex = j;
      }
    }
    if (maxIndex !== i) {
      [array[i], array[maxIndex]] = [array[maxIndex], array[i]];
    }
  }
  return array;
}

function task7(length) {
  const size = length ?? Number(prompt('Завдання 7. Кількість елементів масиву:', '10'));
  const n = Number.isInteger(size) && size > 0 ? size : 10;

  const source = createRandomArray(n);
  console.log('Завдання 7.');
  console.log(`Вхідний масив: [${source.join(', ')}]`);
  console.log(`Найбільший серед від'ємних: ${maxNegative(source) ?? "від'ємних немає"}`);
  console.log(`Найменший серед додатних: ${minPositive(source) ?? 'додатних немає'}`);
  console.log(`Відсортований за зменшенням (метод вибору): [${selectionSortDesc(source).join(', ')}]`);
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 8
// Є двовимірний масив додатніх і від'ємних чисел (об'явити,
// проініціалізувати генератором випадкових чисел). Вивести у Console.
// Створити два масиви: масив додатніх чисел і масив від'ємних чисел.
// Третій елемент у додатньому масиві замінити на від'ємне значення,
// яке буде введено за допомогою prompt. Вивести у Console.
// Зберегти перший і останній елементи масиву в окремі змінні.
// Вставити 25 після другого елемента масиву.
// ---------------------------------------------------------------------
function task8(negativeValue) {
  const rows = 3;
  const cols = 4;
  const matrix = [];
  for (let i = 0; i < rows; i += 1) {
    matrix.push(createRandomArray(cols, -20, 20));
  }
  console.log('Завдання 8. Двовимірний масив:');
  console.table(matrix);
  console.log(JSON.stringify(matrix));

  const positive = [];
  const negative = [];
  for (const row of matrix) {
    for (const item of row) {
      if (item > 0) positive.push(item);
      if (item < 0) negative.push(item);
    }
  }
  console.log(`Додатні: [${positive.join(', ')}]`);
  console.log(`Від'ємні: [${negative.join(', ')}]`);

  let input = negativeValue ?? prompt("Завдання 8. Введіть від'ємне число:", '-7');
  input = Number(input);
  if (!(input < 0)) {
    console.log("Введено не від'ємне число — використано -1");
    input = -1;
  }
  if (positive.length >= 3) {
    positive[2] = input;
  } else {
    positive.push(input);
  }
  console.log(`Додатній масив після заміни 3-го елемента: [${positive.join(', ')}]`);

  const first = positive[0];
  const last = positive[positive.length - 1];
  console.log(`Перший елемент: ${first}, останній елемент: ${last}`);

  positive.splice(2, 0, 25); // вставка 25 після другого елемента
  console.log(`Після вставки 25 після другого елемента: [${positive.join(', ')}]`);
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 9 (варіант 7): Гістограма
// Реалізувати можливість уведення довільної кількості чисел у елементи
// форми та побудови нормалізованої за максимальним числом гістограми
// значень цих полів.
// ---------------------------------------------------------------------
function initHistogram() {
  const fields = document.getElementById('hist-fields');
  const addBtn = document.getElementById('hist-add');
  const buildBtn = document.getElementById('hist-build');
  const chart = document.getElementById('hist-chart');
  const note = document.getElementById('hist-note');
  if (!fields) return;

  const addField = (value = '') => {
    const row = document.createElement('div');
    row.className = 'hist-row';
    row.innerHTML = `
      <input type="number" step="any" min="0" placeholder="Число" value="${value}">
      <button type="button" class="hist-remove" title="Видалити поле">✕</button>`;
    row.querySelector('.hist-remove').addEventListener('click', () => row.remove());
    fields.append(row);
  };

  [12, 30, 7, 22, 15].forEach(addField);
  addBtn.addEventListener('click', () => addField());

  buildBtn.addEventListener('click', () => {
    const values = [...fields.querySelectorAll('input')]
      .map((input) => input.value.trim())
      .filter((v) => v !== '')
      .map(Number);

    if (values.length === 0 || values.some((v) => Number.isNaN(v) || v < 0)) {
      note.textContent = 'Введіть хоча б одне невід\'ємне число у кожне заповнене поле';
      chart.innerHTML = '';
      return;
    }

    const max = Math.max(...values);
    note.textContent = `Нормалізація за максимумом: ${max}. Висота стовпця = значення / ${max} × 100%`;
    chart.innerHTML = '';

    values.forEach((value, index) => {
      const percent = max === 0 ? 0 : (value / max) * 100;
      const bar = document.createElement('div');
      bar.className = 'hist-bar';
      bar.style.setProperty('--h', `${percent}%`);
      bar.innerHTML = `<span class="hist-value">${value}</span><span class="hist-label">${index + 1}</span>`;
      bar.title = `Поле ${index + 1}: ${value} (${percent.toFixed(1)}%)`;
      chart.append(bar);
    });
    console.log(`Завдання 9. Значення: [${values.join(', ')}], max = ${max}`);
    console.log(`Нормалізовані: [${values.map((v) => (max ? v / max : 0).toFixed(2)).join(', ')}]`);
  });

  buildBtn.click();
}


// Завдання без prompt виконуються одразу після завантаження сторінки,
// завдання з prompt — після натискання відповідної кнопки на сторінці
task4();
task5();
task6();
initHistogram();
