# EAGRACO Digital Ecosystem Demonstration

**Owner during demonstration:** MOSH Digital Studios  
**Client:** EAGRACO Company Limited  
**Status:** Prototype / management demonstration  
**Repository:** `hassanmosh5/mosh`  
**Branch:** `eagraco-digital-demo`  
**Application route:** `/eagraco`  
**Vercel project:** `eagraco-digital-demo`

## Purpose

A working concept to demonstrate how EAGRACO can present its construction and engineering services, capture prospective customer enquiries, and manage project and sales activity through a connected digital experience.

## Included modules

1. **Corporate website** — company introduction, service catalogue, illustrative project gallery, enquiry/quotation form and published contact details.
2. **Management dashboard** — sample overview metrics, project register, quotation pipeline, customer directory and activity feed.
3. **WhatsApp assistant simulator** — sample customer conversation, service information, lead qualification prompts and handover messaging.

## Prototype boundaries

- All dashboard records, project examples, budgets, performance metrics and customer identities are fictional sample data.
- The project gallery uses illustrative stock photography and must be replaced with EAGRACO-approved project photography before public launch.
- The enquiry form runs locally in the browser and does not transmit customer information.
- The WhatsApp assistant is a conversation simulator; it is not connected to the WhatsApp Business Platform and does not send messages.
- No live customer database, financial records, project records or external business systems are connected.
- The site is marked as a MOSH Digital Studios demonstration.

## Run locally

This route is part of the existing MOSH Next.js application.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000/eagraco`.

## Production readiness checklist

Before production use, agree and implement:

- EAGRACO-approved company copy, logo, colours and project photography.
- Final service descriptions and responsible department contacts.
- Real enquiry submission endpoint, consent notice and privacy policy.
- Authentication, role permissions and audit logging for the management dashboard.
- Persistent database and verified data import.
- WhatsApp Business Platform provider, approved templates, webhook and human handover.
- Secure hosting, backups, monitoring and staff training.
- Written commercial agreement, acceptance criteria and handover plan.

## Ownership and handover

The demonstration remains within MOSH Digital Studios' development organisation and repository until a commercial agreement is signed. Any transfer to EAGRACO must be documented and completed after the agreed payment and acceptance milestones. The agreement should identify source code, domain, hosting, data, credentials, third-party subscriptions, intellectual property and ongoing support responsibilities.

## Important

This repository route is a demonstration build, not a statement that EAGRACO has approved the design or that the system is operational on EAGRACO's behalf.
