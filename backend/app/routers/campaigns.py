from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.auth import get_current_active_user
from app.models.models import User, Campaign, Organization, Agent
from app.schemas.schemas import CampaignCreate, CampaignUpdate, Campaign

router = APIRouter(prefix="/campaigns", tags=["campaigns"])

@router.post("/", response_model=Campaign)
def create_campaign(
    campaign: CampaignCreate,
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
        Agent.id == campaign.agent_id,
        Agent.organization_id == user_org.id
    ).first()

    if not agent:
        raise HTTPException(status_code=400, detail="Agent not found or doesn't belong to your organization")

    db_campaign = Campaign(
        **campaign.dict(),
        organization_id=user_org.id
    )
    db.add(db_campaign)
    db.commit()
    db.refresh(db_campaign)
    return db_campaign

@router.get("/", response_model=List[Campaign])
def read_campaigns(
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

    campaigns = db.query(Campaign).filter(Campaign.organization_id == user_org.id).offset(skip).limit(limit).all()
    return campaigns

@router.get("/{campaign_id}", response_model=Campaign)
def read_campaign(
    campaign_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.organization_id == user_org.id
    ).first()

    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return campaign

@router.put("/{campaign_id}", response_model=Campaign)
def update_campaign(
    campaign_id: int,
    campaign_update: CampaignUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.organization_id == user_org.id
    ).first()

    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")

    for field, value in campaign_update.dict(exclude_unset=True).items():
        setattr(campaign, field, value)

    db.commit()
    db.refresh(campaign)
    return campaign

@router.delete("/{campaign_id}")
def delete_campaign(
    campaign_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Get user's organization
    user_org = db.query(Organization).filter(
        Organization.users.contains(current_user)
    ).first()

    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.organization_id == user_org.id
    ).first()

    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")

    db.delete(campaign)
    db.commit()
    return {"message": "Campaign deleted successfully"}