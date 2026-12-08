const greeting = document.getElementById("greeting");
const input = document.getElementById("nameInput");
const button = document.getElementById("greetBtn");
const boxes = document.querySelectorAll(".box");

button.addEventListener("click", () => {

    const name = input.value.trim();

    if(name !== ""){
        greeting.textContent = `Hello, ${name}`;
    }
});

boxes.forEach(box => {

    box.addEventListener("click", () => {

        const color = box.dataset.color;

        box.style.backgroundColor = color;

        if(color === "yellow"){
            box.style.color = "black";
        }else{
            box.style.color = "white";
        }
    });

});