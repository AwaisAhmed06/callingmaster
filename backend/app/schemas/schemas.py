from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    full_name: Optional[str] = None
    is_active: Optional[bool] = None

class User(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Organization schemas
class OrganizationBase(BaseModel):
    name: str
    domain: str

class OrganizationCreate(OrganizationBase):
    pass

class Organization(OrganizationBase):
    id: int
    is_active: bool
    subscription_plan: str
    created_at: datetime

    class Config:
        from_attributes = True

# Agent schemas
class AgentBase(BaseModel):
    name: str
    description: Optional[str] = None
    voice_id: str = "alloy"
    language: str = "en"
    prompt: str
    first_message: Optional[str] = None
    system_message: Optional[str] = None
    model: str = "gpt-3.5-turbo"
    temperature: float = 0.7
    max_tokens: int = 150

class AgentCreate(AgentBase):
    pass

class AgentUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    voice_id: Optional[str] = None
    language: Optional[str] = None
    prompt: Optional[str] = None
    first_message: Optional[str] = None
    system_message: Optional[str] = None
    model: Optional[str] = None
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None
    is_active: Optional[bool] = None

class Agent(AgentBase):
    id: int
    vapi_assistant_id: Optional[str]
    is_active: bool
    created_by_id: int
    organization_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Campaign schemas
class CampaignBase(BaseModel):
    name: str
    description: Optional[str] = None
    agent_id: int
    contact_list: List[Dict[str, Any]]
    schedule: Optional[Dict[str, Any]] = None
    settings: Optional[Dict[str, Any]] = None

class CampaignCreate(CampaignBase):
    pass

class CampaignUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    contact_list: Optional[List[Dict[str, Any]]] = None
    schedule: Optional[Dict[str, Any]] = None
    settings: Optional[Dict[str, Any]] = None

class Campaign(CampaignBase):
    id: int
    organization_id: int
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Call schemas
class CallBase(BaseModel):
    phone_number: str

class CallCreate(CallBase):
    agent_id: int
    campaign_id: Optional[int] = None

class Call(CallBase):
    id: int
    vapi_call_id: Optional[str]
    agent_id: int
    campaign_id: Optional[int]
    status: str
    duration: Optional[int]
    cost: float
    transcript: Optional[str]
    recording_url: Optional[str]
    metadata: Dict[str, Any]
    started_at: Optional[datetime]
    ended_at: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True

# Integration schemas
class IntegrationBase(BaseModel):
    type: str
    name: str
    config: Dict[str, Any]

class IntegrationCreate(IntegrationBase):
    pass

class Integration(IntegrationBase):
    id: int
    organization_id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str