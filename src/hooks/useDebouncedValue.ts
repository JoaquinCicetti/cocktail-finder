import { useEffect, useState } from 'react';

/** The value, once it has stopped changing for `delayMs`. */
function useDebouncedValue<Value>(value: Value, delayMs: number): Value {
    const [settled, setSettled] = useState(value);

    useEffect(() => {
        const timer = window.setTimeout(() => setSettled(value), delayMs);
        return () => window.clearTimeout(timer);
    }, [value, delayMs]);

    return settled;
}

export default useDebouncedValue;
