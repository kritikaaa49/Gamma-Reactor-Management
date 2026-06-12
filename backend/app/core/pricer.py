import numpy as np
from scipy.stats import norm

class BlackScholesPricer:
    @staticmethod
    def d1(S, K, T, r, sigma):
        if T <= 0:
            T = 1e-5
        return (np.log(S / K) + (r + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
        
    @staticmethod
    def d2(S, K, T, r, sigma):
        if T <= 0:
            T = 1e-5
        return BlackScholesPricer.d1(S, K, T, r, sigma) - sigma * np.sqrt(T)
        
    @classmethod
    def call_price(cls, S, K, T, r, sigma):
        if T <= 0:
            return max(0.0, S - K)
        d1 = cls.d1(S, K, T, r, sigma)
        d2 = cls.d2(S, K, T, r, sigma)
        return S * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)
        
    @classmethod
    def put_price(cls, S, K, T, r, sigma):
        if T <= 0:
            return max(0.0, K - S)
        d1 = cls.d1(S, K, T, r, sigma)
        d2 = cls.d2(S, K, T, r, sigma)
        return K * np.exp(-r * T) * norm.cdf(-d2) - S * norm.cdf(-d1)
        
    @classmethod
    def delta(cls, S, K, T, r, sigma, option_type="call"):
        if T <= 0:
            if option_type == "call":
                return 1.0 if S >= K else 0.0
            else:
                return -1.0 if S <= K else 0.0
                
        d1 = cls.d1(S, K, T, r, sigma)
        if option_type == "call":
            return norm.cdf(d1)
        else:
            return norm.cdf(d1) - 1.0
            
    @classmethod
    def gamma(cls, S, K, T, r, sigma):
        if T <= 0:
            return 0.0
        d1 = cls.d1(S, K, T, r, sigma)
        return norm.pdf(d1) / (S * sigma * np.sqrt(T))
        
    @classmethod
    def theta(cls, S, K, T, r, sigma, option_type="call"):
        if T <= 0:
            return 0.0
        d1 = cls.d1(S, K, T, r, sigma)
        d2 = cls.d2(S, K, T, r, sigma)
        
        term1 = -(S * norm.pdf(d1) * sigma) / (2 * np.sqrt(T))
        if option_type == "call":
            term2 = -r * K * np.exp(-r * T) * norm.cdf(d2)
            return (term1 + term2) / 365.0 # Per day
        else:
            term2 = r * K * np.exp(-r * T) * norm.cdf(-d2)
            return (term1 + term2) / 365.0
            
    @classmethod
    def vega(cls, S, K, T, r, sigma):
        if T <= 0:
            return 0.0
        d1 = cls.d1(S, K, T, r, sigma)
        # Vega per 1% change in volatility
        return S * norm.pdf(d1) * np.sqrt(T) / 100.0
