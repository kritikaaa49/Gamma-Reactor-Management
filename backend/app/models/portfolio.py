from sqlalchemy import Column, Integer, String, Float, DateTime
from .database import Base
from datetime import datetime

class PortfolioState(Base):
    __tablename__ = "portfolio_states"
    
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    stock_price = Column(Float)
    implied_volatility = Column(Float)
    total_gamma = Column(Float)
    total_delta = Column(Float)
    total_theta = Column(Float)
    net_pnl = Column(Float, default=0.0)

class TradeLog(Base):
    __tablename__ = "trade_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    shares_traded = Column(Integer)
    price = Column(Float)
    transaction_cost = Column(Float)
    reason = Column(String)
