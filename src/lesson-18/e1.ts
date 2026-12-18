// Розробити калькулятор

{
  type CalculatorOperation = 'add' | 'deduce' | 'multiply' | 'divide'

  type Button = {
    el: HTMLButtonElement
    operation: CalculatorOperation
  }

  const addBtn = document.getElementById('add') as HTMLButtonElement
  const deduceBtn = document.getElementById('deduce') as HTMLButtonElement
  const multiplyBtn = document.getElementById('multiply') as HTMLButtonElement
  const divideBtn = document.getElementById('divide') as HTMLButtonElement
  const timerMiliseconds = 1000
  const buttons: Button[] = [
    { el: addBtn, operation: 'add' },
    { el: deduceBtn, operation: 'deduce' },
    { el: multiplyBtn, operation: 'multiply' },
    { el: divideBtn, operation: 'divide' },
  ]

  for (const button of buttons) {
    button.el.onclick = () => {
      getResult(button.operation, timerMiliseconds)
    }
  }

  function createOperationMessage(
    operation: CalculatorOperation,
    timerMiliseconds: number,
  ) {
    const operationMessage = document.createElement('span') as HTMLSpanElement
    const caclulator = document.querySelector('.calculator') as HTMLDivElement
    switch (operation) {
      case 'add': {
        operationMessage.innerText = 'Add operation was performed!'
        caclulator.append(operationMessage)
        setTimeout(() => {
          operationMessage.remove()
        }, timerMiliseconds)
        break
      }
      case 'deduce': {
        operationMessage.innerText = 'Deduce operation was performed!'
        caclulator.append(operationMessage)
        setTimeout(() => {
          operationMessage.remove()
        }, timerMiliseconds)
        break
      }
      case 'multiply': {
        operationMessage.innerText = 'Multiply operation was performed!'
        caclulator.append(operationMessage)
        setTimeout(() => {
          operationMessage.remove()
        }, timerMiliseconds)
        break
      }
      case 'divide': {
        operationMessage.innerText = 'Divide operation was performed!'
        caclulator.append(operationMessage)
        setTimeout(() => {
          operationMessage.remove()
        }, timerMiliseconds)
        break
      }
    }
  }

  function getResult(operation: CalculatorOperation, timerMiliseconds: number) {
    const firstNumber = document.getElementById(
      'firstNumber',
    ) as HTMLInputElement
    const firstVal = Number(firstNumber.value)
    const secondNumber = document.getElementById(
      'secondNumber',
    ) as HTMLInputElement
    const secondVal = Number(secondNumber.value)
    const result = document.getElementById('result') as HTMLInputElement
    switch (operation) {
      case 'add': {
        disableButton(operation, timerMiliseconds)
        createOperationMessage(operation, timerMiliseconds)
        return (result.value = String(firstVal + secondVal))
      }
      case 'deduce': {
        disableButton(operation, timerMiliseconds)
        createOperationMessage('deduce', timerMiliseconds)
        return (result.value = String(firstVal - secondVal))
      }
      case 'multiply': {
        disableButton(operation, timerMiliseconds)
        createOperationMessage('multiply', timerMiliseconds)
        return (result.value = String(firstVal * secondVal))
      }
      case 'divide': {
        disableButton(operation, timerMiliseconds)
        createOperationMessage('divide', timerMiliseconds)
        return (result.value = String(firstVal / secondVal))
      }
    }
  }

  function disableButton(
    operation: CalculatorOperation,
    timerMiliseconds: number,
  ) {
    const button = buttons.find((el) => el.operation === operation)
    if (!button) return
    button.el.disabled = true
    setTimeout(() => {
      button.el.disabled = false
    }, timerMiliseconds)
  }
}
