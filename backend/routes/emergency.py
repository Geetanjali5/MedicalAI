from fastapi import APIRouter
from typing import List, Dict

router = APIRouter(prefix="/emergency", tags=["State Emergency Helpline Directory"])

STATE_EMERGENCY_DATA = [
    {
        "state": "Karnataka",
        "region": "India - South",
        "ambulance": "108",
        "central_emergency": "112",
        "health_helpline": "104 (Arogyavani)",
        "police": "100 / 112",
        "women_helpline": "1091",
        "disaster": "1077"
    },
    {
        "state": "Maharashtra",
        "region": "India - West",
        "ambulance": "108 (MEMS)",
        "central_emergency": "112",
        "health_helpline": "104",
        "police": "100",
        "women_helpline": "1091 / 103",
        "disaster": "1077"
    },
    {
        "state": "Delhi (NCR)",
        "region": "India - North",
        "ambulance": "102 / 108",
        "central_emergency": "112",
        "health_helpline": "104 / 011-22307145",
        "police": "100 / 112",
        "women_helpline": "1091 / 181",
        "disaster": "1077"
    },
    {
        "state": "Tamil Nadu",
        "region": "India - South",
        "ambulance": "108",
        "central_emergency": "112",
        "health_helpline": "104",
        "police": "100",
        "women_helpline": "181 / 1091",
        "disaster": "1077"
    },
    {
        "state": "California",
        "region": "United States",
        "ambulance": "911",
        "central_emergency": "911",
        "health_helpline": "1-800-222-1222 (Poison Control)",
        "police": "911",
        "women_helpline": "1-800-799-SAFE (7233)",
        "disaster": "311 / 211"
    }
]

@router.get("/directory")
def get_emergency_directory():
    """Returns state-specific emergency helpline dispatch numbers."""
    return STATE_EMERGENCY_DATA
