export const effectiveAmount = (value, bps) => {

    const percent = bps ? bps / 10000 : 1;

    return value * percent
}