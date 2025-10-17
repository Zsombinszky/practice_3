const rootElement = document.getElementById("root");

//1
const task1Container = document.createElement("div");
task1Container.style.display = "flex";
task1Container.style.gap = "12px";
const button1 = document.createElement("button");
button1.classList.add("button1");
button1.textContent = "Show Text";
button1.addEventListener("click", () => {
  const textElement = document.getElementById("text-after-click");
  if (textElement) {
    task1Container.removeChild(textElement);
  } else {
    const p = document.createElement("p");
    p.setAttribute("id", "text-after-click");
    p.textContent = "This is the text after click!";
    task1Container.append(p);
  }
});
task1Container.append(button1);
rootElement.append(task1Container);

//2
const task2Container = document.createElement("div");
task2Container.style.display = "flex";
task2Container.style.gap = "12px";
const button2 = document.createElement("button");
button2.classList.add("button2");
button2.textContent = "Show Box";
const box = document.createElement("div");
task2Container.append(button2);
task2Container.append(box);
box.classList.add("box1");
button2.addEventListener("click", () => {
  const isHidden = box.classList.toggle("hidden");
  button2.textContent = isHidden ? "Show box" : "Hide box";
});
rootElement.append(task2Container);

//3
const task3Container = document.createElement("div");
task3Container.style.display = "flex";
task3Container.style.gap = "12px";
task3Container.style.marginLeft = "32px";
const box1 = document.createElement("div");
task3Container.append(box1);
box1.classList.add("box1");
box1.addEventListener("click", () => {
  box1.classList.add("spin");

  setTimeout(() => {
    box1.classList.remove("spin");
  }, 1000);
});
rootElement.append(task3Container);
