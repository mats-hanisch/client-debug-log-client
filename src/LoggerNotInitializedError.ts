
export class LoggerNotInitializedError extends Error {
    public constructor() {
        super(`'Logger' has not been initialized. Please call 'Logger.init(config)' before using the logger.`);
        
        this.name = 'client-debug-log-client:LoggerNotInitializedError';
        
        Object.setPrototypeOf(this, new.target.prototype)
    }
}
