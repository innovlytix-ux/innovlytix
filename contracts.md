# Innovlytix Backend Integration Contracts

## Overview
This document outlines the API contracts and integration protocols for connecting the Innovlytix frontend with the backend services.

## Current Mock Data Location
- **File**: `/app/frontend/src/mock.js`
- **Purpose**: Contains static data for testimonials, services, pricing, and contact information
- **Integration**: Frontend currently uses mock data for demonstration

## API Endpoints to Implement

### 1. Contact Form Submission
**Endpoint**: `POST /api/contact-submission`
**Purpose**: Handle contact form submissions from website

**Request Body**:
```json
{
  "name": "string (required)",
  "email": "string (required, email format)",
  "phone": "string (required)",
  "company": "string (required)",
  "reportType": "string (required)",
  "pricingTier": "string (required)",
  "message": "string (optional)",
  "timestamp": "ISO string (auto-generated)",
  "source": "website"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Submission received successfully",
  "submissionId": "unique_id",
  "estimatedResponse": "2 hours"
}
```

### 2. Get All Submissions (Admin)
**Endpoint**: `GET /api/contact-submissions`
**Purpose**: Retrieve all contact form submissions for admin review

**Response**:
```json
{
  "submissions": [
    {
      "id": "unique_id",
      "name": "string",
      "email": "string",
      "phone": "string",
      "company": "string",
      "reportType": "string", 
      "pricingTier": "string",
      "message": "string",
      "timestamp": "ISO string",
      "status": "new|contacted|in_progress|completed"
    }
  ],
  "total": "number"
}
```

## Database Schema

### ContactSubmissions Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  phone: String (required),
  company: String (required),
  reportType: String (required),
  pricingTier: String (required),
  message: String (optional),
  timestamp: Date (default: now),
  status: String (default: "new", enum: ["new", "contacted", "in_progress", "completed"]),
  source: String (default: "website"),
  responseTime: Date (optional),
  assignedExpert: String (optional),
  notes: String (optional)
}
```

## Frontend Integration Changes Required

### ContactSection.jsx
- **Current**: Saves to localStorage for demo
- **Update**: Replace mock submission with actual API call
- **Endpoint**: POST to `${BACKEND_URL}/api/contact-submission`
- **Error Handling**: Show user-friendly error messages
- **Success**: Display confirmation with submission ID

### Form Validation
- **Frontend**: Basic HTML5 validation (already implemented)
- **Backend**: Server-side validation for data integrity
- **Email**: Format validation and duplicate checking
- **Phone**: Format validation
- **Required Fields**: Name, email, phone, company, reportType, pricingTier

## Email Notifications (Future Enhancement)
- Send confirmation email to user
- Send notification email to admin team
- Include submission details and next steps
- Use email template system

## Security Considerations
- Input sanitization for all form fields
- Rate limiting for form submissions
- CORS configuration for frontend domain
- Data validation and error handling
- No sensitive data storage without encryption

## Mock Data Migration
- Testimonials, services, pricing remain static in mock.js
- Contact form becomes dynamic with database integration
- Blog content remains static (no CMS required initially)
- Statistics can be calculated from database in future

## Testing Requirements
1. Form submission with valid data
2. Form submission with invalid data
3. Error handling for server failures
4. Database connectivity testing
5. Email field validation
6. Rate limiting verification

## Deployment Notes
- Ensure MongoDB connection is stable
- Set up proper error logging
- Configure email service for notifications
- Set up admin dashboard for viewing submissions
- Implement backup strategy for submissions data

## Future Enhancements
1. Admin dashboard for managing submissions
2. Email automation system
3. CRM integration
4. Analytics and reporting
5. File upload capability for AI reports
6. User authentication for clients
7. Project tracking system