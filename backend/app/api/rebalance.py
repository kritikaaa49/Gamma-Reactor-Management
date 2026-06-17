from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class RebalanceRequest(BaseModel):
    current_delta: float
    gamma: float
    transaction_cost_per_share: float
    stock_price: float

@router.post("/optimize")
def optimize_rebalance(req: RebalanceRequest):
    import math
    if req.gamma <= 0 or req.stock_price <= 0:
        threshold = 0.0
    else:
        try:
            threshold = math.sqrt((2 * req.transaction_cost_per_share) / (req.gamma * req.stock_price))
        except ValueError:
            threshold = 0.0
            
    needs_rebalance = abs(req.current_delta) > (threshold * req.stock_price * 100)
    
    return {
        "threshold": threshold,
        "needs_rebalance": needs_rebalance,
        "recommended_trade": -req.current_delta if needs_rebalance else 0
    }
