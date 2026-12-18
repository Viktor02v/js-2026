"use strict";
// Користувач задає рік народження. Визначити кількість років користувача.
{
    const btn = document.getElementById('getUserAge');
    const ageInput = document.getElementById('age');
    const dateObj = new Date();
    const currentYear = dateObj.getFullYear();
    btn.onclick = () => {
        const birthYearInput = document.getElementById('birthYear');
        const birthYearVal = Number(birthYearInput.value);
        if (birthYearVal > currentYear) {
            alert('Please enter a correct year of birth!');
            return;
        }
        ageInput.value = String(currentYear - birthYearVal);
    };
}
//# sourceMappingURL=e3.js.map