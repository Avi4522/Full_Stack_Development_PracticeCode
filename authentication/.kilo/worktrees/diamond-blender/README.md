# Real Estate Automation SaaS

Pre-configured workflow automations for real estate agents powered by n8n, HubSpot, DocuSign, Gmail, Calendly, and Google Sheets.

## Overview

This SaaS provides 4 automated workflows:
1. **Lead Follow-up** - Automatically sends personalized intro emails to new HubSpot contacts
2. **DocuSign Trigger** - Sends offer documents when deal stage reaches "offer_accepted"
3. **Nurture Sequence** - 6-email drip campaign for unresponsive leads
4. **Closed Deal** - Post-closing review requests, referral list, and 6-month check-ins

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Accounts: HubSpot, DocuSign, Google Workspace, Calendly

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd realestate-automation
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and fill in:
- `N8N_USER` and `N8N_PASSWORD` - Your n8n admin credentials
- `N8N_API_KEY` - Generate in n8n: Settings > API Key
- Your HubSpot Private App token
- Your DocuSign account and template IDs
- Your Gmail OAuth credentials
- Your Calendly webhook URL
- Your Google Sheets ID

### 3. Start Docker Services

```bash
docker-compose up -d
```

Services:
- **n8n**: http://localhost:5678
- **Dashboard**: http://localhost:3000

### 4. Open Dashboard and Onboard First Client

Navigate to http://localhost:3000 and fill in the onboarding form with all required credentials. The system will:
- Validate each credential via test API calls
- Write a client-specific `.env` file to `clients/{agent-slug}/.env`
- Activate all 4 workflows in n8n with the client's credentials

## HubSpot Setup

### Create Private App for API Access

1. Go to **Settings** > **Integrations** > **Private Apps**
2. Click **Create new private app**
3. Name: "Real Estate Automation"
4. Scopes needed:
   - `crm.objects.contacts.read`
   - `crm.objects.contacts.write`
   - `crm.objects.deals.read`
   - `crm.objects.deals.write`
   - `crm.schemas.contacts.read`
   - `crm.schemas.deals.read`
5. Copy the **Access Token**

### Find Deal Stage IDs

1. Go to **Settings** > **Objects** > **Deals** > **Pipelines**
2. Click on your pipeline
3. Right-click > Inspect on a stage to find the internal name, or:
   - Use the HubSpot API: `GET /crm/v3/pipelines/deals`
   - Look for `displayName` and internal stage names like:
     - `appointmentscheduled`
     - `qualifiedtobuy`
     - `offeraccepted` (use this for DocuSign trigger)
     - `closedwon`

### Create Custom Properties

In HubSpot, create these properties:

**Contact Properties:**
| Property | Type | Options |
|----------|------|---------|
| property_type | Single select | buyer, seller, renter |
| nurture_sequence_status | Single line text | active, stopped_booked, stopped_replied |
| six_month_check_in_date | Date | - |
| referral_status | Single line text | pending, referred, completed |

**Deal Properties:**
| Property | Type |
|----------|------|
| property_address | Single line text |
| docusign_sent | Single checkbox |
| docusign_sent_date | Date |
| first_activity_date | Date |
| docusign_envelope_id | Single line text |

## DocuSign Setup

### Get Account ID

1. Log into DocuSign Admin: https://admin.docusign.com/
2. Go to **Settings** > **API Information**
3. Copy the **Account ID**

### Create Template

1. Go to **Templates** > **New** > **Create Template**
2. Add these **text tabs** (matching exactly):
   - `PropertyAddress`
   - `SalePrice`
   - `CloseDate`
   - `BuyerName`
   - `BuyerEmail`
   - `AgentName`
   - `AgentEmail`
3. Set the role name to "Buyer"
4. Save and copy the **Template ID**

### Switch to Production

To move from sandbox to production:

1. Update `DOCUSIGN_BASE_URL` in `.env`:
   ```bash
   # Sandbox
   DOCUSIGN_BASE_URL=https://demo.docusign.net/restapi

   # Production
   DOCUSIGN_BASE_URL=https://na4.docusign.net/restapi
   ```
2. Get production credentials from https://admin.docusign.com/
3. Update your DocuSign integration key for production
4. Update `docusignTemplateId` in client configuration

## Google Sheets Setup

1. Create a new Google Sheet
2. Create two sheets (tabs):
   - `deals` - Columns: Deal Name, Address, Amount, Sent Date
   - `referral-list` - Columns: Name, Email, Phone, Property, Amount, Close Date
3. Share with "Editor" access to your service account
4. Copy the **Spreadsheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit
   #                                        ^^^^^^^^^ This is your ID
   ```

## Calendly Setup

1. Create a Calendly account
2. Create an event type for consultations
3. Get your booking URL: `https://calendly.com/your-name/consultation`

### Set Up Webhook in n8n

1. In n8n, create a new workflow
2. Add a **Webhook** node
3. Copy the webhook URL
4. In Calendly: **Account Settings** > **Integrations** > **Webhooks**
5. Add the webhook URL
6. Subscribe to events:
   - `invitee.created`
   - `invitee.canceled`

## Dashboard Usage

### Onboarding a New Agent

1. Open http://localhost:3000
2. Fill in all required credentials
3. Click "Go Live"
4. Watch the progress indicator as each workflow activates
5. Credentials are saved to `clients/{agent-slug}/.env`

### Adding a New DocuSign Template

1. Create template in DocuSign with required text tabs
2. Add the template ID to client's configuration
3. Reactivate the workflow in n8n

### Finding HubSpot Deal Stage IDs

```bash
# Use HubSpot API to list all deal stages
curl -X GET "https://api.hubapi.com/crm/v3/pipelines/deals" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Project Structure

```
realestate-automation/
├── workflows/           # n8n workflow JSONs (importable)
│   ├── lead-followup.json
│   ├── docusign-trigger.json
│   ├── nurture-sequence.json
│   └── closed-deal.json
├── templates/           # Email HTML templates
│   ├── intro-email.html
│   ├── followup-email.html
│   ├── review-request.html
│   └── nurture-*.html
├── dashboard/           # Node.js onboarding dashboard
│   ├── server.js
│   ├── index.html
│   └── package.json
├── clients/             # Per-client configurations
│   └── {agent-slug}/
│       ├── .env
│       └── onboarding.json
├── docker-compose.yml
├── .env.example
└── README.md
```

## Troubleshooting

### n8n Not Starting

Check logs: `docker-compose logs n8n`

### Credential Validation Failures

- Verify API tokens haven't expired
- Check API permissions/scopes
- Ensure correct base URLs (sandbox vs production)

### Workflow Not Triggering

- Verify webhook URLs are correct in HubSpot
- Check n8n workflow is "Active"
- Review n8n execution logs

## License

MIT"# frontend" 
