// Подорож складається з 3 етапів.
// На кожному етапі користувач може вибрати один з видів транспорту
// (авто, автобус, літак - випадаючий список),
// харчування (сніданок, обід, вечеря – checkbоx)
// та одного з 3-х гідів(використати  - radio buttons).
// Ціни визначте самі. Підрахувати загальну вартість.

{
  type Transport = 'vehicle' | 'bus' | 'plane'

  type Food = 'breakfast' | 'lunch' | 'dinner'

  type Guide = 'guide-1' | 'guide-2' | 'guide-3'

  type FoodCheckbox = {
    el: HTMLInputElement
    value: Food
  }

  const transportSelect = document.querySelector(
    '[name="transport"]',
  ) as HTMLSelectElement
  const breakfastOption = document.getElementById(
    'breakfast',
  ) as HTMLInputElement
  const lunchOption = document.getElementById('lunch') as HTMLInputElement
  const dinnerOption = document.getElementById('dinner') as HTMLInputElement

  const guidesRadio = document.querySelectorAll<HTMLInputElement>(
    'input[type="radio"]',
  )

  console.log(guidesRadio)

  const foodCheckboxes: FoodCheckbox[] = [
    {
      el: breakfastOption,
      value: 'breakfast',
    },
    {
      el: lunchOption,
      value: 'lunch',
    },
    {
      el: dinnerOption,
      value: 'dinner',
    },
  ]

  let selectedFoodOptions: Food[] = []

  function getFoodOptions(foodOption: Food) {
    if (selectedFoodOptions.includes(foodOption))
      selectedFoodOptions = selectedFoodOptions.filter(
        (el) => el !== foodOption,
      )
    else selectedFoodOptions.push(foodOption)
  }

  function getTransportSum(val: Transport) {
    switch (val) {
      case 'vehicle':
        return 100
      case 'bus':
        return 40
      case 'plane':
        return 500
    }
  }

  function getFoodSum(): number {
    let foodTotal = 0
    for (const option of selectedFoodOptions) {
      if (option === 'breakfast') foodTotal += 20
      else if (option === 'lunch') foodTotal += 30
      else if (option === 'dinner') foodTotal += 50
    }
    return foodTotal
  }

  function getGuideSum(guide: Guide) {
    switch (guide) {
      case 'guide-1':
        return 250
      case 'guide-2':
        return 300
      case 'guide-3':
        return 400
      default:
        return 0
    }
  }

  function calculateTotal(transportSumVal: Transport) {
    const total = document.getElementById('total') as HTMLSpanElement
    const selectedGuideValue = document.querySelector<HTMLInputElement>(
      '[name="guide"]:checked',
    )?.value as Guide

    const totalVal =
      getTransportSum(transportSumVal) +
      getFoodSum() +
      getGuideSum(selectedGuideValue)
    total.innerText = `Total : ${totalVal}`
  }

  window.onload = () => {
    calculateTotal(transportSelect.value as Transport)

    transportSelect.onchange = () => {
      calculateTotal(transportSelect.value as Transport)
    }

    for (const checkbоx of foodCheckboxes) {
      checkbоx.el.onchange = () => {
        getFoodOptions(checkbоx.value)
        calculateTotal(transportSelect.value as Transport)
      }
    }

    for (const radio of guidesRadio) {
      radio.onchange = () => {
        calculateTotal(transportSelect.value as Transport)
      }
    }
  }
}
