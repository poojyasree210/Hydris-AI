from pydantic import BaseModel


class BasinInput(BaseModel):
    rainfall: float
    temperature: float
    groundwater: float
    pollution: float

    demand: float
    storage: float
    leakage: float
    population: float