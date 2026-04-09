const cards = [
  {
    title: "Mountain Retreat",
    description:
      "Experience the serenity of the high peaks and crisp mountain air.",
    banner:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Ocean Breeze",
    description:
      "Calm turquoise waters meeting the white sands of a tropical paradise.",
    banner:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Urban Exploration",
    description:
      "Discover the vibrant energy and architecture of the modern city skyline.",
    banner:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Forest Path",
    description:
      "A journey through the ancient trees and dappled sunlight of the deep woods.",
    banner:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
  },
];
var btn = document.querySelector("#btn");
var container = document.querySelector("#container");
btn.addEventListener("click", () => {
  cards.forEach((card, idx) => {
    let divEle = document.createElement("div");
    divEle.classList.add("card");
    let imgEle, h2Ele, pEle;
    imgEle = document.createElement("img");
    imgEle.src = card.banner;
    h2Ele = document.createElement("h2");
    h2Ele.innerHTML = card.title;
    pEle = document.createElement("p");
    pEle.innerHTML = card.description;
    divEle.appendChild(imgEle);
    divEle.appendChild(h2Ele);
    divEle.appendChild(pEle);
    container.appendChild(divEle);
  });
});