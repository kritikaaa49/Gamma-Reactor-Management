import numpy as np

def simulate_gbm_path(S0, mu, sigma, T, dt):
    """
    Simulate a single Geometric Brownian Motion path.
    """
    if dt <= 0:
        raise ValueError("Time step dt must be positive.")
    N = int(T / dt)
    t = np.linspace(0, T, N+1)
    W = np.random.standard_normal(size=N+1) 
    W[0] = 0
    W = np.cumsum(W)*np.sqrt(dt)
    
    X = (mu - 0.5 * sigma**2) * t + sigma * W 
    S = S0 * np.exp(X)
    return t, S
