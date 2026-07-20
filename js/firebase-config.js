/* ============================================================
   Elite 3 — Firebase configuration & initialization
   Uses the Firebase compat SDK (loaded via <script> tags in
   index.html) so the rest of the app can keep using plain,
   non-module <script> files exactly as before.
   ============================================================ */
const firebaseConfig = {
  apiKey: "AIzaSyC83L-MDMS0ZTLKmdmtWzTLp_JiI3bWug8",
  authDomain: "elite3-v2.firebaseapp.com",
  projectId: "elite3-v2",
  storageBucket: "elite3-v2.firebasestorage.app",
  messagingSenderId: "166500295362",
  appId: "1:166500295362:web:39aeb10ca2cf7bac6fd15b",
  measurementId: "G-2381V4FSE6"
};

firebase.initializeApp(firebaseConfig);

// Global Firestore instance used by js/db.js
const firestoreDB = firebase.firestore();

// Many networks/ISPs (common in some regions) block or break the modern
// streaming transport Firestore uses by default, causing the connection
// to endlessly reconnect without ever completing (seen as repeated
// "channel?gsessionid=..." requests that never resolve). Forcing classic
// long-polling avoids that entirely and works reliably everywhere,
// at the cost of being marginally slower than the default transport.
firestoreDB.settings({
  experimentalForceLongPolling: true,
  merge: true
});

// NOTE: offline persistence (enablePersistence) is intentionally NOT
// enabled. It opens a long-lived background "watch" connection to keep
// the local cache in sync, which is unnecessary for this app (we only
// do one-time reads/writes) and adds a common source of connection
// issues, especially behind service workers or restrictive networks.
