/*
 * Cấu hình Firebase cho Gác Sách Nhỏ (Đăng nhập Google & Lưu bút Firestore)
 *
 * Điền thông tin Web App từ Firebase Console:
 * Project Settings -> General -> Your apps -> Web app -> firebaseConfig
 *
 * Sau khi điền, nhớ bật:
 * 1. Authentication -> Sign-in method -> Google
 * 2. Authentication -> Settings -> Authorized domains: thêm "laiberbook.vercel.app" và "localhost"
 * 3. Firestore Database -> Rules: dán nội dung file firestore.rules ở gốc repo
 */
window.GSN_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
