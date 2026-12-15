export default function Filters() {
  return (
    <section className="filters d-flex jcsb aic mt3">
      <div className="d-flex g1">
        <button type="button" className="filter filter--active">Все</button>
        <button type="button" className="filter">В работе</button>
        <button type="button" className="filter">Выполненные</button>
      </div>
      <form className="d-flex aic g1">
        <img src="/assets/icons/search.svg" className="icon" alt="" />
        <input type="search" className="filters__search" placeholder="Найти задачу" />
      </form>
    </section>
  );
}
