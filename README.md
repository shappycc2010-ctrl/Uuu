Shipment Tracker — Project ZIP
==============================

Contents:
- tracking.html      — Frontend single-file tracker
- server.js          — Simple Express demo backend (returns sample data)
- package.json       — Node manifest
- README.md          — This file

Quick start (Node.js):

1. Unzip the project
2. In the project folder run:
   npm install
   npm start
3. Open tracking.html in your browser (file://) or serve it with a static server.

To connect frontend to backend:
- Edit `tracking.html` and change `apiEndpoint` at top of <script> to your backend URL, e.g.:
  const apiEndpoint = 'http://localhost:3000/track/';

Notes:
- This backend is a demo. If you want multi-carrier support, provide API keys and I can update server.js.
