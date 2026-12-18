// Зробити конвертер валют (курси валют – константи у скрипті)

{
  type ExchangeType = 'USD_TO_UAN' | 'EUR_TO_UAN'

  type Exchange = {
    type: ExchangeType
    rate: number
  }

  const exchanges: Exchange[] = [
    {
      type: 'USD_TO_UAN',
      rate: 45.3,
    },
    {
      type: 'EUR_TO_UAN',
      rate: 51.3,
    },
  ]

  const convertBtn = document.getElementById('convertBtn') as HTMLButtonElement

  const uanInp = document.getElementById('uanSum') as HTMLInputElement
  const uanInpVal = Number(uanInp.value)

  if (uanInpVal <= 0) {
    convertBtn.disabled = true
  }

  function validateInput() {
    const uanInpVal = Number(uanInp.value)
    if (uanInpVal > 0) {
      convertBtn.disabled = false
    } else convertBtn.disabled = true
  }

  uanInp.oninput = () => {
    validateInput()
  }

  convertBtn.onclick = () => {
    const uanInp = document.getElementById('uanSum') as HTMLInputElement
    const uanInpVal = Number(uanInp.value)
    try {
      convertSum(uanInpVal, exchanges)
    } catch (e) {
      alert(`${e}`)
    }
  }

  function convertSum(sum: number, exchanges: Exchange[]) {
    if (sum < 0) throw new Error('Value has to be bigger then 0!')
    if (exchanges.length === 0)
      throw new Error('Smth went wrong while loading exahnge rates!')
    const usdInp = document.getElementById('resultInUsd') as HTMLInputElement
    const eurInp = document.getElementById('resultInEur') as HTMLInputElement

    usdInp.value = (sum / exchanges[0]!.rate).toFixed(2)
    eurInp.value = (sum / exchanges[1]!.rate).toFixed(2)
  }
}
