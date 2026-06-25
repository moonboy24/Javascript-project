
const tasks = [
  { id: 1, title: 'Review variables', completed: true },
  { id: 2, title: 'Practice functions', completed: false },
];

// Adding task
function addTask(){
  const newTask = tasks.push({id: 3, title: 'variables', completed: true})
}

addTask();

// Viewing All the tasks
const taskFor = tasks.forEach(task =>{
  console.log(task);
});

// Completed Tasks
function completedTask(){
  const comp = tasks.forEach(task =>{
    if(task.completed == true){
      console.log(task.title);
      return;
    }
    else if(task.completed == false){
      console.log(`The Incomplete task is ${task.title}`);
    }
  })
}

completedTask();

// Remove a task
const removeTask = tasks.filter(task => task.id !== 3 && task.id !== 2);
console.log(removeTask);