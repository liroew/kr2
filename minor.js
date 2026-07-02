// Задание 3. Деструктуризация, spread, rest
const user = {
  id: 1,
  username: "coder_01",
  address: { city: "Бишкек", street: "Чуй 120" },
};
const {
  username,
  address: { city },
  country = "Кыргызстан",
} = user;
console.log(username, city, country);

const average = (...numbers) => {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
};
console.log(average(2, 4, 6));

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

console.log([0, ...arr1, ...arr2]);

const userCopy = {
  ...user,
  username: "new_user",
};

console.log(userCopy.username);
console.log(user.username);

const settings = { theme: "dark", fontSize: 16, notifications: true };

const formatted = JSON.stringify(settings);
console.log(formatted);
const unformatted = JSON.parse(formatted);
console.log(unformatted.theme);

localStorage.setItem("settings", JSON.stringify(settings));
const object = JSON.parse(localStorage.getItem("settings"));
console.log(object.fontSize);
