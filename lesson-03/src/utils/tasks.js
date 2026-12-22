export const getActive = (list) => list.filter((task) => !task.done);

export const getDone = (list) => list.filter((task) => task.done);

export function toggleDone(list, id) {
  const task = list.find((item) => item.id === id);
  task.done = !task.done;
  return list;
}

export const removeTask = (list, id) => list.filter((task) => task.id !== id);

export function getVisible(list, filter) {
  if (filter === "active") {
    return getActive(list);
  }
  if (filter === "done") {
    return getDone(list);
  }
  return list;
}

export const sortByTime = (list) => list.toSorted((a, b) => a.time.localeCompare(b.time));

export function formatCount(n) {
  const last = n % 10;
  const lastTwo = n % 100;

  if (last === 1 && lastTwo !== 11) {
    return `${n} задача`;
  }
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) {
    return `${n} задачи`;
  }
  return `${n} задач`;
}
