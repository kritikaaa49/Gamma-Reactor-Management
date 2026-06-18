from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class PnLRequest(BaseModel):
    start_price: float
    end_price: float
    gamma: float
    theta: float
    days_elapsed: float
    transaction_costs: float

@router.post("/attribution")
def calculate_pnl(req: PnLRequest):
    ds = req.end_price - req.start_price
    pnl_gamma = 0.5 * req.gamma * (ds ** 2)
    pnl_theta = req.theta * req.days_elapsed
    
    net_pnl = pnl_gamma + pnl_theta - req.transaction_costs
    
    return {
        "pnl_gamma": pnl_gamma,
        "pnl_theta": pnl_theta,
        "transaction_costs": req.transaction_costs,
        "net_pnl": net_pnl,
        "efficiency": (pnl_gamma - req.transaction_costs) / pnl_gamma if pnl_gamma != 0 else 0
    }
