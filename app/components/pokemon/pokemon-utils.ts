export const debounce = <F extends (...args: Parameters<F>) => ReturnType<F>>(
    func: F,
    waitFor: number
) => {
    let timeout: NodeJS.Timeout;

    const debounced = (...args: Parameters<F>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), waitFor);
    };

    return debounced;
};

export const throttle = <F extends (...args: Parameters<F>) => ReturnType<F>>(
    func: F,
    waitFor: number
) => {
    let canCall: boolean = true;

    const throttled = (...args: Parameters<F>) => {
        if (!canCall) return;

        func(...args);
        canCall = false;

        setTimeout(() => {
            canCall = true;
        }, waitFor);
    };

    return throttled;
};
