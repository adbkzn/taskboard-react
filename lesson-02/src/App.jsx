import Layout from "./components/Layout.jsx";
import StatCard from "./components/StatCard.jsx";
import Filters from "./components/Filters.jsx";
import TaskItem from "./components/TaskItem.jsx";
import { tasks } from "./data/tasks.js";
import { formatCount, getActive, getDone } from "./utils/tasks.js";

export default function App() {
  return (
    <Layout>
      <section className="greeting d-flex jcsb ais">
        <div>
          <span>Ваш личный ассистент</span>
          <h1 className="t1 dark">Мои задачи</h1>
          <p className="base">Держите планы в порядке — без лишней спешки.</p>
        </div>
        <button type="button" className="btn__accent">
          Новая задача
          <img src="/assets/icons/tools.svg" className="icon" alt="" />
        </button>
      </section>

      <section className="stats d-flex g2 mt4">
        <StatCard label="Всего задач" value={tasks.length} note="На этой неделе" />
        <StatCard label="В работе" value={getActive(tasks).length} note="Продвигаются" />
        <StatCard label="Выполнено" count={getDone(tasks).length} note="Хороший темп" />
      </section>

      <Filters />

      <section className="task-list mt3">
        <div className="d-flex jcsb aic">
          <h2 className="t3">Сегодня</h2>
          <span className="task__meta">{formatCount(tasks.length)}</span>
        </div>
        <ul className="mt1">
          <TaskItem task={tasks[1]} />
          <TaskItem task={tasks[2]} />
          <TaskItem task={tasks[3]} />
          <TaskItem task={tasks[4]} />
          <TaskItem task={tasks[5]} />
        </ul>
      </section>

      <section className="tip d-flex g2 mt3 mb5">
        <img src="/assets/icons/home.svg" className="icon" alt="" />
        <div>
          <p className="tip__title">Небольшой совет</p>
          <p className="mt1">Выберите одну следующую задачу. Этого достаточно, чтобы начать.</p>
        </div>
      </section>
    </Layout>
  );
}
