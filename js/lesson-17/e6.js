"use strict";
// Система логування.
//
// Підраховувати:
//
// - кількість помилок
// - кількість попереджень
// - кількість повідомлень
//
// за допомогою статичних полів
class LogMessage {
    code;
    content;
    constructor(code, content) {
        this.code = code;
        this.content = content;
    }
    toString() {
        return `<li>${this.code} / ${this.content}</li>`;
    }
}
const logMessages = [
    new LogMessage('DEBUG', 'some debug!'),
    new LogMessage('ERROR', 'some error!'),
    new LogMessage('WARNING', 'some warning!'),
    new LogMessage('ERROR', 'some error!'),
    new LogMessage('WARNING', 'some warning!'),
    new LogMessage('ERROR', 'some error!'),
    new LogMessage('INFO', 'some info!'),
];
{
    // if (confirm('Start testing ?')) {
    class LogSystem {
        logs;
        static errorsCount = 0;
        static waringsCount = 0;
        static logsCount = 0;
        constructor(logs) {
            this.logs = logs;
            const initial = [
                LogSystem.errorsCount,
                LogSystem.waringsCount,
                LogSystem.logsCount,
            ];
            logs.reduce((prev, current) => {
                if (current.code === 'ERROR') {
                    prev[0]++;
                }
                else if (current.code === 'WARNING') {
                    prev[1]++;
                }
                prev[2]++;
                return prev;
            }, initial);
            LogSystem.errorsCount = initial[0];
            LogSystem.waringsCount = initial[1];
            LogSystem.logsCount = initial[2];
        }
        toString() {
            return `<ul>${this.logs.join('')}</ul>`;
        }
    }
    const logSystem = new LogSystem(logMessages);
    document.write(`${logSystem}`);
    document.write(`<p>Errors Count : ${LogSystem.errorsCount}</p>`);
    document.write(`<p>Warnings Count : ${LogSystem.waringsCount}</p>`);
    document.write(`<p>All Log Messages Count : ${LogSystem.logsCount}</p>`);
    // }
}
//# sourceMappingURL=e6.js.map