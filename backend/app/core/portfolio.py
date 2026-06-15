from .pricer import BlackScholesPricer

class Position:
    def __init__(self, option_type, strike, expiry, quantity):
        self.option_type = option_type
        self.strike = strike
        self.expiry = expiry
        self.quantity = quantity

class PortfolioManager:
    def __init__(self):
        self.positions = []
        self.delta_hedge_shares = 0
        self.risk_free_rate = 0.05
        
    def add_position(self, option_type, strike, expiry, quantity):
        self.positions.append(Position(option_type, strike, expiry, quantity))
        
    def set_hedge(self, shares):
        self.delta_hedge_shares = shares

    def calculate_greeks(self, S, sigma):
        total_gamma = 0.0
        total_delta = self.delta_hedge_shares
        total_theta = 0.0
        total_vega = 0.0
        
        for pos in self.positions:
            gamma = BlackScholesPricer.gamma(S, pos.strike, pos.expiry, self.risk_free_rate, sigma)
            delta = BlackScholesPricer.delta(S, pos.strike, pos.expiry, self.risk_free_rate, sigma, pos.option_type)
            theta = BlackScholesPricer.theta(S, pos.strike, pos.expiry, self.risk_free_rate, sigma, pos.option_type)
            vega = BlackScholesPricer.vega(S, pos.strike, pos.expiry, self.risk_free_rate, sigma)
            
            total_gamma += gamma * pos.quantity
            total_delta += delta * pos.quantity
            total_theta += theta * pos.quantity
            total_vega += vega * pos.quantity
            
        return {
            "gamma": total_gamma,
            "delta": total_delta,
            "theta": total_theta,
            "vega": total_vega
        }
