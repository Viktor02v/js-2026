type LogMessageCode = 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR';
declare class LogMessage {
    code: LogMessageCode;
    content: string;
    constructor(code: LogMessageCode, content: string);
    toString(): string;
}
declare const logMessages: LogMessage[];
//# sourceMappingURL=e6.d.ts.map