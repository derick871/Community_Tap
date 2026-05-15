# Community Tap
It is a community-driven digital solution for managing public bills.

## Resident Portal
The Resident Portal is a user-facing interface designed for transparency and ease of payment. It focuses on providing real-time data regarding utility consumption and financial standing.
## Key Features:
### Balance Dashboard: 
A high-level overview showing the current outstanding balance, upcoming due dates, and recent credit/debit activity.

### Payment Trigger:
 An integrated payment gateway interface (e.g., Stripe or PayPal) allowing residents to settle dues via credit card, bank transfer, or digital wallets.

 ### Usage Chart:
  A visual representation of consumption trends (water, electricity, or gas) over time, helping residents monitor their habits.

  ### Statement History:
   A searchable archive of past invoices and receipts, available for download in PDF format.

   ## Admin Dashboard
   The Admin Dashboard provides community managers with the tools necessary to oversee the entire ecosystem, manage debt, and input raw data.
   ## Key Features:
   ### Meter Reading Input: 
   A bulk-entry interface or file upload system (CSV/Excel) to input monthly meter readings for all units.
   ### Unit Management:
    A directory of all physical units within the community, including tenant/owner details, meter IDs, and occupancy status.
   ### Arrears Tracker:
     An automated reporting tool that flags accounts with overdue balances, calculates late fees, and generates demand notices.

   ## Backend Infrastructure
    The backend serves as the engine of the application, handling data persistence, business logic, and secure communication.

   ### API & Business Logic
    The system follows a RESTful architecture to ensure a clean separation between the frontend and the database.
## Component
    ResponsibilityAuthenticationJWT-based secure login with Role-Based Access Control (RBAC) for Residents vs. Admins.Billing EngineLogic to calculate totals based on: $Usage \times Tariff + Fixed Fees$.Notification ServiceAutomated triggers for email/SMS alerts when a new bill is generated or a payment is late.DatabaseA relational database (PostgreSQL/MySQL) to maintain ACID compliance for financial transactions.

    https://docs.google.com/document/d/1wYdFTbGY9GpuZLGwqiMGxycmAlX-LN_TB5fce-PdEaQ/edit?tab=t.0

    https://docs.google.com/document/d/1AY-TA76xW8bE-G_Zqa6bSiCLXesSWWUBHQ9MpuczAX0/edit?tab=t.0

