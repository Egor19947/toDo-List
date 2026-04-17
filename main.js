const todoInput = document.querySelector('.todo__input')
const todoBtn = document.querySelector('.todo__btn')
const todoList = document.querySelector('.todo__list')

todoBtn.addEventListener('click', function () {
    if (!todoInput.value) {
        alert('Введите задачу :)')
    } else {
        const listItem = document.createElement('li')
        listItem.innerHTML = todoInput.value
        todoList.insertAdjacentElement('beforeend', listItem)  
        const span = document.createElement('span')
        span.innerHTML = '\u00d7'
        listItem.append(span)
    }
    todoInput.value = ''
    saveData()
})


todoList.addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked')
        saveData() 
    } else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove()
        saveData()
    }
})


function saveData(){
    localStorage.setItem('data', todoList.innerHTML)
}

function showData(){
    todoList.innerHTML = localStorage.getItem('data')
}

showData()