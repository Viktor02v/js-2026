"use strict";
// Відобразити таблицю з випадковими числами (її треба
// динамічно створити і вставити на сторінку). Кількість рядків і
// стовпців задає користувач.
{
    function createTable(rows, cols) {
        const container = document.querySelector('.container');
        const table = document.createElement('table');
        container.append(table);
        for (let r = 0; r < rows; r++) {
            const row = document.createElement('tr');
            table.append(row);
            for (let c = 0; c < cols; c++) {
                const colCell = document.createElement('td');
                colCell.innerText = `Row: ${r + 1}, Col: ${c + 1}`;
                row.append(colCell);
            }
        }
    }
    const btn = document.getElementById('createTable');
    btn.onclick = () => {
        const rowsInp = document.getElementById('rows');
        const rowsVal = Number(rowsInp.value);
        const colsInp = document.getElementById('cols');
        const colsVal = Number(colsInp.value);
        createTable(rowsVal, colsVal);
    };
}
//# sourceMappingURL=e5.js.map