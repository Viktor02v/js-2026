"use strict";
// Подорож складається з 3 етапів.
// На кожному етапі користувач може вибрати один з видів транспорту
// (авто, автобус, літак - випадаючий список),
// харчування (сніданок, обід, вечеря – checkbоx)
// та одного з 3-х гідів(використати  - radio buttons).
// Ціни визначте самі. Підрахувати загальну вартість.
{
    const transportSelect = document.querySelector('[name="transport"]');
    const breakfastOption = document.getElementById('breakfast');
    const lunchOption = document.getElementById('lunch');
    const dinnerOption = document.getElementById('dinner');
    const guidesRadio = document.querySelectorAll('input[type="radio"]');
    console.log(guidesRadio);
    const foodCheckboxes = [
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
    ];
    let selectedFoodOptions = [];
    function getFoodOptions(foodOption) {
        if (selectedFoodOptions.includes(foodOption))
            selectedFoodOptions = selectedFoodOptions.filter((el) => el !== foodOption);
        else
            selectedFoodOptions.push(foodOption);
    }
    function getTransportSum(val) {
        switch (val) {
            case 'vehicle':
                return 100;
            case 'bus':
                return 40;
            case 'plane':
                return 500;
        }
    }
    function getFoodSum() {
        let foodTotal = 0;
        for (const option of selectedFoodOptions) {
            if (option === 'breakfast')
                foodTotal += 20;
            else if (option === 'lunch')
                foodTotal += 30;
            else if (option === 'dinner')
                foodTotal += 50;
        }
        return foodTotal;
    }
    function getGuideSum(guide) {
        switch (guide) {
            case 'guide-1':
                return 250;
            case 'guide-2':
                return 300;
            case 'guide-3':
                return 400;
            default:
                return 0;
        }
    }
    function calculateTotal(transportSumVal) {
        const total = document.getElementById('total');
        const selectedGuideValue = document.querySelector('[name="guide"]:checked')?.value;
        const totalVal = getTransportSum(transportSumVal) +
            getFoodSum() +
            getGuideSum(selectedGuideValue);
        total.innerText = `Total : ${totalVal}`;
    }
    window.onload = () => {
        calculateTotal(transportSelect.value);
        transportSelect.onchange = () => {
            calculateTotal(transportSelect.value);
        };
        for (const checkbоx of foodCheckboxes) {
            checkbоx.el.onchange = () => {
                getFoodOptions(checkbоx.value);
                calculateTotal(transportSelect.value);
            };
        }
        for (const radio of guidesRadio) {
            radio.onchange = () => {
                calculateTotal(transportSelect.value);
            };
        }
    };
}
//# sourceMappingURL=e7.js.map