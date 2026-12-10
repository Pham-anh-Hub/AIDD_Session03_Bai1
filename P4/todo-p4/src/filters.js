function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
// Lọc các công việc chưa xong, chưa giao (tính đến ngày đã chọn nếu có).
function unassigned(tasks, now) {
  if (!now) return tasks.filter(t => !t.done && !t.owner);
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && !t.owner && t.due <= today);
}
module.exports = { todayLocal, overdue, unassigned };
