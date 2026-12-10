const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { weeklyReport, unassignedReport } = require('../src/report');
const { unassigned } = require('../src/filters');
const lines = weeklyReport(tasks, new Date(2026, 11, 11, 17, 0)).split('\n');
test(`báo cáo tuần: tổng số việc (${tasks.length})`, () => assert.strictEqual(lines[1], 'Tổng số việc: 7'));
test('báo cáo tuần: số việc đã xong (1)', () => assert.strictEqual(lines[2], 'Đã xong: 1'));
test('báo cáo tuần: số việc quá hạn (4)', () => assert.strictEqual(lines[3], 'Quá hạn: 4'));
for (const [label, day] of [['11/12', 11], ['09/12', 9], ['10/12', 10]]) {
  const d = new Date(2026, 11, day, 17, 0);
  const count = unassigned(tasks, d).length;
  test(`báo cáo việc chưa giao đến ${label}: ${count} việc`, () => {
    const outLines = unassignedReport(tasks, d).split('\n');
    assert.strictEqual(outLines[0], `Việc chưa giao đến ${d.toLocaleDateString('vi-VN')}: ${count}`);
    assert.strictEqual(outLines.length - 1, count);
  });
}
