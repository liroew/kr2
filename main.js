//Задание 1. Функции

const multiplyArrow = (a, b) => {
  return a * b;
};
const isEven = (number) => {
  if (number % 2 === 0) return true;
  else return false;
};
console.log(multiplyArrow(5, 7));
console.log(isEven(6));
console.log(isEven(9));

const countVowels = (str) => {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "a" || str[i] === "A") {
      count++;
    } else if (str[i] === "o" || str[i] === "O") {
      count++;
    } else if (str[i] === "u" || str[i] === "U") {
      count++;
    } else if (str[i] === "i" || str[i] === "I") {
      count++;
    } else if (str[i] === "e" || str[i] === "E") {
      count++;
    }
  }
  return count;
};
console.log(countVowels("hello"));
console.log(countVowels("JavaScript"));
console.log(countVowels("GEEKS"));
console.log(countVowels("sky"));

const reverseString = (str) => {
  let reverse = "";

  for (let i = 0; i < str.length; i++) {
    reverse = str[i] + reverse;
  }
  return reverse;
};

console.log(reverseString("hello"));
console.log(reverseString("JavaScript"));

const factorial = (n) => {
  let f = 1;
  for (i = 1; i <= n; i++) {
    f *= i;
  }
  return f;
};
console.log(factorial(5));

const sumTo = (n) => {
  let sum = 0;
  for (i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};
console.log(sumTo(5));

const createProduct = (name, price) => {
  return {
    name: name,
    price: price,
    currency: "com",
  };
};
console.log(createProduct("milk", "60"));

// Задание 2. Методы перебора массивов

const products = [
  { name: "Ноутбук", price: 45000, inStock: true },
  { name: "Мышь", price: 800, inStock: false },
  { name: "Клавиатура", price: 2500, inStock: true },
  { name: "Монитор", price: 15000, inStock: true },
  { name: "Наушники", price: 3200, inStock: false },
];

const mapped = products.map((element) => {
  return element.name;
});
console.log(mapped);

const filtered = products.filter((element) => {
  return element.inStock === true;
});
console.log(filtered);
console.log(
  products.find((element) => {
    return element.price > 10000;
  }),
);
const priceSum = products.reduce((previous, element) => {
  return previous + element.price;
}, 0);
console.log(priceSum);

console.log(
  products.some((element) => {
    return element.price < 1000;
  }),
);

const mappedArray = products.map((element) => {
  return {
    name: element.name,
    price: element.price,
  };
});
console.log(mappedArray);

console.log(
  products.every((element) => {
    return element.price < 500;
  }),
);
console.log(
  products.findIndex((element) => {
    return element.name === "Монитор";
  }),
);
const sorted = products.sort((a, b) => {
  return a.price - b.price;
});
console.log(sorted);

const filteredArray = products.filter((element) => {
  return products.length;
});
console.log(filteredArray);

const inStockProducts = products.filter((element) => {
  return element.inStock === true;
});
const inStockCount = inStockProducts.length;

console.log(inStockCount);

const mappedArray2 = products.map((element) => {
  return element.name + " - " + element.price + " com";
});
console.log(mappedArray2);

const mostExpensive = products.reduce((max, current) => {
  if (current.price > max.price) {
    return current;
  } else {
    return max;
  }
});
console.log(mostExpensive);

const total = inStockProducts.reduce((sum, product) => {
  return sum + product.price;
}, 0);
console.log(total);

const mappedArray3 = products.map((element) => {
  return {
    name: element.name,
    price: element.price * 0.9,
    inStock: element.inStock,
  };
});
console.log(mappedArray3);

console.log(
  products.some((element) => {
    return element.name === "Клавиатура";
  }),
);

const students = [
  { name: "Айгуль", grade: 85, active: true },
  { name: "Бек", grade: 42, active: false },
  { name: "Дана", grade: 91, active: true },
  { name: "Эрлан", grade: 67, active: true },
  { name: "Мария", grade: 38, active: false },
];
console.log(
  students.map((student) => {
    return student.name;
  }),
);
console.log(
  students.filter((student) => {
    return student.grade > 60;
  }),
);
console.log(
  students.find((student) => {
    return student.grade < 50;
  }),
);
console.log(
  students.reduce((sum, student) => {
    return sum + student.grade;
  }, 0) / students.length,
);
console.log(
  students.some((student) => {
    return student.active === false;
  }),
);
console.log(
  students.every((student) => {
    return student.grade > 30;
  }),
);
console.log(
  students.map((student) => {
    return student.name + ": " + student.grade + " баллов";
  }),
);
console.log(
  students.filter((student) => {
    return student.active;
  }).length,
);
console.log(
  students.reduce((max, student) => {
    if (student.grade > max.grade) {
      return student;
    } else {
      return max;
    }
  }),
);
console.log(
  students
    .filter((student) => {
      return student.active;
    })
    .map((student) => {
      return student.name;
    }),
);
