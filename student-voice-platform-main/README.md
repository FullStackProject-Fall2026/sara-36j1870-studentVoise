# Student Voice - UTAS Muscat

CSSE4103 Full Stack project. Students report a campus problem or share a suggestion, and the admin replies and changes the status.

Team: Sara, Khuzam

## Live links
- Website: https://student-voice-sara.vercel.app
- Server: https://student-voice-sara.onrender.com

## Tech
React + Redux Toolkit + Reactstrap (client), Express + Mongoose (server), MongoDB Atlas.

## Run
Server (needs `server/.env` with `PORT` and `MONGO_URI`):
```
cd server
npm install
npm run dev
```
Client (new terminal):
```
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Run with Docker
```
docker compose up --build -d
```
Open http://localhost:8080

## Sample data
```
cd server
npm run seed
```
Used at the start of the project to add sample data. The current data is already in MongoDB Atlas, so you do not need to run it.

## Admin account
admin@utas.edu.om / admin123

## Tests
```
cd client
npm test
```