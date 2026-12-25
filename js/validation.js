'use strict';

// Choose uniformly from the balls that are still available.
function nextBall(drawn, random = Math.random) {
  const available = Array.from({length: 90}, (_, i) => i + 1)
    .filter(n => !drawn.includes(n));
  if (!available.length) return null;
  return available[Math.floor(random() * available.length)];
}

// A line must be complete within one row. Bingo requires three complete rows.
function checkTicket(fields, drawn) {
  const rows = fields.map(s => s.trim()).filter(Boolean)
    .map(s => s.split(/[\s,;]+/).map(v => /^\d{1,2}$/.test(v) ? Number(v) : NaN));
  const nums = rows.flat();
  if (!rows.length || rows.length > 3 || rows.some(row => row.length !== 5) ||
      nums.some(n => !Number.isInteger(n) || n < 1 || n > 90) ||
      new Set(nums).size !== nums.length) return null;
  const missing = nums.filter(n => !drawn.includes(n));
  const lines = rows.filter(row => row.every(n => drawn.includes(n))).length;
  return {nums, missing, lines, bingo: lines === 3};
}

// Export pure functions for the built-in Node test runner.
if (typeof module !== 'undefined') module.exports = {nextBall, checkTicket};
