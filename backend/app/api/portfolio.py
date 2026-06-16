from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class OptionPosition(BaseModel):
    option_type: str
    strike: float
    expiry: float
    quantity: int

class TrackRequest(BaseModel):
    stock_price: float
    implied_volatility: float
    positions: List[OptionPosition]
    hedge_shares: int

@router.post("/track")
def track_portfolio(req: TrackRequest):
    from app.core.portfolio import PortfolioManager
    pm = PortfolioManager()
    for p in req.positions:
        pm.add_position(p.option_type, p.strike, p.expiry, p.quantity)
    pm.set_hedge(req.hedge_shares)
    
    greeks = pm.calculate_greeks(req.stock_price, req.implied_volatility)
    return {"status": "success", "greeks": greeks}
