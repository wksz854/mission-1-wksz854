#### MISSION 1 SUMMARY:--------------------------------------------------------------------

Produce a cloud based AI prototype that can classify vehicle type for Turners Cars. User should be able to upload an image which can be classified into one of the following vehicle categories:
🚗🛻

- Sedan
- SUV
- Truck
- Van

The system uses Microsoft Azure Custom Vision to perform the classification.

GOAL: demo how AI Prototype can assist Turners Insurance team for the purpose of calculating insurance premiums.

----------------------------🏛️🏛️ARCHITECTURE------------------------------------

User → React Frontend → Express Backend → Azure Custom Vision → JSON Response → UI

1. User uploads an image in the React frontend.
2. React sends the image to the Express backend using a POST request to `/predict`.
3. Multer middleware processes the uploaded file.
4. The backend sends the image to Azure Custom Vision using the Prediction API.
5. Azure returns classification probabilities.
6. The backend sends the JSON response back to React.
7. The UI displays the top prediction and confidence score.

------------------------------🖥️ 💻TECH STACK--------------------------------------

Frontend:

- React (Vite)
- Fetch API

Backend:

- Node.js
- Express
- Multer (file upload middleware)
- dotenv (environment variables)

Cloud AI:

- Microsoft Azure Custom Vision

-----------------------------ENVIRONMENT VARIABLES---------------------------

Create a `.env` file inside the `server` folder:
⚠️ .env file is excluded from GitHub for security reasons using .gitignore file

-----------------------------HOW TO RUN PROTOTYPE----------------------------------------

In your code editor (recommend VS Code)

1. Open a new terminal: TERMINAL 1: BACKEND
   Run the commands to install:

cd server
npm install
npm run dev

Server will run on http://localhost:4000/ when clicked.
It should show a confirmation message in Terminal

2. Open a second terminal: TERMINAL 2 FRONTEND
   Run the following commands:

npm install
npm run dev

Frontend runs on http://localhost:5173 when clicked which will take you to the Vehicle Classifer
