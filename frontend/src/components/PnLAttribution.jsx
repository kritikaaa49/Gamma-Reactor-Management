import React from 'react';

const PnLAttribution = ({ pnlData }) => {
    if (!pnlData) return null;
    
    return (
        <div className="glass-panel">
            <h3 style={{marginTop: 0}}>P&L Attribution</h3>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <td style={{ padding: '10px 0' }}>Gamma (Realized Convexity)</td>
                        <td style={{ color: '#10b981', textAlign: 'right' }}>+${pnlData.pnl_gamma.toFixed(2)}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <td style={{ padding: '10px 0' }}>Theta (Time Decay)</td>
                        <td style={{ color: '#ef4444', textAlign: 'right' }}>-${Math.abs(pnlData.pnl_theta).toFixed(2)}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <td style={{ padding: '10px 0' }}>Transaction Costs</td>
                        <td style={{ color: '#ef4444', textAlign: 'right' }}>-${pnlData.transaction_costs.toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td style={{ padding: '10px 0', fontWeight: 'bold' }}>Net P&L</td>
                        <td style={{ 
                            textAlign: 'right', 
                            fontWeight: 'bold',
                            color: pnlData.net_pnl >= 0 ? '#10b981' : '#ef4444'
                        }}>
                            {pnlData.net_pnl >= 0 ? '+' : ''}${pnlData.net_pnl.toFixed(2)}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};
export default PnLAttribution;
