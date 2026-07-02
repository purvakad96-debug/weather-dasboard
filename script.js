const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

renderTasks();
}

function renderTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML=`
<span>${task.text}</span>

<div>

<button class="complete-btn" data-index="${index}">
✓
</button>

<button class="edit-btn" data-index="${index}">
Edit
</button>

<button class="delete-btn" data-index="${index}">
✗
</button>

</div>
`;

taskList.appendChild(li);

});

}

addBtn.addEventListener("click",()=>{

const text=taskInput.value.trim();

if(text==="") return;

tasks.push({
text:text,
completed:false
});

taskInput.value="";

saveTasks();

});

taskList.addEventListener("click",(e)=>{

if(e.target.classList.contains("delete-btn")){

const index=e.target.dataset.index;

tasks.splice(index,1);

saveTasks();

}

if(e.target.classList.contains("complete-btn")){

const index=e.target.dataset.index;

tasks[index].completed=
!tasks[index].completed;

saveTasks();

}

});

const filterButtons =
document.querySelectorAll("[data-filter]");

function filterTasks(type){

const items=document.querySelectorAll("li");

items.forEach((item,index)=>{

if(type==="all"){

item.style.display="flex";

}

else if(type==="active"){

item.style.display=
tasks[index].completed
? "none"
: "flex";

}

else if(type==="completed"){

item.style.display=
tasks[index].completed
? "flex"
: "none";

}

});

}

filterButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

filterTasks(
btn.dataset.filter
);

});

});

renderTasks();