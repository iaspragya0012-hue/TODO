//select dom Elements
const input = document.getElementById('Todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

//Try to load saved todos from localStorage(if any)
const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved) : [];

function savetodos(){
    //Save current todos array to localStorage
    localStorage.setItem('todos',JSON.stringify(todos));
}

//create a dom node for a todo object and append it to the list
function createToNode(todo,index){
    const li = document.createElement('li');

    //checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", ()=>{
        todo.completed = checkbox.checked;

        //TODO:visual feedback: strike-through when completed
        savetodos();
  })

  //text of the todos
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = '0  8px';
  if(todo.completed){
    textSpan.style.textDecoration = 'line-through';
  }
    //Add double-click event listner to edit todo
    textSpan.addEventListener("dblclick",()=>{
        const newText = prompt("Edit todo", todo.text);
        if(newText !==null){
            todo.text = newText.trim()
            textSpan.textContent = todo.text;
            savetodos();
        }

    })

    //delete todo button
    const delbtn = document.createElement('button');
    delbtn.textContent = "delete";
    delbtn.addEventListener('click', ()=>{
        todo.splice(index,1);
        render();
        savetodos();
    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delbtn);
    return li
  
}  


//render the whole todo list from todos array
function render(){
    list.innerHTML ='';

    //recreate each item
    todos.forEach((todo,index)=>{
        const node = createToNode(todo,index);
        console.log(node , todo)
        list.appendChild(node)
        
    });
}

function addtodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    //push a new todo object 
    todos.push({text, completed: false});
    input.value = '';
    render()
    savetodos()
}

addBtn.addEventListener("cllick", addtodo);
render();