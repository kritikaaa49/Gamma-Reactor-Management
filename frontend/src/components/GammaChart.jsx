import React from 'react';
import Plot from 'react-plotly.js';

const GammaChart = ({ gamma, currentPrice }) => {
    // Generate curve for illustration based on current gamma
    const prices = Array.from({length: 40}, (_, i) => currentPrice - 20 + i);
    const gammaValues = prices.map(p => gamma * Math.exp(-Math.pow(p - currentPrice, 2) / 50));

    return (
        <div className="glass-panel">
            <h3 style={{marginTop: 0}}>Gamma Profile</h3>
            <Plot
                data={[
                    {
                        x: prices,
                        y: gammaValues,
                        type: 'scatter',
                        mode: 'lines',
                        marker: {color: '#10b981'},
                        fill: 'tozeroy'
                    }
                ]}
                layout={{
                    autosize: true,
                    paper_bgcolor: 'transparent',
                    plot_bgcolor: 'transparent',
                    font: { color: '#94a3b8' },
                    margin: { t: 10, l: 30, r: 10, b: 30 },
                    xaxis: { gridcolor: 'rgba(255,255,255,0.1)' },
                    yaxis: { gridcolor: 'rgba(255,255,255,0.1)' }
                }}
                useResizeHandler={true}
                style={{ width: '100%', height: '250px' }}
            />
        </div>
    );
};
export default GammaChart;
