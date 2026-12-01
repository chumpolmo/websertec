import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import serviceAccount from './firebase-config-0269.json' with { type: 'json' };

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();

export default db;