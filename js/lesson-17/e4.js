"use strict";
// Створити клас Нагадувач.
// Кожні вказані кількості секунд (використати setInterval)
// програма нагадує про якусь подію (це просто текст)
// і також виводиться порядковий номер скільки раз вже нагадування було.
// Зробити так, щоб неможна було зробити одночасно декілька об’єктів-нагадувачів.
// Методи зупинки таймера, метод зміни повідомлення без зупинки таймера.
{
    if (confirm('Start testing ?')) {
        class Reminder {
            seconds;
            text;
            static reminderRef;
            timerId;
            reminderCount = 0;
            constructor(seconds, text) {
                this.seconds = seconds;
                this.text = text;
                if (Reminder.reminderRef)
                    return Reminder.reminderRef;
                Reminder.reminderRef = this;
                this.timerId = setInterval(() => {
                    document.write(`${this.text} <br> ${++this.reminderCount} <br>`);
                }, this.milliseconds);
            }
            get milliseconds() {
                return this.seconds * 1000;
            }
            stopTimer() {
                clearInterval(this.timerId);
            }
            changeReminderText(newText) {
                this.text = newText;
            }
            toString() {
                return `
      <p>${this.milliseconds}</p>
      <p>${this.seconds}</p>
      <p>${this.reminderCount}</p>
      `;
            }
        }
        const reminder = new Reminder(1, 'some');
        setTimeout(() => {
            reminder.changeReminderText('New message');
        }, 3000);
        setTimeout(() => {
            reminder.stopTimer();
        }, 6000);
        // const reminder2 = new Reminder(2, 'some2')
        document.write(`${reminder}`);
        // document.write(`${reminder2}`)
    }
}
//# sourceMappingURL=e4.js.map