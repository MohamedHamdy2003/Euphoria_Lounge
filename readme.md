----------------------------------
------- EPHORIA (Back-end):------- 
----------------------------------

--- Requirements ---
Authentication & Authorization
Http methods
Routes 
Guards
Reactive Forms
Api Integration 
Services
Ui/Design 
Pagination [FE]
Filter [FE]
Search [FE]
----------------------------------
----------------------------------

--- Final Tech Stack (EPHORIA) ---
🧠 Core
- Native Node.js (http module)
🗄️ Database
- MongoDB
🔗 ORM
- Mongoose
🔐 Auth (later phase)
- JWT
- bcrypt
----------------------------------
----------------------------------

------ Architechture ------
EPHORIA/
│
├── src/
│   ├── server.js          # entry point
│   ├── routes/           # route definitions
│   ├── controllers/      # request handlers
│   ├── models/           # mongoose schemas
│   ├── services/         # business logic
│   ├── middlewares/      # custom middleware
│   ├── utils/            # helpers (body parser, etc.)
│   └── config/           # DB config
│
├── package.json
├── .env
└── readme.md 


------ Work Phases ------
🧩 Phase Plan (We go step-by-step)
🟢 Phase 1 — Core Server
Create HTTP server
Basic routing system
Send JSON responses
🟡 Phase 2 — Request Handling
Parse body (POST/PUT)
Handle query params
Build a mini router
🟠 Phase 3 — MongoDB + Mongoose
Connect DB
Create models:
User
Restaurant
Menu
Order
🔵 Phase 4 — Clean Architecture
Controllers
Services
Error handling
🔐 Phase 5 — Auth System
Register / Login
JWT
Protected routes


------ What I have done [Step by step] ------
- Initilize node project arch -> npm init -y
- Install Mongoose-ORM -> npm i mongoose
- Install a `dotenv` package to store environment variables-> npm i dotenv
- Create a `Readme.md` file -> to record everything about the project.
- Create a git local repository -> git init
- Create a .gitignore file & add ignored files -> touch .gitignore
- At package.json change the `type` property value from 'commonJS' into 'module' to work with ESmodules approach (import/export) not commonJS approach (require/exports)
- Install some important devdependancies:
    1. install `nodeemon` devdependancy to restart the server automatically after any change -> npm i --save-dev nodemon 
    2. install `eslint` devdependancy to organize code, and give a recommendations for clean code > npm i --save-dev eslint
        - For runing -> npx eslint --init

- Configure the basic server file -> /src/server.js
- Create a `Custom Router System`:
    - Create a utils/router.js class to can make routers as express.
    - Update the server.js.



- Hints:
    - I am working with JS modules approach (import & export), not commonJS modules (require & exports).
    - handler is a passed callback function that is stored with a created route object and runned when the path is true.