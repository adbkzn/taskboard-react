export const getActive = (list) => list.filter((task) => !task.done);

const getDone = (list) => list.filter((task) => task.done);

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
