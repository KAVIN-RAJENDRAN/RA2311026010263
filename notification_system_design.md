# Notification System Design

## Architecture
The system is built using a **Microservices-lite** approach:
1. **Frontend**: Next.js (React) for the User Interface.
2. **Backend**: Express.js server to handle API orchestration.
3. **Middleware**: A custom logging layer to monitor traffic.

## Data Flow
- User triggers an action in the UI.
- Request hits the `logging_middleware`.
- Backend attaches the Bearer Token and calls the Affordmed Test Server.
- Data is processed and returned to the UI.