import React, { useState } from 'react';
import './index.css';
import GammaChart from './components/GammaChart';
import ThetaDecay from './components/ThetaDecay';
import PnLAttribution from './components/PnLAttribution';
import RebalancingPanel from './components/RebalancingPanel';
import XPBadge from './components/XPBadge';
import { fetchPortfolioGreeks, fetchOptimization, fetchPnL } from './api';

function App() {
    const [price, setPrice] = useState(100.0);
    const [day, setDay] = useState(0);
    const [greeks, setGreeks] = useState({ gamma: 0, delta: 0, theta: 0, vega: 0 });
    const [optimal, setOptimal] = useState(0);
    const [pnl, setPnl] = useState({ pnl_gamma: 0, pnl_theta: 0, transaction_costs: 0, net_pnl: 0 });
    const [xp, setXp] = useState(0);

    const positions = [
        { option_type: "call", strike: 100, expiry: 0.1, quantity: 100 }
    ];

    const simulateTick = async () => {
        const newPrice = price + (Math.random() - 0.5) * 2;
        setPrice(newPrice);
        setDay(d => d + 1);

        try {
            const greekRes = await fetchPortfolioGreeks({
                stock_price: newPrice,
                implied_volatility: 0.2,
                positions,
                hedge_shares: 0
            });
            
            if(greekRes.status === 'success') {
                setGreeks(greekRes.greeks);
                
                const optRes = await fetchOptimization({
                    current_delta: greekRes.greeks.delta,
                    gamma: greekRes.greeks.gamma,
                    transaction_cost_per_share: 0.05,
                    stock_price: newPrice
                });
                setOptimal(optRes.threshold);

                const pnlRes = await fetchPnL({
                    start_price: price,
                    end_price: newPrice,
                    gamma: greekRes.greeks.gamma,
                    theta: greekRes.greeks.theta,
                    days_elapsed: 1,
                    transaction_costs: 0
                });
                
                setPnl(prev => ({
                    pnl_gamma: prev.pnl_gamma + pnlRes.pnl_gamma,
                    pnl_theta: prev.pnl_theta + pnlRes.pnl_theta,
                    transaction_costs: prev.transaction_costs + pnlRes.transaction_costs,
                    net_pnl: prev.net_pnl + pnlRes.net_pnl
                }));
                
                if(pnlRes.net_pnl > 0) {
                    setXp(x => x + Math.floor(pnlRes.net_pnl * 10));
                }
            }
        } catch (error) {
            console.error("Backend not running yet, using dummy data");
            setGreeks({ gamma: 0.05, delta: 50, theta: -10, vega: 0 });
            setOptimal(100);
            setPnl({ pnl_gamma: 100, pnl_theta: -50, transaction_costs: 10, net_pnl: 40 });
        }
    };

    const handleRebalance = () => {
        setXp(x => x + 50);
        alert("Rebalanced successfully! +50 XP");
    };

    return (
        <div className="App" style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '32px', background: '-webkit-linear-gradient(45deg, #3b82f6, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Gamma Reactor
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', margin: '5px 0 0 0' }}>Volatility Harvesting Simulator</p>
                </div>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold' }}>Day {day} | Stock: ${price.toFixed(2)}</div>
                    <XPBadge xp={xp} level={Math.floor(xp / 1000) + 1} />
                    <button className="btn" onClick={simulateTick}>Next Tick (Simulate)</button>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <GammaChart gamma={greeks.gamma} currentPrice={price} />
                    <RebalancingPanel delta={greeks.delta} optimalThreshold={optimal} onRebalance={handleRebalance} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <ThetaDecay theta={greeks.theta} daysElapsed={day} />
                    <PnLAttribution pnlData={pnl} />
                </div>
            </div>
        </div>
    );
}

export default App;
