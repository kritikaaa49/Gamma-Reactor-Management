import React from 'react';

const RebalancingPanel = ({ delta, optimalThreshold, onRebalance }) => {
    const isImbalanced = Math.abs(delta) > optimalThreshold;
    
    return (
        <div className="glass-panel">
            <h3 style={{marginTop: 0}}>Rebalancing Engine</h3>
            
            <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '5px' }}>Current Delta Exposure</div>
                <div style={{ 
                    fontSize: '32px', 
                    fontWeight: 'bold',
                    color: isImbalanced ? '#ef4444' : '#10b981'
                }}>
                    {delta.toFixed(2)}
                </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Optimal Delta Threshold: ±{optimalThreshold.toFixed(2)}</div>
            </div>
            
            <button 
                className="btn" 
                onClick={onRebalance}
                style={{ 
                    width: '100%', 
                    background: isImbalanced ? '#ef4444' : '#3b82f6',
                    opacity: isImbalanced ? 1 : 0.5
                }}
            >
                {isImbalanced ? 'Execute Rebalance (Hedge)' : 'Rebalance Not Required'}
            </button>
        </div>
    );
};
export default RebalancingPanel;
