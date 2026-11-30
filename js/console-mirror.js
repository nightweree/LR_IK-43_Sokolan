// Дублює виведення console.log на сторінку (блок #console), щоб результат було видно без DevTools
(function () {
  const original = console.log.bind(console);
  const format = (arg) => (typeof arg === 'object' && arg !== null ? JSON.stringify(arg) : String(arg));
  console.log = (...args) => {
    original(...args);
    const box = document.getElementById(window.__consoleTarget || 'console');
    if (!box) return;
    const line = document.createElement('div');
    line.className = 'log-line';
    line.textContent = args.map(format).join(' ');
    box.append(line);
    box.scrollTop = box.scrollHeight;
  };
  const originalTable = console.table ? console.table.bind(console) : null;
  console.table = (data) => { if (originalTable) originalTable(data); };
})();
