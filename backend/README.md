This README is for developers working on the server-side of the project.

Backend – "Arbres en Images"

This folder contains the Express.js backend for the Arbres en Images web app.

1- Stack - Node.js - Express 5 - MySQL (via `mysql2`) - JWT for authentication - bcrypt for password hashing - express-validator for input validation

2- Project Structure
backend/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── uploads/
├─── .env
├─── app.js
└─── server.js

3- Environment Variables
    Create a `.env` file in this folder:
        PORT=5000
        DB_HOST=localhost
        DB_USER=admin
        DB_PASSWORD=admin
        DB_NAME=arbres_en_images
        JWT_SECRET=**// to create //**

    Note : Never share your real JWT secret. Use strong, randomly generated values and keep them in a secure '.env' file that is not committed to version control.

4- Dependencies

    - express
    - mysql2
    - jsonwebtoken
    - bcrypt
    - dotenv
    - cookie-parser
    - cors
    - express-validator
    - nodemon
    - eslint (dev)

    Install dependencies:
        npm install

    Start the dev server:
        npm run dev

5- API Endpoints **// check if it needs completing //**

    Method  --  Endpoint        --  Description
    POST    --  /auth/login     --  User login
    POST    --  /auth/register  --  User registration
    GET     --  /trees          --  Get all trees
    GET     --  /trees/:id      --  Get tree by ID
    POST    --  /trees          --  Add a new tree
    PUT     --  /trees/:id      --  Update tree info
    DELETE  --  /trees/:id      --  Delete a tree

6- Testing
    You can use tools like Postman to test endpoints.
