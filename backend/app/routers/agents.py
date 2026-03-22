from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.auth import get_current_active_user
from app.models.models import User, Agent, Organization
from app.schemas.schemas import AgentCreate, AgentUpdate, Agent

router = APIRouter(prefix="/agents", tags=["agents"])

@router.post("/", response_model=Agent)
def create_agent(
    agent: AgentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization (assuming first organization for now)
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    if not user_org:
        raise HTTPException(status_code=400, detail="User must belong to an organization")

    db_agent = Agent(
        **agent.dict(),
        created_by_id=current_user.id,
        organization_id=user_org.id
    )
    db.add(db_agent)
    db.commit()
    db.refresh(db_agent)
    return db_agent

@router.get("/", response_model=List[Agent])
def read_agents(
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

    agents = db.query(Agent).filter(Agent.organization_id == user_org.id).offset(skip).limit(limit).all()
    return agents

@router.get("/{agent_id}", response_model=Agent)
def read_agent(
    agent_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    agent = db.query(Agent).filter(
        Agent.id == agent_id,
        Agent.organization_id == user_org.id
    ).first()

    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    return agent

@router.put("/{agent_id}", response_model=Agent)
def update_agent(
    agent_id: int,
    agent_update: AgentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    agent = db.query(Agent).filter(
        Agent.id == agent_id,
        Agent.organization_id == user_org.id
    ).first()

    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")

    for field, value in agent_update.dict(exclude_unset=True).items():
        setattr(agent, field, value)

    db.commit()
    db.refresh(agent)
    return agent

@router.delete("/{agent_id}")
def delete_agent(
    agent_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    agent = db.query(Agent).filter(
        Agent.id == agent_id,
        Agent.organization_id == user_org.id
    ).first()

    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")

    db.delete(agent)
    db.commit()
    return {"message": "Agent deleted successfully"}