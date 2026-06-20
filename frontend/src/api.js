export const fetchPortfolioGreeks = async (payload) => {
    const res = await fetch('http://localhost:8000/api/v1/portfolio/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return res.json();
};

export const fetchOptimization = async (payload) => {
    const res = await fetch('http://localhost:8000/api/v1/rebalance/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return res.json();
};

export const fetchPnL = async (payload) => {
    const res = await fetch('http://localhost:8000/api/v1/gamma/attribution', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return res.json();
};
