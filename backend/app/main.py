from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import portfolio, rebalance, pnl

app = FastAPI(
    title="Gamma Reactor API",
    description="Backend API for the Gamma Scalping Training Simulator",
    version="1.0.0"
)

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(portfolio.router, prefix="/api/v1/portfolio", tags=["Portfolio"])
app.include_router(rebalance.router, prefix="/api/v1/rebalance", tags=["Rebalance"])
app.include_router(pnl.router, prefix="/api/v1/gamma", tags=["PnL"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Gamma Reactor API"}
