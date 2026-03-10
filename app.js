let gridItems = [];
const nextBtn = document.querySelector("#nextBtn");

nextBtn.addEventListener("click", nextHandler);

document.querySelectorAll("*").forEach((el) => {
  if (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth) {
    console.log(el);
  }
});

backgroundImages = [
  `url("assets/predator2.jpg")`,
  `url("assets/fight_club.jpg")`,
  `url("assets/shelter.jpg")`,
  `url("assets/pose.jpg")`,
];
let index = 0;
let backgroundImage = backgroundImages[index];
console.log(backgroundImage);
let draggedElement;
let droppedElement;
let grid = document.querySelector(".grid-container");

function nextHandler() {
  index++;
  console.log(index);
  backgroundImage = backgroundImages[index % 3];
  gridItems = document.querySelectorAll(".draggable");
  gridItems.forEach((item) => item.remove());
  generateGrid();
}

function checkOrderHandler(e) {
  console.log("check order");
  gridItems.forEach((item) => {
    let order = item.dataset.order;
    let current = item.dataset.current;

    if (order != current) {
      item.classList.remove("right");
      item.classList.add("wrong");
    } else {
      item.classList.remove("wrong");
      item.classList.add("right");
    }
  });
}

function generateGrid() {
  let randomized = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  // console.log(randomized.sort(() => Math.random() - 0.5));
  // console.log(Array.from(randomized.keys()));

  //swapItems changes them by order
  //item-X is the real position in which they must end up.
  for (let i = 0; i < 12; i++) {
    //do this using js methods
    let div = document.createElement("div");
    div.classList.add("draggable");
    div.classList.add("blurred");
    div.classList.add("item");
    // div.dataset.correct = `${i}`;
    div.dataset.order = `${i}`; //this is the correct position
    div.dataset.current = `${i}`; //this is the randomized position
    //this controls just the display
    div.classList.add(`item-${i}`);
    div.setAttribute("draggable", true);

    // div.innerHTML = i;

    // console.log(div);
    grid.append(div);
  }

  //add the event handlers
  gridItems = document.querySelectorAll(".draggable");

  grid.addEventListener("dragstart", dragStartHandler);
  grid.addEventListener("drop", dropHandler);
  grid.addEventListener("dragover", dragOverHandler);

  let items = document.querySelectorAll(".item");
  // console.log(items);

  items.forEach((item) => {
    item.style.backgroundImage = backgroundImage;
  });

  gsap.from(".item", {
    y: "-100vh",
    opacity: 0,
    duration: 0.1,
    ease: "linear",
    // stagger: 0.1,
    onComplete: () => {
      swapItemsGsap(1, 10);
      swapItemsGsap(2, 9);
      swapItemsGsap(3, 8);
      swapItemsGsap(0, 4);
      swapItemsGsap(5, 6);

      setTimeout(() => {
        gridItems.forEach((item) => {
          item.classList.remove("blurred");
        });
      }, 600);
    },
  });
}

let dragged;
let dropped;

function dragStartHandler(e) {
  dragged = e.target.closest(".draggable").dataset.order;
}

function dropHandler(e) {
  if (!e.target.closest(".draggable")) {
    console.log("You dropped it in a bad space");
    return;
  }
  dropped = e.target.closest(".draggable").dataset.order;
  swapItemsGsap(dragged, dropped);
  checkOrderHandler();
}

async function swapItemsGsap(dragged, dropped) {
  // console.log(`Dragged ${dragged} Dropped ${dropped}`);
  draggedElement = gridItems[dragged];
  let xyDragged = draggedElement.getBoundingClientRect();

  droppedElement = gridItems[dropped];
  let xyDropped = droppedElement.getBoundingClientRect();

  let translateX = xyDropped.left - xyDragged.left;
  let translateY = xyDropped.top - xyDragged.top;

  let easingPower = "power3";

  gsap.to(draggedElement, {
    x: `+=${translateX}`,
    y: `+=${translateY}`,
    ease: easingPower,
  });
  gsap.to(droppedElement, {
    x: `+=${-translateX}`,
    y: `+=${-translateY}`,
    ease: easingPower,
  });

  let t = draggedElement.dataset.current;
  draggedElement.dataset.current = droppedElement.dataset.current;
  droppedElement.dataset.current = t;
}

function dragOverHandler(e) {
  e.preventDefault();
}

async function init() {
  await generateGrid();
}

init();
