function TaskItem({
  task,
  editTaskId,
  editTitle,
  onToggle,
  onStartEdit,
  onEditTitleChange,
  onSaveEdit,
  onCancelEdit,
  onDelete
}) {
  return (
    <li className={`task-item ${task.completed ? 'done-item' : ''}`}>
      <div className="task-left">
        <input
          className="task-checkbox"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />

        {editTaskId === task._id ? (
          <input
            type="text"
            className="edit-input"
            value={editTitle}
            onChange={(event) => onEditTitleChange(event.target.value)}
          />
        ) : (
          <span className={task.completed ? 'completed' : ''}>{task.title}</span>
        )}
      </div>

      <div className="task-actions">
        {editTaskId === task._id ? (
          <>
            <button type="button" className="btn btn-primary" onClick={() => onSaveEdit(task._id)}>
              Save
            </button>
            <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => onStartEdit(task)}>
            Update
          </button>
        )}
        <button type="button" className="btn btn-danger" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
