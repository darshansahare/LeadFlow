# Scratch work:

## Tech stacks to be used:

1. Frontend - Reactjs
2. Backend - Nodejs
3. database - Mongo db
4. styling - bootstrap

## Functional Requirements

A. Frontend Development

- Create a clean, professional, and responsive dashboard.
- Display total leads, new leads, contacted leads, and converted leads.
- Create a form to add new leads.
- Display leads in a structured table or card layout.
- Include search and filter functionality.

1. Create Mock data w name email phone no. company status date
2. Cards
3. Search bar, drop down menu, filter
4. Should be able to add lead by  ADD LEAD button
5. Should be able to edit the existing mock data on the page 
6. Should be able to delete the existing mock fdata from the page. 

---

B. Backend Development

- Develop REST APIs to create, retrieve, update, and delete leads.
- Implement proper input validation.
- Maintain lead status (New, Contacted, Interested, Converted, Lost).
- Handle API errors appropriately.

1. connect backend w mongodb atlas using mongoose 
2. create lead model w name email phone no. company source status datwe and input validation
3. build rest api routes for /api/leads
4. should be able to save update delete leads to mongodb and fetch   
5. error handling 
6. connection of backend and frontend -- axios // replace mock data w real db data (covering Db integration in this part)

---

C. Database Integration

- Store lead information in a database.
- Each lead should contain:
  - Full Name
  - Email Address
  - Phone Number
  - Company Name
  - Lead Source
  - Lead Status
  - Created Date

D. Additional Features

- Implement basic authentication (Login/Logout).
- Allow users to update lead details and status.
- Ensure proper frontend and backend integration.

5. Evaluation Criteria

- Code quality and project structure
- UI/UX and responsiveness
- Backend logic and API development
- Database design and integration
- Functionality and error handling
- Problem-solving and independent implementation
