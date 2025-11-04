# Evergreen Farm – ESP32 Smart Monitoring System

## Table of Contents
- [Overview](#overview)
- [Key Features](#key-features)
- [Technologies](#technologies)
- [Functional Requirements](#functional-requirements)
- [Repository Layout](#repository-layout)
- [Getting Started](#getting-started)
- [Contributing](#contributing)
- [Demo](#demo)

---

## Overview
Evergreen Farm is an IoT-based farm monitoring solution using ESP32.  
The ESP32 reads temperature & humidity from a DHT11 sensor, then sends data to a Node.js server through HTTP.  
A client HTML page fetches and displays real-time sensor information.

This helps farms monitor their environment easily using low-cost embedded devices.

---

## Key Features
- **Real-time Monitoring**  
  ESP32 reads temperature/humidity continuously
- **Fast Data Push**  
  Sends sensor data to server every 5 seconds (HTTP)
- **Web UI**  
  Client web page fetches data via `/data` API
- **CORS Support**
- **Simple API Endpoint**
- **WiFi-based Communication**

---

## Technologies
| Layer | Technology |
|-------|------------|
| MCU | ESP32 |
| Sensor | DHT11 |
| Server | Node.js / Express |
| Web UI | HTML + Fetch API |
| IDE | PlatformIO, VS Code |

---

## Functional Requirements
| ID | Feature | Description |
|----|---------|-------------|
| FR1 | WiFi Init | ESP32 connects to predefined WiFi |
| FR2 | Read Sensor | ESP32 reads temperature / humidity |
| FR3 | Send Data | ESP32 sends readings to server via HTTP POST |
| FR4 | Data Store | Server holds latest sensor values |
| FR5 | Fetch Data | HTTP GET `/data` returns JSON values |
| FR6 | Web Display | Client shows temperature + humidity |

---

## Repository Layout
```
.
├── Server/
│   ├── server.js
│   └── client.html
├── Client/
│   └── client.cpp
└── README.md
```

---

## Getting Started

### 1) Clone repository
```
git clone <repo-link>
```

### 2) Start NodeJS server
```
cd Server
node server.js
```

### 3) Upload ESP32 firmware  
Use PlatformIO → Upload

### 4) Open Web Client  
Open `client.html` in browser  

You should see live temperature + humidity values.

---

## Contributing
1. Fork project
2. Create feature branch
3. Commit changes
4. Open Pull Request

---

## Demo
[Evergreen Farm](https://youtu.be/lldHrWhA__I)

---

Thank you for visiting this repository!
