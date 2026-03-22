from typing import List
import httpx
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.auth import get_current_active_user
from app.models.models import User, Call, Agent, Campaign, Organization
from app.schemas.schemas import CallCreate, Call
import os
from dotenv import load_dotenv

load_dotenv()

VAPI_API_KEY = os.getenv("VAPI_API_KEY")
VAPI_BASE_URL = "https://api.vapi.ai"

router = APIRouter(prefix="/calls", tags=["calls"])

@router.post("/", response_model=Call)
def create_call(
    call: CallCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    if not user_org:
        raise HTTPException(status_code=400, detail="User must belong to an organization")

    # Verify agent belongs to organization
    agent = db.query(Agent).filter(
        Agent.id == call.agent_id,
        Agent.organization_id == user_org.id
    ).first()

    if not agent:
        raise HTTPException(status_code=400, detail="Agent not found or doesn't belong to your organization")

    # Verify campaign belongs to organization (if provided)
    if call.campaign_id:
        campaign = db.query(Campaign).filter(
            Campaign.id == call.campaign_id,
            Campaign.organization_id == user_org.id
        ).first()
        if not campaign:
            raise HTTPException(status_code=400, detail="Campaign not found or doesn't belong to your organization")

    # Create call record
    db_call = Call(
        phone_number=call.phone_number,
        agent_id=call.agent_id,
        campaign_id=call.campaign_id
    )
    db.add(db_call)
    db.commit()
    db.refresh(db_call)

    # Initiate call with Vapi.ai in background
    background_tasks.add_task(initiate_vapi_call, db_call.id, agent.vapi_assistant_id, call.phone_number)

    return db_call

async def initiate_vapi_call(call_id: int, assistant_id: str, phone_number: str):
    """Initiate call with Vapi.ai"""
    if not assistant_id:
        return  # Skip if no Vapi assistant ID

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                f"{VAPI_BASE_URL}/call",
                headers={
                    "Authorization": f"Bearer {VAPI_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "phoneNumber": phone_number,
                    "assistantId": assistant_id
                }
            )

            if response.status_code == 200:
                call_data = response.json()
                # Update call record with Vapi call ID
                # Note: In production, you'd want to update the database here
                print(f"Call initiated: {call_data}")
            else:
                print(f"Failed to initiate call: {response.text}")

        except Exception as e:
            print(f"Error initiating call: {e}")

@router.get("/", response_model=List[Call])
def read_calls(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    if not user_org:
        return []

    # Get calls for agents in the organization
    calls = db.query(Call).join(Agent).filter(
        Agent.organization_id == user_org.id
    ).offset(skip).limit(limit).all()

    return calls

@router.get("/{call_id}", response_model=Call)
def read_call(
    call_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    call = db.query(Call).join(Agent).filter(
        Call.id == call_id,
        Agent.organization_id == user_org.id
    ).first()

    if not call:
        raise HTTPException(status_code=404, detail="Call not found")
    return call

@router.post("/webhook")
async def vapi_webhook(request: dict):
    """Handle Vapi.ai webhooks for call events"""
    event = request.get("event")
    call_id = request.get("call", {}).get("id")

    if event == "call.ended":
        # Update call record with completion data
        print(f"Call {call_id} ended: {request}")
        # In production, update database with transcript, duration, cost, etc.

    return {"status": "ok"}