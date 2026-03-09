# Precision Cuts App — Product Requirements Document

**Version:** 1.0
**Date:** 2023-10-27
**Status:** Draft

---

## 0. Project Overview

### Product

**Name:** Precision Cuts App
**Type:** Web Application (Mobile-Responsive for Clients, Desktop-Optimized for Shop Management)
**Deadline:** Q1 2024
**Status:** Draft

### Description

Precision Cuts App is a custom-built barbershop management platform designed for a high-volume shop in Atlanta, GA. The application replaces the existing Booksy system to provide a tailored experience that integrates scheduled appointments with a real-time walk-in queue. It empowers the 6-barber team to manage their schedules, track client preferences via a custom CRM, and reduce no-shows through automated SMS reminders.

### Goals

1. **Unified Queue Management:** Seamlessly merge pre-booked appointments with physical walk-ins into a single, transparent dashboard for barbers.
2. **Client Retention & Data Ownership:** Transition from Booksy to a proprietary CRM to own all client data, history, and contact information.
3. **Operational Efficiency:** Reduce administrative overhead by automating SMS reminders and providing basic analytics on barber performance and peak hours.

### Target Audience

| Audience | Description |
|----------|-------------|
| **Primary** | **Local Clients:** Residents of Atlanta seeking professional grooming services who value convenience and timely updates. |
| **Secondary** | **Barbers/Staff:** The 6-person team at Precision Cuts who need to manage their daily workflow and client notes. |

### User Types

| Type | DB Value | Description | Key Actions |
|------|----------|-------------|-------------|
| **Client** | `0` | Regular customers | Book appointments, join walk-in queue, manage profile. |
| **Barber** | `1` | Professional staff | Manage personal schedule, view assigned queue, update client notes. |
| **Admin** | `99` | Shop Owner/Manager | Manage all barbers, services, pricing, and view shop-wide analytics. |

### User Status

| Status | DB Value | Behavior |
|--------|----------|----------|
| **Active** | `0` | Full access to booking and profile features. |
| **Suspended** | `1` | Cannot book appointments — show: "Please contact the shop regarding your account status." |
| **Withdrawn** | `2` | Account deactivated; data anonymized after 30 days for analytics. |

### MVP Scope

**Included:**
- User Authentication (Email/Phone)
- Appointment Booking Engine (Calendar-based)
- Digital Walk-in Queue (Waitlist)
- SMS Notifications (Reminders & Queue updates)
- Client CRM (Basic notes and visit history)
- Admin Dashboard (Barber & Service management)

**Excluded (deferred):**
- In-app Payment Processing (to be handled in-shop via POS initially)
- Advanced Inventory Management
- Multi-location support

---

## 1. Terminology

### Core Concepts

| Term | Definition |
|------|------------|
| **Precision Cuts App** | The unified platform for booking, queueing, and CRM. |
| **Appointment** | A scheduled time slot reserved by a client for a specific barber. |
| **Walk-in** | A client who joins the digital queue upon arrival or via the app without a prior reservation. |
| **Service** | A specific grooming task (e.g., "Skin Fade," "Beard Trim") with a set duration and price. |

### User Roles

| Role | Description |
|------|-------------|
| **Guest** | Can view services, barber profiles, and current estimated wait times. |
| **Client** | Can book, cancel, or join the queue; views their own history. |
| **Barber** | Can see their specific daily schedule and "check-in" clients. |
| **Admin** | Full system access including financial summaries and staff management. |

### Status Values

| Enum | Values | Description |
|------|--------|-------------|
| **BookingStatus** | `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NO_SHOW` | Tracks the lifecycle of an appointment. |
| **QueueStatus** | `WAITING`, `IN_CHAIR`, `FINISHED`, `SKIPPED` | Tracks the real-time status of walk-in clients. |

### Technical Terms

| Term | Definition |
|------|------------|
| **CRM** | Customer Relationship Management — the database of client contact info and haircut preferences. |
| **SMS Gateway** | The service (Twilio) used to send automated text messages to clients. |

---

## 2. System Modules

### Module 1 — Booking Engine

Handles the logic for scheduling appointments based on barber availability and service duration.

#### Main Features

1. **Dynamic Availability** — Real-time calculation of open slots based on existing bookings and barber working hours.
2. **Service Selection** — Multi-select services with cumulative time calculation.
3. **Barber Preference** — Option to choose a specific barber or "First Available."

#### Technical Flow

##### Appointment Creation

1. User selects a Service and a Barber.
2. Frontend requests available slots for the selected date from the `/availability` endpoint.
3. Backend checks `appointments` and `barber_schedules` tables to return valid time blocks.
4. User selects a slot and clicks "Confirm."
5. Backend creates a record in `appointments` with status `PENDING`.
6. SMS Gateway sends a confirmation code/message.
7. On success:
   - UI shows success state.
   - Calendar is updated globally.
8. On failure:
   - UI shows "Slot no longer available" and refreshes availability.

---

### Module 2 — Walk-in Queue Management

Manages the "Waitlist" for clients who do not have a scheduled appointment.

#### Main Features

1. **Digital Check-in** — Clients join the queue via a tablet at the shop or through the mobile app.
2. **Wait Time Estimation** — Algorithm calculates wait time based on average service length and number of people in queue.
3. **Queue Positioning** — Real-time updates to the client on their "place in line."

#### Technical Flow

1. User enters name and phone number into the Queue form.
2. System validates if the user is already in the queue.
3. Backend calculates `estimated_wait` = (People in Queue / Active Barbers) * 30 mins.
4. Record added to `queue_entries` table.
5. On success: User receives SMS: "You're added! Current wait: 45 mins. We'll text you when you're next."

---

### Module 3 — Client CRM & Analytics

Stores client data and provides insights to the shop owner.

#### Main Features

1. **Client Profiles** — Stores "Formula/Notes" (e.g., "Uses #2 guard on sides").
2. **Visit History** — Log of all past services, dates, and barbers.
3. **Basic Analytics** — Daily/Weekly reports on total revenue (estimated) and client volume.

#### Technical Flow

1. Barber finishes a cut and clicks "Complete" in the app.
2. A modal appears: "Add notes for this client?"
3. Barber enters notes; Backend updates the `client_profiles` and `visit_history` tables.
4. Admin Dashboard fetches aggregated data from `visit_history` to render charts.

---

## 3. User Application

### 3.1 Page Architecture

**Stack:** React (Vite), React Router, Tailwind CSS, TanStack Query.

#### Route Groups

| Group | Access |
|-------|--------|
| Public | Anyone (Landing, Services, Wait-times) |
| Auth | Unauthenticated (Login, Signup) |
| Protected | Logged-in Clients (Booking, My Profile) |
| Staff | Barbers & Admins (Dashboard, Queue Management) |

#### Page Map

**Public**
| Route | Page |
|-------|------|
| `/` | Landing Page (Shop Info & Current Wait) |
| `/services` | Service Menu & Pricing |

**Auth**
| Route | Page |
|-------|------|
| `/login` | Login (Phone Number + OTP) |
| `/signup` | Register New Client |

**Protected (Client)**
| Route | Page |
|-------|------|
| `/book` | Appointment Scheduler |
| `/queue` | Join/View Walk-in Queue |
| `/profile` | My History & Preferences |

---

### 3.2 Feature List by Page

#### `/` — Landing Page
- **Live Wait Time Display:** Shows "Current Walk-in Wait: X mins."
- **Quick Action Buttons:** "Book Appointment" and "Join Queue."
- **Shop Details:** Address (Atlanta, GA), Hours, and Gallery.

#### `/book` — Appointment Scheduler
- **Step 1:** Select Service(s).
- **Step 2:** Select Barber (includes photos and specialties).
- **Step 3:** Select Date/Time (Calendar view).
- **Step 4:** Review and Confirm.

#### `/queue` — Join Walk-in Queue
- Simple form: Name, Phone Number, Service Category.
- Real-time "Position in Line" tracker.
- "Leave Queue" button.

#### `/profile` — My History
- List of past haircuts with dates and barbers.
- "Rebook" button next to past services.
- Personal notes section (view-only for clients).

---

## 4. Admin & Barber Dashboard

### 4.1 Page Architecture

**Access:** Barber or Admin role only.

| Route | Page |
|-------|------|
| `/admin` | Main Dashboard (Today's Overview) |
| `/admin/queue` | Live Queue Management |
| `/admin/clients` | CRM / Client List |
| `/admin/staff` | Barber Schedule Management (Admin Only) |
| `/admin/reports` | Analytics & Revenue (Admin Only) |

---

### 4.2 Feature List by Page

#### `/admin` — Today's Overview
- **Timeline View:** Combined view of scheduled appointments and current walk-ins.
- **Status Toggles:** Mark a barber as "On Break" or "Available."
- **Quick Stats:** Total cuts today, estimated revenue, no-show count.

#### `/admin/queue` — Live Queue Management
- **Drag-and-Drop:** Move walk-ins between barbers if needed.
- **Check-in Button:** Notifies the system that the client is now "In Chair."
- **No-show/Skip:** Removes client from queue and sends "We missed you" SMS.

#### `/admin/clients` — CRM
- **Searchable Database:** Filter by name or phone number.
- **Detailed Profile:** View all past notes, preferred barber, and visit frequency.
- **Manual Entry:** Add a new client record manually.

#### `/admin/staff` — Staff Management
- **Schedule Builder:** Set weekly shifts for the 6 barbers.
- **Service Assignment:** Define which barbers perform which services.

---

## 5. Tech Stack

### Architecture

The system follows a modern monolithic approach with a decoupled frontend.

```
precision-cuts-app/
├── backend/    ← NestJS API (Node.js)
├── frontend/   ← React (Vite) User & Admin App
└── shared/     ← TypeScript types and constants
```

### Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Backend | NestJS | 10.x | Scalable API Architecture |
| Language | TypeScript | 5.x | Type safety across stack |
| ORM | TypeORM | 0.3.x | Database interaction |
| Database | PostgreSQL | 15 | Relational data storage |
| Frontend | React | 18.x | UI Library |
| Styling | Tailwind CSS | 3.x | Utility-first styling |
| SMS | Twilio | — | Transactional SMS |
| Deployment | Docker | — | Containerization |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Twilio** | Sending appointment confirmations and queue alerts. |
| **Google Calendar API** | (Optional) Syncing barber schedules to personal calendars. |
| **Cloudinary** | Storing barber profile photos and shop gallery images. |

### Key Decisions

| Decision | Rationale |
|----------|-----------|
| **NestJS + TypeORM** | Provides a robust, enterprise-grade structure for handling complex booking logic and relations. |
| **Phone/OTP Auth** | Barbershop clients prefer quick access via phone rather than remembering passwords. |
| **PostgreSQL** | Essential for maintaining ACID compliance during high-concurrency booking events. |

---

## 6. Open Questions

| # | Question | Context / Impact | Owner | Status |
|:-:|----------|-----------------|-------|--------|
| 1 | **Deposit Policy?** | Do we want to require a credit card hold for appointments to prevent no-shows? | Client | ⏳ Open |
| 2 | **Booksy Data Export?** | Can we get a CSV export of the current client list from Booksy for migration? | Client | ⏳ Open |
| 3 | **Hardware for Queue?** | Will there be a dedicated iPad/Tablet at the front desk for walk-ins? | Client | ⏳ Open |
| 4 | **SMS Costs?** | Twilio charges per segment. Should we limit the number of reminders sent? | PM | ⏳ Open |

---
**End of PRD**