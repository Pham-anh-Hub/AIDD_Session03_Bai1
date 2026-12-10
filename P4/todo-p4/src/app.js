const { tasks } = require('./tasks');
const { weeklyReport, personalReport, unassignedReport } = require('./report');

// node src/app.js [ngày] [tên | chua-giao]: không có tham số thứ 2 thì in báo cáo chung của nhóm.
const [date, raw] = process.argv.slice(2);
const arg = raw && raw.toLowerCase();
const now = date ? new Date(date + 'T17:00:00') : new Date();
if (arg === 'chua-giao' || arg === 'unassigned' || arg === '--unassigned') {
  console.log(unassignedReport(tasks, now));
} else {
  console.log(arg ? personalReport(tasks, now, arg) : weeklyReport(tasks, now));
}
