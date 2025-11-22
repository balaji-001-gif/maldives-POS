export const TAX_RATES = {
    GST: 0.06, // 6%
    SERVICE_CHARGE: 0.10 // 10%
};

export const calculateTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceCharge = subtotal * TAX_RATES.SERVICE_CHARGE;

    // GST is calculated on (Subtotal + Service Charge) in some jurisdictions, 
    // but in Maldives usually on the base. 
    // Let's assume standard: Base + SC + GST(on Base+SC or just Base?).
    // MIRA Guide: GST is charged on the value of supply. 
    // If SC is part of value, then GST is on (Base + SC).
    // Let's assume GST is on (Base + SC).

    const taxableAmount = subtotal + serviceCharge;
    const gst = taxableAmount * TAX_RATES.GST;

    const total = taxableAmount + gst;

    return {
        subtotal,
        serviceCharge,
        gst,
        total
    };
};

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-MV', {
        style: 'currency',
        currency: 'MVR'
    }).format(amount);
};
