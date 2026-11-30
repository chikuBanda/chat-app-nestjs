# Chat app with video calls

A one-to-one chat app with video calls. I built it to learn WebRTC and real-time messaging, end to end: the signalling server, the call flow, and the web client.

This repo is the **backend** (NestJS). The web client is in [chat-app-react](https://github.com/chikuBanda/chat-app-react).

## How it works

- **Messages and calls go through a Socket.IO gateway** (`src/socket/socket.controller.ts`). Each client registers with its user id, and the server forwards events to the right person.
- **Call signalling:**
  1. `call`
  2. `accept-call` or `reject-call`
  3. `ready-for-offer`
  4. `offer` and `answer`
  5. `new-ice-candidate`

  The server only relays these messages. The video and audio go directly between the two browsers over WebRTC.
- **TURN servers:** `GET /chat/get_ice_servers` returns ICE/TURN credentials from Metered, so calls can still connect when both users are behind a NAT or firewall.
- **Web client** (React, TypeScript, Vite, Tailwind):
  - sign-in with Firebase Auth (email or Google);
  - conversations and messages stored in Firestore;
  - push notifications with Firebase Cloud Messaging;
  - a call screen with a ringtone, and accept/reject.

## Run it

```bash
npm install
cp .env.example .env   # then add your Metered domain and API key
npm run start:dev      # http://localhost:3000, Socket.IO namespace /events
```

Then run the web client and point `VITE_SIGNALING_SERVER_URL` at this server.

## What I'd do next

- Keep the connected-clients list in Redis instead of in memory, so more than one server instance can run.
- Authenticate socket connections with the Firebase token, instead of trusting the id the client sends.
- Group calls.
- Finish the React Native app ([chat-app-react-native](https://github.com/chikuBanda/chat-app-react-native) is only a starting point).
