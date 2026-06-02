import { useState , useEffect} from 'react'
import './App.css'
import TodoTable from './TodoTable';
import TodoForm from './TodoForm';
import FilterBar from './FilterBar';

function App() {
  const [todos, setTodos] = useState(() => { 
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [activeTab, setActiveTab] = useState("pending");
  const [toggleButtonText, setToggleButtonText] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");

  
  const buttonText = toggleButtonText ? "Add Todo" : "Update Todo";

  let displayedTodos;

  if (activeTab === "pending") {
    displayedTodos = todos.filter(todo => 
      !todo.completed &&
      (todo.task.toLowerCase().includes(searchText.toLowerCase()) || 
       todo.description.toLowerCase().includes(searchText.toLowerCase()))
    );
  } else {
    displayedTodos = todos.filter(todo => 
      todo.completed &&
      (todo.task.toLowerCase().includes(searchText.toLowerCase()) || 
       todo.description.toLowerCase().includes(searchText.toLowerCase()))
    );
  }

  displayedTodos = displayedTodos.filter(todo => 
    todo.task.toLowerCase().includes(searchText.toLowerCase()) || 
    todo.description.toLowerCase().includes(searchText.toLowerCase())
  );

  useEffect(() => {
    localStorage.setItem(
      "todos", 
      JSON.stringify(todos));
  }, [todos]);

  const pendingTodos = 
    todos.filter(
        (todo) => !todo.completed
    );

  const completedTodos = 
    todos.filter(
      (todo) => todo.completed
    );

  function handleAddToDo(){

     console.log("I'm in handleAddToDo");
   console.log(editingId);
   if (editingId !== null) {
    setTodos(
      todos.map(todo => 
        todo.id === editingId 
          ? {...todo, task: task, description: description} : todo
      )
    );
    setEditingId(null); // Clear the editing ID after updating
  } else {  
     const newTodo = {
       id: Date.now(),
       task: task,
       description: description,
       completed: false
     };
    
      setTodos([...todos, newTodo]);
    }
    setTask("");
    setDescription("");
    setToggleButtonText(true);
  }

  function handleEditToDo(id){  
     const todoToEdit = todos.find(todo => todo.id === id);
  
    if (todoToEdit) {
      setToggleButtonText(false); // Change Add Todo button text to "Update Todo"
      setTask(todoToEdit.task);
      setDescription(todoToEdit.description);
      setEditingId(todoToEdit.id); // Store the ID of the todo being edited
    }    
  } 

  function completeToDo(id){
    setTodos(
        todos.map(todo => 
          todo.id === id 
            ? {...todo, completed: true} : todo
    ));
  }

  function deleteToDo(id){
    setTodos(
      todos.filter(todo => 
        todo.id !== id
    ));
  }
  function cancelEdit() {
    setTask("");
    setDescription("");
    setToggleButtonText(true);
    setEditingId(null);
  }

  return (
    <div className="App">
      <div>
        <h1>Todo List</h1>
      </div>

        <TodoForm
          task={task}
          description={description}
          setTask={setTask}
          setDescription={setDescription}
          handleSubmit={handleAddToDo}
          buttonText={buttonText}
          editingId={editingId}
          cancelEdit={cancelEdit}
      />

        <FilterBar
          searchText={searchText}
          setSearchText={setSearchText}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />


      <div className="todo-container">
        <TodoTable
          todos={displayedTodos}
          activeTab={activeTab}
          onDelete={deleteToDo}
          onComplete={completeToDo}
          onEdit={handleEditToDo}
        />
           </div>
    </div>
  )
}

export default App;
