import TaskItem from './TaskItem.jsx';

function TaskList(props) {
  const {
    tasks,
    editTaskId,
    editTitle,
    onToggle,
    onStartEdit,
    onEditTitleChange,
    onSaveEdit,
    onCancelEdit,
    onDelete
  } = props;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          editTaskId={editTaskId}
          editTitle={editTitle}
          onToggle={onToggle}
          onStartEdit={onStartEdit}
          onEditTitleChange={onEditTitleChange}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
