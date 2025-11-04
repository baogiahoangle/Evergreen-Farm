const express = require('express');
var cors = require('cors');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

let temp = 0;
let hum = 0;

app.get('/', (req, res) => {
    res.sendFile(path.join("C:\\1.University\\4.Note\\18.ESP32\\2.ESP32_PRJ\\3.Final_Project\\Server", 'client.html'));
})

app.post('/', (req, res) => {
    console.log("Nhan duoc du lieu: ", req.body);
    temp = req.body.temp;
    hum = req.body.humid;
    res.json(1);
})

app.get('/data', (req, res) => {
    res.json({ temperature: temp, humidity: hum });
});

app.listen(port, () => {
    console.log(`Hello`);
})