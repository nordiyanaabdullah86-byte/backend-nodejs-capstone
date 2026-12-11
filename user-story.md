# SecondChance — User Story Template

## User Story Format
**As a** `[type of user: giver / recipient / registered user]`  
**I want to** `[perform an action or use a feature on SecondChance]`  
**So that** `[achieve a specific goal or benefit]`  

---

## Acceptance Criteria
* **Given** `[initial context or system state]`  
* **When** `[action taken by the user or API request]`  
* **Then** `[expected system response, database state, or UI outcome]`  

---

## Example User Stories

### US-01: Register a New Account
* **As a** new user  
* **I want to** register with my name, email, and password  
* **So that** I can list household items or claim items on SecondChance  

**Acceptance Criteria:**
* **Given** a visitor is on the registration flow or calls `POST /api/auth/register`  
* **When** valid user details are submitted  
* **Then** a hashed password is stored in MongoDB and a JWT or auth token is returned  

### US-02: Browse Available Household Items
* **As a** recipient looking for free items  
* **I want to** view all available SecondChance item listings  
* **So that** I can find reusable household items without buying new ones  

**Acceptance Criteria:**
* **Given** items exist in the MongoDB `items` collection  
* **When** a client requests `GET /api/secondchance/items`  
* **Then** the API returns HTTP `200` with the list of items  

### US-03: Search Items by Category
* **As a** user searching for specific items  
* **I want to** filter items by category  
* **So that** I can quickly find relevant items such as furniture, electronics, or kitchenware  

**Acceptance Criteria:**
* **Given** items have a `category` field in MongoDB  
* **When** a client queries `GET /api/secondchance/search?category=<category>`  
* **Then** only items matching that category are returned
