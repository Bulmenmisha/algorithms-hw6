// ДЗ 6 — Быстрая сортировка
//
// 1. Выбираем опорный элемент (pivot) — средний элемент массива.
// 2. Делим массив на элементы меньше опорного и больше опорного
//    (равные опорному держим отдельно, чтобы дубли не ломали рекурсию).
// 3. Рекурсивно сортируем обе части.
// 4. Массивы делятся, пока не останется по одному элементу.
// Сложность: в среднем O(n log n), в худшем случае O(n^2).

// Часть 1. Рекурсивный вариант
function quickSort(arr) {
  if (arr.length <= 1) {
    return arr; // базовый случай
  }
  const pivot = arr[Math.floor(arr.length / 2)]; // средний элемент

  const less = [];
  const equal = [];
  const greater = [];
  for (const x of arr) {
    if (x < pivot) less.push(x);
    else if (x > pivot) greater.push(x);
    else equal.push(x);
  }

  return [...quickSort(less), ...equal, ...quickSort(greater)];
}

// Часть 2. Итерационный вариант (сортировка на месте)
// Вместо рекурсии храним границы подмассивов, которые ещё надо отсортировать,
// в собственном стеке. Рекурсия делает то же самое через стек вызовов.

// Разбиение Хоара с опорным средним элементом:
// идём с двух концов навстречу и меняем местами пары «не на своей стороне».
function partition(arr, low, high) {
  const pivot = arr[Math.floor((low + high) / 2)];
  let i = low;
  let j = high;
  while (i <= j) {
    while (arr[i] < pivot) i++;
    while (arr[j] > pivot) j--;
    if (i <= j) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
      j--;
    }
  }
  return [i, j]; // левая часть: low..j, правая: i..high
}

function quickSortIterative(arr) {
  const stack = [[0, arr.length - 1]];

  while (stack.length > 0) {
    const [low, high] = stack.pop();
    if (low >= high) continue; // 0 или 1 элемент — уже отсортировано

    const [i, j] = partition(arr, low, high);
    // Вместо двух рекурсивных вызовов кладём обе части в стек
    stack.push([low, j]);
    stack.push([i, high]);
  }
  return arr;
}

// Тесты
const tests = {
  "пустой": [],
  "один элемент": [1],
  "одинаковые": [4, 4, 4, 4],
  "отсортирован": [1, 2, 3, 4, 5],
  "обратный порядок": [9, 8, 7, 6, 5, 4],
  "пример из урока": [2, 7, 4, 6, 5, 1, 0, 4, 2],
  "отрицательные": [3, -2, 10, -8, 0, 3, 1],
};

for (const [name, input] of Object.entries(tests)) {
  const expected = JSON.stringify([...input].sort((a, b) => a - b));
  const r1 = quickSort([...input]);
  const r2 = quickSortIterative([...input]);
  const ok = JSON.stringify(r1) === expected && JSON.stringify(r2) === expected;
  console.log(`${ok ? "OK  " : "FAIL"} ${name}: рекурсия [${r1}], итерация [${r2}]`);
}
