import React from 'react';

const ThetaDecay = ({ theta, daysElapsed }) => {
    return (
        <div className="glass-panel">
            <h3 style={{marginTop: 0, color: '#ef4444'}}>Theta Decay</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0' }}>
                <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Daily Theta</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold' }}>${theta.toFixed(2)}</div>
                </div>
                <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Days Elapsed</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{daysElapsed}</div>
                </div>
            </div>
            <div style={{ padding: '10px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', color: '#ef4444' }}>
                Total Decay Cost: <strong>${(theta * daysElapsed).toFixed(2)}</strong>
            </div>
        </div>
    );
};
export default ThetaDecay;
