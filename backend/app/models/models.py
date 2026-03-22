from sqlalchemy import Column, Integer, String, DateTime, Boolean, Text, ForeignKey, Float, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    is_active = Column(Boolean, default=True)
    is_superuser = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    organizations = relationship("Organization", secondary="user_organizations", back_populates="users")
    agents = relationship("Agent", back_populates="created_by")

class Organization(Base):
    __tablename__ = "organizations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    domain = Column(String, unique=True)
    is_active = Column(Boolean, default=True)
    subscription_plan = Column(String, default="free")  # free, starter, pro, enterprise
    stripe_customer_id = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    users = relationship("User", secondary="user_organizations", back_populates="organizations")
    agents = relationship("Agent", back_populates="organization")
    campaigns = relationship("Campaign", back_populates="organization")

class UserOrganization(Base):
    __tablename__ = "user_organizations"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"), primary_key=True)
    role = Column(String, default="member")  # owner, admin, member

class Agent(Base):
    __tablename__ = "agents"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    description = Column(Text, nullable=True)
    vapi_assistant_id = Column(String, nullable=True)  # Vapi.ai assistant ID
    voice_id = Column(String, default="alloy")  # OpenAI voice
    language = Column(String, default="en")
    prompt = Column(Text)
    first_message = Column(Text, nullable=True)
    system_message = Column(Text, nullable=True)
    model = Column(String, default="gpt-3.5-turbo")
    temperature = Column(Float, default=0.7)
    max_tokens = Column(Integer, default=150)
    is_active = Column(Boolean, default=True)
    created_by_id = Column(Integer, ForeignKey("users.id"))
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    created_by = relationship("User", back_populates="agents")
    organization = relationship("Organization", back_populates="agents")
    campaigns = relationship("Campaign", back_populates="agent")
    calls = relationship("Call", back_populates="agent")

class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    description = Column(Text, nullable=True)
    agent_id = Column(Integer, ForeignKey("agents.id"))
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    status = Column(String, default="draft")  # draft, active, paused, completed
    contact_list = Column(JSON)  # List of phone numbers and contact info
    schedule = Column(JSON, nullable=True)  # Scheduling configuration
    settings = Column(JSON, default=dict)  # Campaign settings
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    agent = relationship("Agent", back_populates="campaigns")
    organization = relationship("Organization", back_populates="campaigns")
    calls = relationship("Call", back_populates="campaign")

class Call(Base):
    __tablename__ = "calls"

    id = Column(Integer, primary_key=True, index=True)
    vapi_call_id = Column(String, nullable=True)  # Vapi.ai call ID
    agent_id = Column(Integer, ForeignKey("agents.id"))
    campaign_id = Column(Integer, ForeignKey("campaigns.id"), nullable=True)
    phone_number = Column(String)
    status = Column(String, default="pending")  # pending, ringing, in-progress, completed, failed
    duration = Column(Integer, nullable=True)  # in seconds
    cost = Column(Float, default=0.0)
    transcript = Column(Text, nullable=True)
    recording_url = Column(String, nullable=True)
    metadata = Column(JSON, default=dict)
    started_at = Column(DateTime, nullable=True)
    ended_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    agent = relationship("Agent", back_populates="calls")
    campaign = relationship("Campaign", back_populates="calls")

class Integration(Base):
    __tablename__ = "integrations"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    type = Column(String)  # zapier, make, twilio, google_calendar, etc.
    name = Column(String)
    config = Column(JSON)  # API keys, settings, etc.
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    organization = relationship("Organization")