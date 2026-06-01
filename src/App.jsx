import { useState , useEffect} from 'react'
import './App.css'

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

  return (
    <div className="App">
      <div>
        <h1>Todo List</h1>
      </div>
      <div className="input-panel">
        <label>Task</label>
        <input name='taskName'
          type="text"
          placeholder="Task"
          value={task}
          onChange={(e) => setTask(e.target.value)} />

        <label>Description</label>
        <textarea name='taskDescription'
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}></textarea>

        <button onClick={handleAddToDo} disabled={!task || task.trim() === '' || !description || description.trim() === ''}>
          {buttonText}
        </button>
        {!toggleButtonText && (
          <button onClick={() => {
            setTask("");
            setDescription("");
            setToggleButtonText(true);
            setEditingId(null);
          }}>
            Cancel
          </button>
        )}
      </div>

        <div className="tabs">
          <label style={{ 
            color: "green" , 
            fontSize: "18px",
            fontWeight: "bold",
            marginRight: "10px"
          }}>
              Search:  </label>
          <input type="text" placeholder="Search..." value={searchText} onChange={(e) => setSearchText(e.target.value)} style={{
          padding: "8px",
          width: "300px",
          marginBottom: "15px",
          marginRight: "10px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}/>
          <button className={`tab-btn ${activeTab === "pending" ? "active-tab" : ""}`} onClick={() => setActiveTab("pending")}>
            Pending
          </button>

          <button className={`tab-btn ${activeTab === "completed" ? "active-tab" : ""}`} onClick={() => setActiveTab("completed")}>
            Completed
          </button>
        </div>


      <div className="todo-container">
        {activeTab === "pending" && (
          <div className="todo-table">
          <table>
            <thead>
              <tr>
                <th className="task-col">Task</th>
                <th className="description-col">Description</th>
                <th className="status-col">Status</th>
                <th className= "complete-col">Complete</th>
                <th className="delete-col">Delete</th>
                <th className="edit-col">Edit</th>
              </tr>
            </thead>

            <tbody>
              {displayedTodos.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                    No pending todos found.
                  </td>
                </tr>
              ) : (
              displayedTodos.map((todo) => (
                <tr key={todo.id}>
                  <td>{todo.task}</td>
                  <td>{todo.description}</td>
                  <td>Pending</td>

                  <td>
                    <button onClick={() => completeToDo(todo.id)}>
                      Complete
                    </button>
                  </td>

                  <td>
                    <button onClick={() => deleteToDo(todo.id)}>
                      Delete
                    </button>
                  </td>
                  <td>
                    <button onClick={() => handleEditToDo(todo.id)}>
                      Edit
                    </button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
          </div>

          )}

        
        {activeTab === "completed" && (
          <div className="todo-table">
          <table>
            <thead>
              <tr>
                <th className="task-col">Task</th>
                <th className="description-col">Description</th>
                <th className="status-col">Status</th>
                <th className="delete-col">Delete</th>
                <th className="edit-col">Edit</th>
              </tr>
            </thead>

            <tbody>
              {displayedTodos.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                    No completed todos found.
                  </td>
                </tr>
              ) : (
              displayedTodos.map((todo) => (
                <tr key={todo.id}>
                  <td>{todo.task}</td>
                  <td>{todo.description}</td>
                  <td>Completed</td>
                  <td>
                    <button onClick={() => deleteToDo(todo.id)}>
                      Delete
                    </button>
                  </td>
                  <td>
                    <button onClick={() => handleEditToDo(todo.id)}>
                      Edit
                    </button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
          </div>

          )}
      </div>
    </div>
  )
}

export default App;
