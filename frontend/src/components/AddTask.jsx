function AddTask({ title, onTitleChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="task-form">
      <input
        type="text"
        placeholder="Enter a task"
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Add
      </button>
    </form>
  );
}

export default AddTask;
