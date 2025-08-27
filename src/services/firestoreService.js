import { db } from './firebase';
import { collection, setDoc, doc, Timestamp, getDoc, getDocs } from 'firebase/firestore';

// data: { uid, name, text, choice, details }
export async function saveDashboardData(data) {
  if (!data.uid) throw new Error('User UID is required');
  const docRef = doc(db, 'dashboardData', data.uid);
  await setDoc(docRef, {
    ...data,
    updatedAt: Timestamp.now(),
  }, { merge: true });
  return data.uid;
}

// Read user data from database
export async function getUserData(uid) {
  if (!uid) throw new Error('User UID is required');
  const docRef = doc(db, 'dashboardData', uid);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    return null;
  }
}

// Read all users data from database
export async function getAllUsersData() {
  const querySnapshot = await getDocs(collection(db, 'dashboardData'));
  
  const users = [];
  querySnapshot.forEach((doc) => {
    users.push({ id: doc.id, ...doc.data() });
  });

  return users;
}
