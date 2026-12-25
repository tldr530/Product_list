const products = [
  { name: "Дэвтэр", price: 2500 },
  { name: "Бал", price: 800 },
  { name: "Харандаа", price: 500 },
  { name: "Баллуур", price: 300 },
  { name: "Шугам", price: 1200 },
  { name: "Будаг", price: 6000 },
];

const count = document.querySelector("#count");
const cards = document.querySelector(".cardsContainer");
const total = document.querySelector(".total");

let number = 0;
let total = 0;

for (product of products) {
  number += 1;
  count.textContent = number;

  const card = document.createElement("div");
  card.className = "card";
  cards.appendChild(card);

  const item = document.createElement("p");
  item.textContent = product.name;
  item.className = "product";
  card.appendChild(item);

  const amount = document.createElement("p");
  amount.textContent = product.price;
  amount.className = "amount";
  card.appendChild(amount);

  const totalAmount = document.createElement("p");
  totalAmount.id = "amount";
  total += product.price;
  totalAmount.textContent = total;
}
