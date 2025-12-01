let add = document.getElementById("addBtn");
let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

add.onclick = () => {
    let text = input.value.trim();
    if (text === "") return;

    
    list.innerHTML += `
        <div class="task">
            <span>${text}</span>
            <button class="delete" onclick="this.parentElement.remove()">Delete</button>
        </div>
    `;

    input.value = "";
};