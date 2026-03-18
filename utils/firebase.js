const admin = require("firebase-admin");
const serviceAccount = require("./epicsm-app-firebase-adminsdk-a6csy-58907dbb09.json");

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const db = admin.firestore();
const auth = admin.auth();
const messaging = admin.messaging();

module.exports = {
    admin,
    db,
    auth,
    messaging
};
