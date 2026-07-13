from sqlalchemy import Column, Integer, Float, String
from .database import Base


class Analysis(Base):

    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)

    rainfall = Column(Float)
    temperature = Column(Float)
    groundwater = Column(Float)
    pollution = Column(Float)
    demand = Column(Float)
    storage = Column(Float)
    leakage = Column(Float)
    population = Column(Float)

    risk_score = Column(Float)
    risk_level = Column(String)

    ml_prediction = Column(String)
    ml_confidence = Column(Float)