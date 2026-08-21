const cl=console.log;

const todoForm = document.getElementById("todoForm")
const todoList = document.getElementById("todoList")
const todoInput = document.getElementById("todoInput")
const addbtn = document.getElementById("addbtn")
const updatebtn = document.getElementById("updatebtn")

let names = [
    {
        todo:"Priti",
        id:"01"
    },
    {
        todo:"Priyanka",
        id:"02"
    },
    {
        todo:"Pranali",
        id:"03"
    },
    {
        todo:"Prisha",
        id:"04"
    },
    {
        todo:"Pratha",
        id:"05"
    }
];

//create

function onaddtodo(eve){
    eve.preventDefault()
    let todoObj={
        todo:todoInput.value,
        id:Date.now().toString()
    }
    names.push(todoObj)
    todoForm.reset()
    cl(todoObj.todoItem)
    let li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between align-items-center bg-success'
    li.setAttribute('id', todoObj.id)
    li.innerHTML = `<strong>${todoObj.todo}</strong>
                            <div>
                                <i onClick="edittodo(this)" class="fa-solid fa-pen-to-square fa-2x text-dark" role="button">
                                <i onClick="deletetodo(this)" class="fa-solid fa-trash text-danger" role="button"></i>
                            </div>`
    todoList.append(li)

}

//read 

function createtodoList(arr){
    let result =``
    arr.forEach(eve=>{
            result +=`<li class="list-group-item d-flex justify-content-between align-items-center bg-success" id=${eve.id}>
                            <strong>${eve.todo}</strong>
                            <div>
                                <i onClick="edittodo(this)" class="fa-solid fa-pen-to-square fa-2x text-dark" role="button"></i>
                                <i onClick="deletetodo(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>
                        </li>`
    })
    todoList.innerHTML = result;
}
createtodoList(names)

//edit

function edittodo(ele){
    let editId = ele.closest('li').id
    let editObj = names.find(t=>t.id === editId)
    todoInput.value = editObj.todo;
    updatebtn.setAttribute('editId', editId)
    addbtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')
}

//update

function updatetodo(){
    let updateId = this.getAttribute('editId');
    this.removeAttribute('editId')
    let updateObj={
        todoItem:todoInput.value,
        id:updateId
    }
let getInd = names.findIndex(el=>el.id === updateId)
names[getInd] = updateObj
cl(names[getInd] = updateObj.todoItem)
 document.getElementById(updateId).querySelector('strong').innerHTML = updateObj.todoItem
todoForm.reset()
addbtn.classList.remove('d-none')
updatebtn.classList.add('d-none')
}

//delete 

function deletetodo(ele){
    let removeId = ele.closest('li').id;
    let getconfirmation = confirm(`Are you sure, you want to remove id ${removeId}`)
    if(getconfirmation){
        let getIndex = names.findIndex(t=>t.id === removeId)
        names.splice(getIndex, 1)
        ele.closest('li').remove()
    }
}
todoForm.addEventListener("submit", onaddtodo)
updatebtn.addEventListener("click", updatetodo)