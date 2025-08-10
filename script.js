const taskInput=document.getElementById("input-text");
const addTaskBtn=document.getElementById("add-btn");
const taskList=document.getElementById("todo-list");

//task add


addTaskBtn.addEventListener("click" ,addTask);

 function addTask(){
   let task=taskInput.value.trim();
   
   const li=document.createElement("li");

   li.innerHTML =`
    <span>${task}</span>
    <button class="remove-btn">Remove</button>
   `;
   taskList.appendChild(li);
   taskInput.value="";
   console.log(taskList);
 }
//remove task

taskList.addEventListener("click", function(e){
  if(e.target.classList.contains("remove-btn")){
    e.target.parentElement.remove();
  }
  if(e.target.tagName === "SPAN"){
    e.target.classList.toggle("completed");
  }
});

