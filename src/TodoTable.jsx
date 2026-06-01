function TodoTable({
  todos,
  activeTab,
  onDelete,
  onComplete,
  onEdit
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Task</th>
          <th>Description</th>
          <th>Status</th>

          {activeTab === "pending" && (
            <th>Complete</th>
          )}

          <th>Delete</th>
          <th>Edit</th>
        </tr>
      </thead>

      <tbody>
        {todos.map((todo) => (
          <tr key={todo.id}>
            <td>{todo.task}</td>
            <td>{todo.description}</td>
            <td>
              {todo.completed ? "Completed" : "Pending"}
            </td>

            {activeTab === "pending" && (
              <td>
                <button onClick={() => onComplete(todo.id)}>
                  Complete
                </button>
              </td>
            )}

            <td>
              <button onClick={() => onDelete(todo.id)}>
                Delete
              </button>
            </td>

            <td>
              <button onClick={() => onEdit(todo.id)}>
                Edit
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default TodoTable;