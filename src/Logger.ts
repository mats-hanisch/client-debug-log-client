import { type LogEntry, LogLevel } from 'client-debug-log-shared';


import { MessageFormatter } from './MessageFormatter';
import type { LoggerConfig } from './LoggerConfig';
import { LoggerNotInitializedError } from './LoggerNotInitializedError';

    
export class Logger {
    // --- instance properties ---
    private config: LoggerConfig;
    
    // --- static properties ---
    private static instance?: Logger;
    
    // --- public API (static) ---
    
    public static init(config: LoggerConfig) {
        if (this.instance) {
            // already initialized
            
            // warn user
            console.warn(`client-debug-log-client: 'Logger' is already initialized. Ignoring duplicate initialization.`);
            
            // ignore duplicate initialization
            return;
        }
        
        // set instance
        this.instance = new Logger(config);
        
        // send refresh signal to server
        this.instance.sendRefreshSignal();
    }

    public static debug(...args: any[]) {
        if (!Logger.instance) {
            // not initialized
            throw new LoggerNotInitializedError();
        }
        
        // pass on to instance
        Logger.instance.log(LogLevel.Debug, args);
    }
    
    public static info(...args: any[]) {
        if (!Logger.instance) {
            // not initialized
            throw new LoggerNotInitializedError();
        }
        
        // pass on to instance
        Logger.instance.log(LogLevel.Info, args);
    }
    
    public static warn(...args: any[]) {
        if (!Logger.instance) {
            // not initialized
            throw new LoggerNotInitializedError();
        }
        
        // pass on to instance
        Logger.instance.log(LogLevel.Warning, args);
    }
    
    public static error(...args: any[]) {
        if (!Logger.instance) {
            // not initialized
            throw new LoggerNotInitializedError();
        }
        
        // pass on to instance
        Logger.instance.log(LogLevel.Error, args);
    }
    
    // --- private methods ---
    
    private sendRefreshSignal() {
        // send refresh signal to server
        fetch(`${this.config.serverUrl}/refresh`, {
            method: 'POST'
        });
    }
    
    private log(level: LogLevel, args: any[]) {
        // assemble log entry
        const logEntry: LogEntry = {
            level,
            timestamp: new Date().toISOString(),
            msg: args.map(arg => MessageFormatter.convertToString(arg)).join(' ')
        };
        
        // send log entry to server
        fetch(`${this.config.serverUrl}/log`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(logEntry, null, 2)
        });
    }
    
    // --- constructor (hidden) ---
    private constructor(config: LoggerConfig) {
        this.config = config;
    };
}
