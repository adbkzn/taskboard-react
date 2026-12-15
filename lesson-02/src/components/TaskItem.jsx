export default function TaskItem({ task }) {
  return (
    <li className={`task d-flex aic g2 ${task.done ? "" : "task--done"}`}>
      <button type="button" className="task__circle" aria-label="Отметить выполненной"></button>
      <div className="task__text">
        <p className="task__title">{task.title}</p>
        <p className="task__meta">
          {task.time} · {task.category}
        </p>
      </div>
      <span className="tag">{task.priority}</span>
      <button type="button" className="task__delete" aria-label="Удалить">
        ×
      </button>
    </li>
  );
}
