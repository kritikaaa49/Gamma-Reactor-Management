import React from 'react';

const XPBadge = ({ xp, level }) => {
    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: 'linear-gradient(45deg, #3b82f6, #10b981)',
            padding: '8px 16px',
            borderRadius: '20px',
            color: 'white',
            fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <span style={{ marginRight: '8px' }}>🏆 Lvl {level}</span>
            <span>{xp} XP</span>
        </div>
    );
};
export default XPBadge;
