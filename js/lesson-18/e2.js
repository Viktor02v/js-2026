"use strict";
// Зробити конвертер валют (курси валют – константи у скрипті)
{
    const exchanges = [
        {
            type: 'USD_TO_UAN',
            rate: 45.3,
        },
        {
            type: 'EUR_TO_UAN',
            rate: 51.3,
        },
    ];
    const convertBtn = document.getElementById('convertBtn');
    const uanInp = document.getElementById('uanSum');
    const uanInpVal = Number(uanInp.value);
    if (uanInpVal <= 0) {
        convertBtn.disabled = true;
    }
    function validateInput() {
        const uanInpVal = Number(uanInp.value);
        if (uanInpVal > 0) {
            convertBtn.disabled = false;
        }
        else
            convertBtn.disabled = true;
    }
    uanInp.oninput = () => {
        validateInput();
    };
    convertBtn.onclick = () => {
        const uanInp = document.getElementById('uanSum');
        const uanInpVal = Number(uanInp.value);
        try {
            convertSum(uanInpVal, exchanges);
        }
        catch (e) {
            alert(`${e}`);
        }
    };
    function convertSum(sum, exchanges) {
        if (sum < 0)
            throw new Error('Value has to be bigger then 0!');
        if (exchanges.length === 0)
            throw new Error('Smth went wrong while loading exahnge rates!');
        const usdInp = document.getElementById('resultInUsd');
        const eurInp = document.getElementById('resultInEur');
        usdInp.value = (sum / exchanges[0].rate).toFixed(2);
        eurInp.value = (sum / exchanges[1].rate).toFixed(2);
    }
}
//# sourceMappingURL=e2.js.map