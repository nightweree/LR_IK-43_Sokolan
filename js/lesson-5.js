// =====================================================================
// ЛАБОРАТОРНА РОБОТА №5
// Об'єкт. Методи об'єкта. Масив об'єктів. Деструктуризація об'єктів.
// Callback. Стрілочні функції. Стрілочні функції як колбеки.
// Перебираючі методи масиву.
// Виконав: Соколан Валерій, ІК-43, №17 у списку → варіант 7
// Варіант 7: Об'єкт 7,10 | Методи об'єкта 1,7 | Масив об'єктів 3,7 |
//            Деструктуризація 2,7,9 | Callback 4,7 | Стрілочні функції 3,7 |
//            Стрілочні функції як колбеки 1,7,9 | Перебираючі методи 2,7,10
// =====================================================================


// =====================================================================
// 1. Підтема «Об'єкт»
// =====================================================================

// Завдання 7. Видалення властивостей об'єкта
// Створіть об'єкт laptop із властивостями brand, model, processor, ram, price.
// Видаліть властивості processor та ram за допомогою оператора delete.
// Виведіть об'єкт до та після видалення властивостей.
function objectTask7() {
  console.log("--- Об'єкт. Завдання 7 ---");
  const laptop = {
    brand: 'Lenovo',
    model: 'IdeaPad 5',
    processor: 'Ryzen 5 7530U',
    ram: '16 GB',
    price: 27999,
  };
  console.log('До видалення:', JSON.stringify(laptop));
  delete laptop.processor;
  delete laptop.ram;
  console.log('Після видалення:', JSON.stringify(laptop));
}

// Завдання 10. Перевірка наявності властивостей
// Створіть об'єкт student із властивостями name, age, group, email.
// Перевірте, чи містить об'єкт властивості email та phone, використовуючи
// оператор in. Виведіть результати перевірки у консоль.
function objectTask10() {
  console.log("--- Об'єкт. Завдання 10 ---");
  const student = {
    name: 'Валерій',
    age: 19,
    group: 'ІК-43',
    email: 'sokolan.valerii_ik43@edu.kpi.ua',
  };
  console.log(`'email' in student → ${'email' in student}`);
  console.log(`'phone' in student → ${'phone' in student}`);
}


// =====================================================================
// 2. Підтема «Методи об'єкта»
// =====================================================================

// Завдання 1. Отримання ключів об'єкта
// Створіть об'єкт student із властивостями name, age, specialty, course, group.
// Використовуючи метод Object.keys(), отримайте масив назв усіх властивостей
// об'єкта. Виведіть отриманий масив у консоль.
function methodsTask1() {
  console.log("--- Методи об'єкта. Завдання 1 ---");
  const student = {
    name: 'Валерій',
    age: 19,
    specialty: 'Інформаційні системи та технології',
    course: 3,
    group: 'ІК-43',
  };
  const keys = Object.keys(student);
  console.log('Object.keys(student):', JSON.stringify(keys));
}

// Завдання 7. Об'єднання об'єктів
// Створіть два об'єкти: user (ім'я, прізвище, вік) та contacts (email, телефон,
// місто). Використовуючи метод Object.assign(), об'єднайте їхні властивості
// в один об'єкт userProfile. Виведіть результат у консоль.
function methodsTask7() {
  console.log("--- Методи об'єкта. Завдання 7 ---");
  const user = { firstName: 'Валерій', lastName: 'Соколан', age: 19 };
  const contacts = { email: 'valerii@example.com', phone: '+380 00 000 00 00', city: 'Київ' };
  const userProfile = Object.assign({}, user, contacts);
  console.log('userProfile:', JSON.stringify(userProfile));
}


// =====================================================================
// 3. Підтема «Масив об'єктів»
// =====================================================================

// Завдання 3. Отримання першого та останнього елементів
// Створіть масив об'єктів books, у якому зберігається інформація про п'ять
// книг. Виведіть у консоль назву першої та останньої книги, використовуючи
// індекси масиву.
function arrayTask3() {
  console.log("--- Масив об'єктів. Завдання 3 ---");
  const books = [
    { title: 'Кобзар', author: 'Тарас Шевченко' },
    { title: 'Тигролови', author: 'Іван Багряний' },
    { title: 'Місто', author: 'Валер\'ян Підмогильний' },
    { title: 'Intermezzo', author: 'Михайло Коцюбинський' },
    { title: 'Чорна рада', author: 'Пантелеймон Куліш' },
  ];
  console.log(`Перша книга: ${books[0].title}`);
  console.log(`Остання книга: ${books[books.length - 1].title}`);
}

// Завдання 7. Видалення об'єкта за ідентифікатором
// Створіть масив товарів із властивостями id, name, price. За допомогою циклу
// знайдіть індекс товару з указаним id. Видаліть відповідний об'єкт за
// допомогою методу splice(). Виведіть оновлений масив.
function arrayTask7(idToRemove = 2) {
  console.log("--- Масив об'єктів. Завдання 7 ---");
  const products = [
    { id: 1, name: 'Еспресо', price: 45 },
    { id: 2, name: 'Капучино', price: 60 },
    { id: 3, name: 'Лате', price: 65 },
    { id: 4, name: 'Матча', price: 80 },
  ];
  let index = -1;
  for (let i = 0; i < products.length; i += 1) {
    if (products[i].id === idToRemove) {
      index = i;
      break;
    }
  }
  if (index !== -1) {
    products.splice(index, 1);
    console.log(`Товар з id=${idToRemove} видалено (індекс ${index})`);
  } else {
    console.log(`Товар з id=${idToRemove} не знайдено`);
  }
  console.log('Оновлений масив:', JSON.stringify(products));
}


// =====================================================================
// 4. Підтема «Деструктуризація об'єктів»
// =====================================================================

// Завдання 2. Перейменування змінних під час деструктуризації
// Створіть об'єкт user із властивостями name, email, phone. Виконайте
// деструктуризацію, перейменувавши name на userName, а email на userEmail.
// Виведіть отримані значення.
function destructTask2() {
  console.log('--- Деструктуризація. Завдання 2 ---');
  const user = { name: 'Валерій', email: 'valerii@example.com', phone: '+380 00 000 00 00' };
  const { name: userName, email: userEmail } = user;
  console.log(`userName: ${userName}`);
  console.log(`userEmail: ${userEmail}`);
}

// Завдання 7. Деструктуризація параметрів функції
// Створіть функцію showStudent(), яка приймає об'єкт студента як параметр.
// Використайте деструктуризацію безпосередньо в параметрах функції для
// отримання властивостей name, age, group. Функція повинна виводити
// інформацію про студента.
function showStudent({ name, age, group }) {
  console.log(`Студент: ${name}, вік: ${age}, група: ${group}`);
}

function destructTask7() {
  console.log('--- Деструктуризація. Завдання 7 ---');
  showStudent({ name: 'Валерій', age: 19, group: 'ІК-43', course: 3 });
  showStudent({ name: 'Олена', age: 20, group: 'ІК-41' });
}

// Завдання 9. Деструктуризація вкладених властивостей із перейменуванням
// Створіть об'єкт company, який містить назву компанії та вкладений об'єкт
// director із властивостями firstName, lastName, position. Використовуючи
// деструктуризацію, отримайте назву компанії та перейменуйте firstName на
// directorName. Виведіть отримані значення.
function destructTask9() {
  console.log('--- Деструктуризація. Завдання 9 ---');
  const company = {
    title: 'Aroma Coffee LLC',
    director: { firstName: 'Ірина', lastName: 'Коваль', position: 'CEO' },
  };
  const { title, director: { firstName: directorName } } = company;
  console.log(`Компанія: ${title}`);
  console.log(`Директор (directorName): ${directorName}`);
}


// =====================================================================
// 5. Підтема «Callback (функції зворотного виклику)»
// =====================================================================

// Завдання 4. Перевірка віку користувача
// Створіть функцію checkAge(), яка приймає вік користувача та дві функції
// зворотного виклику: onSuccess та onError. Якщо вік не менше 18 років,
// викличте onSuccess; інакше — onError. Перевірте роботу для різних значень.
function checkAge(age, onSuccess, onError) {
  if (age >= 18) {
    onSuccess(age);
  } else {
    onError(age);
  }
}

function accessGranted(age) {
  console.log(`Вік ${age}: доступ дозволено`);
}

function accessDenied(age) {
  console.log(`Вік ${age}: доступ заборонено (менше 18)`);
}

function callbackTask4() {
  console.log('--- Callback. Завдання 4 ---');
  [25, 18, 16].forEach((age) => checkAge(age, accessGranted, accessDenied));
}

// Завдання 7. Відкладене виконання повідомлення
// Створіть функцію showMessage(), яка приймає текст повідомлення та функцію
// зворотного виклику. Використовуючи setTimeout(), організуйте виклик
// callback через 3 секунди. Передайте функцію, яка виводить повідомлення в консоль.
function showMessage(text, callback) {
  console.log('--- Callback. Завдання 7 --- (повідомлення з\'явиться через 3 с)');
  setTimeout(() => callback(text), 3000);
}

function printMessage(text) {
  console.log(`Callback. Завдання 7: ${text}`);
}


// =====================================================================
// 6. Підтема «Стрілочні функції»
// =====================================================================

// Завдання 3. Перевірка парності числа
// Створіть стрілочну функцію isEven, яка приймає число та повертає true,
// якщо число парне, і false, якщо непарне. Перевірте для п'яти різних чисел.
const isEven = (number) => number % 2 === 0;

function arrowTask3() {
  console.log('--- Стрілочні функції. Завдання 3 ---');
  [4, 7, 0, 15, 22].forEach((n) => console.log(`isEven(${n}) → ${isEven(n)}`));
}

// Завдання 7. Використання параметрів за замовчуванням
// Створіть стрілочну функцію createGreeting, яка приймає ім'я користувача.
// Якщо аргумент не передано, функція повинна використовувати ім'я "Гість".
// Функція повертає привітання з ім'ям користувача.
const createGreeting = (name = 'Гість') => `Привіт, ${name}!`;

function arrowTask7() {
  console.log('--- Стрілочні функції. Завдання 7 ---');
  console.log(createGreeting('Валерій'));
  console.log(createGreeting());
}


// =====================================================================
// 7. Підтема «Стрілочні функції як колбеки»
// =====================================================================

// Завдання 1. Стрілочна функція як callback
// Створіть функцію processNumber(), яка приймає число та функцію зворотного
// виклику. Викличте processNumber(), передавши стрілочну функцію, яка множить
// отримане число на 5. Виведіть результат у консоль.
function processNumber(number, callback) {
  return callback(number);
}

function arrowCbTask1() {
  console.log('--- Стрілочні як колбеки. Завдання 1 ---');
  const result = processNumber(8, (n) => n * 5);
  console.log(`processNumber(8, n => n * 5) → ${result}`);
}

// Завдання 7. Обробка елементів масиву за допомогою callback
// Створіть функцію processNumbers(), яка приймає масив чисел та функцію
// зворотного виклику. Переберіть масив циклом for...of і передайте кожне
// число в callback. Використайте стрілочну функцію для обчислення куба числа.
function processNumbers(numbers, callback) {
  for (const number of numbers) {
    callback(number);
  }
}

function arrowCbTask7() {
  console.log('--- Стрілочні як колбеки. Завдання 7 ---');
  processNumbers([1, 2, 3, 4, 5], (n) => console.log(`${n}³ = ${n ** 3}`));
}

// Завдання 9. Використання стрілочної функції з Promise
// Створіть об'єкт Promise, який повертає повідомлення "Дані успішно завантажено".
// За допомогою методу .then() та стрілочної функції отримайте результат
// виконання Promise і виведіть його в консоль. Додайте обробку помилки .catch().
function arrowCbTask9(shouldFail = false) {
  console.log('--- Стрілочні як колбеки. Завдання 9 ---');
  const loadData = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Помилка завантаження даних'));
      } else {
        resolve('Дані успішно завантажено');
      }
    }, 1000);
  });

  loadData
    .then((message) => console.log(`Promise.then: ${message}`))
    .catch((error) => console.log(`Promise.catch: ${error.message}`));
}


// =====================================================================
// 8. Підтема «Перебираючі методи масиву»
// =====================================================================

// Завдання 2. Формування нового масиву за допомогою map()
// Створіть масив об'єктів products із властивостями name та price. За
// допомогою методу map() створіть новий масив, у якому ціна кожного товару
// збільшена на 20%. Виведіть початковий та новий масиви.
function iterTask2() {
  console.log('--- Перебираючі методи. Завдання 2 ---');
  const products = [
    { name: 'Еспресо', price: 45 },
    { name: 'Капучино', price: 60 },
    { name: 'Лате', price: 65 },
  ];
  const updated = products.map((product) => ({
    ...product,
    price: Math.round(product.price * 1.2 * 100) / 100,
  }));
  console.log('Початковий:', JSON.stringify(products));
  console.log('Ціна +20%:', JSON.stringify(updated));
}

// Завдання 7. Перевірка всіх елементів за допомогою every()
// Створіть масив об'єктів students, кожен із яких містить властивості name та
// grade. Використовуючи метод every(), перевірте, чи всі студенти отримали
// оцінку не менше 60 балів.
function iterTask7() {
  console.log('--- Перебираючі методи. Завдання 7 ---');
  const students = [
    { name: 'Олена', grade: 95 },
    { name: 'Андрій', grade: 72 },
    { name: 'Марія', grade: 88 },
    { name: 'Іван', grade: 58 },
  ];
  const allPassed = students.every((student) => student.grade >= 60);
  console.log(`Усі студенти мають ≥ 60 балів: ${allPassed}`);
  const withoutIvan = students.filter((s) => s.name !== 'Іван');
  console.log(`Без Івана: ${withoutIvan.every((s) => s.grade >= 60)}`);
}

// Завдання 10. Комплексне опрацювання масиву об'єктів
// Створіть масив об'єктів products (id, name, category, price, quantity).
// 1. За допомогою filter() відберіть товари вибраної категорії.
// 2. За допомогою map() створіть масив об'єктів, у яких залиште назву товару
//    та його ціну зі знижкою 10%.
// 3. За допомогою reduce() обчисліть загальну вартість відібраних товарів з
//    урахуванням кількості одиниць.
// 4. Виведіть отриманий масив та загальну вартість у консоль.
function iterTask10(category = 'кава') {
  console.log('--- Перебираючі методи. Завдання 10 ---');
  const products = [
    { id: 1, name: 'Еспресо', category: 'кава', price: 45, quantity: 10 },
    { id: 2, name: 'Капучино', category: 'кава', price: 60, quantity: 8 },
    { id: 3, name: 'Матча', category: 'чай', price: 80, quantity: 5 },
    { id: 4, name: 'Круасан', category: 'випічка', price: 55, quantity: 12 },
    { id: 5, name: 'Лате', category: 'кава', price: 65, quantity: 6 },
  ];

  const selected = products.filter((p) => p.category === category);
  const discounted = selected.map(({ name, price }) => ({ name, price: +(price * 0.9).toFixed(2) }));
  const total = selected.reduce((sum, p) => sum + p.price * 0.9 * p.quantity, 0);

  console.log(`Категорія «${category}», ціни зі знижкою 10%:`, JSON.stringify(discounted));
  console.log(`Загальна вартість відібраних товарів: ${total.toFixed(2)} грн`);
}


// ---------------------------------------------------------------------
// Запуск усіх завдань ЛР №5
// ---------------------------------------------------------------------
function runLesson5() {
  objectTask7();
  objectTask10();
  methodsTask1();
  methodsTask7();
  arrayTask3();
  arrayTask7();
  destructTask2();
  destructTask7();
  destructTask9();
  callbackTask4();
  arrowTask3();
  arrowTask7();
  arrowCbTask1();
  arrowCbTask7();
  iterTask2();
  iterTask7();
  iterTask10();
  // асинхронні завдання — результат з'явиться пізніше
  arrowCbTask9();
  showMessage('JavaScript — цікаво! (виведено через 3 секунди)', printMessage);
}

runLesson5();
