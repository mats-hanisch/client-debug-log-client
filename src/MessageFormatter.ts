
export class MessageFormatter {
    // --- public methods ---
    
    public static convertToString(msg: any): string {
        if (typeof msg === 'string') {
            return msg;
        }
        
        if (msg instanceof Error) {
            return this.convertErrorToString(msg);
        }
        
        try {
            return String(msg);
        }
        catch {
            return '<unrepresentable>';
        }
    }
    
    // --- private methods ---
    
    private static convertErrorToString(err: Error): string {
        const header = err.toString();
        const stack = err.stack;
        
        if (!stack) {
            return header;
        }
        
        // don't duplicate the header if the runtime already included it
        return stack.startsWith(header) ? stack : `${header}\n${stack}`;
    }
}
