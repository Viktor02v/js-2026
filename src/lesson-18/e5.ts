// Відобразити таблицю з випадковими числами (її треба
// динамічно створити і вставити на сторінку). Кількість рядків і
// стовпців задає користувач.

{
  function createTable(rows: number, cols: number) {
    const container = document.querySelector('.container') as HTMLDivElement
    const table = document.createElement('table') as HTMLTableElement
    container.append(table)

    for (let r = 0; r < rows; r++) {
      const row = document.createElement('tr') as HTMLTableRowElement
      table.append(row)
      for (let c = 0; c < cols; c++) {
        const colCell = document.createElement('td') as HTMLTableCellElement
        colCell.innerText = `Row: ${r + 1}, Col: ${c + 1}`
        row.append(colCell)
      }
    }
  }

  const btn = document.getElementById('createTable') as HTMLButtonElement

  btn.onclick = () => {
    const rowsInp = document.getElementById('rows') as HTMLInputElement
    const rowsVal = Number(rowsInp.value)
    const colsInp = document.getElementById('cols') as HTMLInputElement
    const colsVal = Number(colsInp.value)
    createTable(rowsVal, colsVal)
  }
}
