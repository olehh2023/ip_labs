// ==========================================
// Завдання 1: Hoisting (підняття змінних)
// ==========================================
console.log("--- Завдання 1 ---");

console.log(a); // undefined — оголошення var піднімається на початок області видимості та ініціалізується значенням undefined.
var a = 10;

// Увага: наступні рядки викличуть помилку ReferenceError і зупинять виконання скрипта, 
// якщо їх не закоментувати або не обгорнути в try...catch.
try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization (змінна знаходиться у Temporal Dead Zone).
} catch (e) {
    console.log("Помилка для b:", e.message);
}
let b = 20;

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization (const також не ініціалізується до рядка оголошення).
} catch (e) {
    console.log("Помилка для c:", e.message);
}
const c = 30;


// ==========================================
// Завдання 2: Область видимості (Scope)
// ==========================================
console.log("\n--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;   // Функціональна область видимості (доступна в межах усієї функції testScope)
        let y = 10;  // Блокова область видимості (доступна лише всередині блоку if)
        const z = 15; // Блокова область видимості (доступна лише всередині блоку if)
    }

    console.log(x); // 5 (var ігнорує блокову область видимості if)
    
    try {
        console.log(y); // ReferenceError: y is not defined (y існує тільки всередині блоку if)
    } catch (e) {
        console.log("Помилка для y:", e.message);
    }

    try {
        console.log(z); // ReferenceError: z is not defined (z існує тільки всередині блоку if)
    } catch (e) {
        console.log("Помилка для z:", e.message);
    }
}

testScope();


// ==========================================
// Завдання 3: Приведення типів
// ==========================================
console.log("\n--- Завдання 3 ---");

console.log(5 + "5");        // "55" (оператор + зі строкою виконує конкатенацію, число 5 перетворюється на рядок)
console.log("5" - 2);        // 3 (оператор - працює лише з числами, рядок "5" приводиться до числа 5)
console.log(true + false);   // 1 (логічні значення приводяться до чисел: true -> 1, false -> 0; 1 + 0 = 1)
console.log(null + 1);       // 1 (при числовому перетворенні null стає 0; 0 + 1 = 1)
console.log(undefined + 1);  // NaN (undefined приводиться до NaN; будь-яка операція з NaN дає NaN)
console.log(0 == false);     // true (нестроге порівняння приводить обидва операнди до числа: 0 == 0)
console.log(0 === false);    // false (строге порівняння перевіряє і тип, і значення: number !== boolean)


// ==========================================
// Завдання 4: Робота з const та Object.freeze()
// ==========================================
console.log("\n--- Завдання 4 ---");

// Частина 1
const person = {
    name: "John",
    age: 30
};

person.age = 31;            // Працює: const захищає посилання на об'єкт, а не його внутрішні властивості
person.city = "New York";   // Працює: додавання нової властивості дозволено
console.log(person);        // { name: "John", age: 31, city: "New York" }

try {
    // person = { name: "Alice", age: 25 }; // Не спрацює! TypeError: Assignment to constant variable (переприсвоєння константи заборонено)
} catch (e) {
    console.log("Помилка переприсвоєння:", e.message);
}

// Частина 2: Робимо об'єкт повністю незмінним
Object.freeze(person);

person.age = 40;        // Зміна існуючої властивості ігнорується (у 'use strict' викликає TypeError)
person.country = "USA"; // Додавання нової властивості ігнорується
delete person.name;     // Видалення властивості ігнорується

console.log("Після Object.freeze:", person); // { name: "John", age: 31, city: "New York" } — об'єкт залишився без змін


// ==========================================
// Завдання 5: Визначення типу даних
// ==========================================
console.log("\n--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object"