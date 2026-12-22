const FILTERS = [
  { value: "all", label: "Все" },
  { value: "active", label: "В работе" },
  { value: "done", label: "Выполненные" },
];

export default function Filters({ filter, onChange }) {
  return (
    <section className="filters d-flex jcsb aic mt3">
      <div className="d-flex g1">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={`filter ${filter === item.value ? "filter--active" : ""}`}
            onClick={() => onChange}
          >
            {item.label}
          </button>
        ))}
      </div>
      <form className="d-flex aic g1">
        <img src="/assets/icons/search.svg" className="icon" alt="" />
        <input type="search" className="filters__search" placeholder="Найти задачу" />
      </form>
    </section>
  );
}
