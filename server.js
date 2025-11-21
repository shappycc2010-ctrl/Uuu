// Simple Express backend for tracking.html
// Save as server.js
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname));   // serve all files in root (including tracking.html)

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'tracking.html'));
});
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Demo tracking response
actionDemo();
function actionDemo() {
  console.log('Backend ready: GET /track/:number');
}

app.get('/track/:number', (req, res) => {
  const number = req.params.number;
  const now = Date.now();

  const data = {
    trackingNumber: number,
    carrier: "Demo Backend Carrier",
    status: {
      code: "in_transit",
      text: "Out for delivery",
      detail: "Expected today",
      updatedAt: now - 1000 * 60 * 60 * 6
    },
    events: [
      {
        time: now - 1000 * 60 * 60 * 24 * 3,
        title: "Shipment picked up",
        location: "Lagos, NG",
        detail: "Package collected by carrier"
      },
      {
        time: now - 1000 * 60 * 60 * 48,
        title: "In transit",
        location: "Abuja, NG",
        detail: "Arrived at sorting hub"
      },
      {
        time: now - 1000 * 60 * 60 * 6,
        title: "Out for delivery",
        location: "Ikeja, NG",
        detail: "Courier is delivering"
      }
    ]
  };

  res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Tracking backend running on port ${PORT}`));
