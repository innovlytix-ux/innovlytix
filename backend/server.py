from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List
import uuid
from datetime import datetime, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    company: str
    reportType: str
    pricingTier: str
    message: str = ""
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = Field(default="new")
    source: str = Field(default="website")

class ContactSubmissionCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., pattern=r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')
    phone: str = Field(..., min_length=10, max_length=20)
    company: str = Field(..., min_length=2, max_length=100)
    reportType: str = Field(..., min_length=1)
    pricingTier: str = Field(..., min_length=1)
    message: str = Field(default="", max_length=1000)

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

@api_router.post("/contact-submission", response_model=dict)
async def create_contact_submission(submission: ContactSubmissionCreate):
    try:
        # Create submission object
        submission_dict = submission.dict()
        submission_obj = ContactSubmission(**submission_dict)
        
        # Check for duplicate email in recent submissions (last 24 hours)
        recent_cutoff = datetime.utcnow() - timedelta(hours=24)
        existing_submission = await db.contact_submissions.find_one({
            "email": submission.email,
            "timestamp": {"$gte": recent_cutoff}
        })
        
        if existing_submission:
            logger.warning(f"Duplicate submission attempt from email: {submission.email}")
            return {
                "success": False,
                "message": "A submission from this email was already received in the last 24 hours. Our team will contact you soon.",
                "submissionId": None
            }
        
        # Insert into database
        result = await db.contact_submissions.insert_one(submission_obj.dict())
        
        logger.info(f"New contact submission received from {submission.name} ({submission.email})")
        
        return {
            "success": True,
            "message": "Submission received successfully! Our team will contact you within 2 hours during business hours.",
            "submissionId": submission_obj.id,
            "estimatedResponse": "2 hours during business hours"
        }
        
    except Exception as e:
        logger.error(f"Error processing contact submission: {str(e)}")
        return {
            "success": False,
            "message": "An error occurred while processing your submission. Please try again or contact us directly at contact@innovlytix.com",
            "submissionId": None
        }

@api_router.get("/contact-submissions", response_model=dict)
async def get_contact_submissions(skip: int = 0, limit: int = 50):
    try:
        # Get total count
        total = await db.contact_submissions.count_documents({})
        
        # Get submissions with pagination, sorted by most recent
        submissions = await db.contact_submissions.find().sort("timestamp", -1).skip(skip).limit(limit).to_list(limit)
        
        # Convert ObjectId to string and format response
        formatted_submissions = []
        for submission in submissions:
            submission['_id'] = str(submission['_id'])
            formatted_submissions.append(submission)
        
        return {
            "success": True,
            "submissions": formatted_submissions,
            "total": total,
            "skip": skip,
            "limit": limit
        }
        
    except Exception as e:
        logger.error(f"Error retrieving contact submissions: {str(e)}")
        return {
            "success": False,
            "message": "Error retrieving submissions",
            "submissions": [],
            "total": 0
        }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
