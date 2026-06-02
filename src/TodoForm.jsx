function TodoForm({
  task,
  description,
  setTask,
  setDescription,
  handleSubmit,
  buttonText,
  editingId,
  cancelEdit
}) {
  return (
    <div className="input-panel">
      <label>Task</label>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Task"
      />

      <label>Description</label>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      />

      <button onClick={handleSubmit}>
        {buttonText}
      </button>

      {editingId && (
        <button onClick={cancelEdit}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default TodoForm;