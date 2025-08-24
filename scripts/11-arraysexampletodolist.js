const todolist = [{
  name : 'make dinner',
  dueDate: '2022-12-23'
},{
  name: 'wash dishes',
  dueDate: '2022-12-24'
}];
rendertodolist();
function rendertodolist(){
let todolistHTML = '';
for (let index = 0; index < todolist.length; index++){
const todoobject = todolist[index];
const name = todoobject.name;
const dueDate = todoobject.dueDate;
// we can define above steps in other way as well
// const { name,dueDate } = todoobject;
const html = `
<div>${name}</div>
<div>${dueDate}</div>
<button onclick = "
todolist.splice(${index},1);
rendertodolist();
" class = "delete-button">Delete</button>
`;
todolistHTML += html;
}
//console.log(todolistHTML);

document.querySelector('.js-todo-list').innerHTML= todolistHTML;
}
function addtodo() {
  const inputElement = document.querySelector('.js-name-element');
  const name = inputElement.value;

  const inputdateElement = document.querySelector('.js-due-Date');
  const dueDate = inputdateElement.value;
  //console.log(todolist);
  todolist.push({
    //name : name,
    //dueDate: dueDate
    //we can below way as well
    name,
    dueDate
  });
  //console.log(todolist);

  inputElement.value = '';
  inputdateElement.value = '';
  rendertodolist();
}