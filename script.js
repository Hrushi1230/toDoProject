//JavaScript ultimate step by step 
//step 1: Save the data in array
//step -2 : Generate the list of html
//step -3 : Make it interactive
 let toDoList= JSON.parse(localStorage.getItem("todoList"))|| [];
 displayList();

 let addBtn = document.getElementById("add-btn");

 addBtn.addEventListener("click", () =>{
   let input =document.getElementById("input-text");
   const inputValue = input.value.trim();
   if (inputValue === "") {
     alert("Please enter a valid task.");
     return;
   }

   toDoList.push(inputValue);
   
    displayList();
   input.value = ""; // Clear the input field
 });

//function to display the list
 function displayList(){
  let tolist= document.getElementById("todo-list");
  let html ="";

   toDoList.forEach((item ,index)=> {
    html += `
    <li>
    <span>${item}</span>
    <button class="remove-btn" index-btn =${index}>Remove</button>
    </li> `

   });

     tolist.innerHTML= html;
     localStorage.setItem("todoList", JSON.stringify(toDoList));
 }
// Event delegation for remove button
 document.getElementById("todo-list").addEventListener("click" , (event)=>{
    if(event.target.classList.contains("remove-btn")){
      let index =event.target.getAttribute("index-btn");
      toDoList.splice(index, 1);
      localStorage.setItem("todoList",JSON.stringify(toDoList));
      displayList();
    }
   });