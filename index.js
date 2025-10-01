const studentInfo = {
  id: "NA-F30084",
  name: "MD. MIZAN",
  birthMonth: 5,
  favoriteColor: "Green",
};

console.log(`=== ${studentInfo.name}'s Task Manager (ID: ${studentInfo.id}) ===`);
console.log(`Birth Month: ${studentInfo.birthMonth}, Favorite Color: ${studentInfo.favoriteColor}`);
console.log("\nInitializing with dummy data...");

let tasks = [];
class Task {
  constructor(title, description, dueDate, category, priority = 3) {
    this.id = `${studentInfo.id}-${Date.now()}`;
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.completed = false;
    this.createdDate = new Date();
    this.dueDate = dueDate;
    this.category = category;
  }
}

function createTask(title, description, dueDate, category, priority) {
  const newTask = new Task(title, description, dueDate, category, priority);
  tasks.push(newTask);
  console.log(`✓ Task created: "${newTask.title}" (Priority: ${newTask.priority})`);
}

function deleteTask(taskId) {
  const initialLength = tasks.length;
  const taskToDelete = tasks.find(task => task.id === taskId);
  if (taskToDelete) {
    tasks = tasks.filter(task => task.id !== taskId);
    if (tasks.length < initialLength) {
      console.log(`✓ Task "${taskToDelete.title}" deleted`);
    }
  } else {
    console.error(`Error: Task with ID "${taskId}" not found.`);
  }
}

function displayTasks(filterBy = 'all') {
  console.log(`\nDisplaying ${filterBy} tasks:`);
  let tasksToDisplay = tasks;

  if (filterBy === 'completed') {
    tasksToDisplay = tasks.filter(task => task.completed);
  } else if (filterBy === 'pending') {
    tasksToDisplay = tasks.filter(task => !task.completed);
  }

  if (tasksToDisplay.length === 0) {
    console.log("- No tasks to display.");
    return;
  }

  tasksToDisplay.forEach(task => {
    console.log(`- Task ID: ${task.id}`);
    console.log(`  Title: ${task.title}`);
    console.log(`  Description: ${task.description}`);
    console.log(`  Status: ${task.completed ? 'Completed' : 'Pending'}`);
    console.log(`  Due Date: ${task.dueDate.toLocaleDateString()}`);
    console.log('---');
  });
}

function toggleTaskCompletion(taskId) {
  const task = tasks.find(task => task.id === taskId);
  if (task) {
    task.completed = !task.completed;
    console.log(`✓ Task "${task.title}" marked as ${task.completed ? 'completed' : 'pending'}`);
  } else {
    console.error(`Error: Task with ID "${taskId}" not found.`);
  }
}

function editTask(taskId, updates) {
  const task = tasks.find(task => task.id === taskId);
  if (task) {
    console.log(`\nEditing Task: "${task.title}" (Before)`);
    console.log(task);
    Object.assign(task, updates);
    console.log(`Editing Task: "${task.title}" (After)`);
    console.log(task);
  } else {
    console.error(`Error: Task with ID "${taskId}" not found.`);
  }
}

const calculateTasksPercentage = () => {
  const totalTasks = tasks.length;
  if (totalTasks === 0) return 0;
  const completedTasks = tasks.filter(task => task.completed).length;
  return (completedTasks / totalTasks) * 100;
};

function displayTasksByBirthMonth() {
    console.log(`\nDisplaying tasks created in your birth month (${studentInfo.birthMonth}):`);
    let found = false;
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].createdDate.getMonth() + 1 === studentInfo.birthMonth) {
            console.log(`- ${tasks[i].title} (Created on: ${tasks[i].createdDate.toLocaleDateString()})`);
            found = true;
        }
    }
    if (!found) {
        console.log("- No tasks found for this month.");
    }
}

async function loadUserTasks() {
  console.log("\nLoading tasks asynchronously...");
  const delay = studentInfo.birthMonth * 100;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fetchedTasks = [{
        title: "Async Loaded Task 1",
        description: "This task was loaded from a simulated server."
      }];
      const apiEndpoint = `/api/tasks?user=${studentInfo.id}`;
      console.log(`✓ Fetched from simulated endpoint: ${apiEndpoint}`);
      
      if (!Array.isArray(fetchedTasks)) {
          reject("Invalid data format received from server.");
      }
      
      resolve({tasks: fetchedTasks, delay});
    }, delay);
  });
}

function saveTasksToStorage() {
    return new Promise((resolve) => {
        const delay = studentInfo.birthMonth * 100;
        setTimeout(() => {
            resolve(`Tasks saved successfully after ${delay}ms`);
        }, delay);
    });
}

async function syncTasks() {
  try {
    const result = await loadUserTasks();
    console.log(`✓ Tasks loaded successfully after ${result.delay}ms`);
    
    const saveMessage = await saveTasksToStorage();
    console.log(`✓ ${saveMessage}`);
  } catch (error) {
    console.error("An error occurred during async operations:", error);
  }
}

function initializeTasks() {
    const today = new Date();
    const dueDate1 = new Date(today);
    dueDate1.setMonth(today.getMonth() + (studentInfo.birthMonth % 3));
    
    const dueDate2 = new Date(today);
    dueDate2.setDate(today.getDate() + studentInfo.birthMonth);

    createTask(`Complete ${studentInfo.name}'s Project Report`, `Use student ID ${studentInfo.id} in the report header.`, dueDate1, "Work", 1);
    createTask("Study for Finals", "Cover all topics from the syllabus.", new Date(), "Study", 2);
    createTask(`${studentInfo.name}'s Grocery Shopping`, "Milk, Bread, Eggs.", dueDate2, "Personal", 3);
    createTask("Plan Birthday Party", "Send out invitations.", new Date(), "Personal");
    createTask("Fix the leaking tap", `A task for student ${studentInfo.id} to handle.`, new Date(), "Home");
}

const demoOperations = [
  { action: 'complete', taskId: 1 },
  { action: 'delete', taskId: 2 },
  { action: 'create', taskData: { title: "Submit Assignment", description: "Submit JS assignment.", dueDate: new Date(), category: "School", priority: 1 } },
  { action: 'edit', taskId: 0, updates: { priority: 2, title: "FINAL - Complete Project Report" } }
];

async function runApplication() {
    initializeTasks();
    
    displayTasks('all');

    console.log("\nProcessing demo operations...");
    
    demoOperations.forEach(op => {
        const taskToOperateOn = tasks[op.taskId];
        
        switch(op.action) {
            case 'complete':
                if(taskToOperateOn) toggleTaskCompletion(taskToOperateOn.id);
                break;
            case 'delete':
                if(taskToOperateOn) deleteTask(taskToOperateOn.id);
                break;
            case 'create':
                createTask(op.taskData.title, op.taskData.description, op.taskData.dueDate, op.taskData.category, op.taskData.priority);
                break;
            case 'edit':
                 if(taskToOperateOn) editTask(taskToOperateOn.id, op.updates);
                break;
        }
    });

    await syncTasks();
    
    displayTasksByBirthMonth();

    console.log("\nFinal Task Statistics:");
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const completionPercentage = calculateTasksPercentage().toFixed(2);

    console.log(`- Total: ${totalTasks} tasks`);
    console.log(`- Completed: ${completedTasks} (${completionPercentage}%)`);
    console.log(`- Pending: ${pendingTasks} (${(100 - parseFloat(completionPercentage)).toFixed(2)}%)`);

    console.log("\n");
}

runApplication();