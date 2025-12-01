// import admin from 'firebase-admin';
// import fs from 'fs';
// import path from 'path';

// const serviceAccount = JSON.parse(
//   fs.readFileSync(
//     path.resolve(__dirname, '../../cugini-woodworking-firebase-adminsdk-fbsvc-ea8da83f05.json'),
//     'utf8'
//   )
// );

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });

// export const push_notifications = async (notification_obj : { to: string; title: string; body: string }) => {
//   const token = notification_obj.to;

//   // Log the token to ensure it's correct
//   console.log('Sending notification to token:', token);

//   // Check if token is valid format (basic check)
//   if (!token || typeof token !== 'string' || token.length === 0) {
//     console.error('Invalid token provided');
//     return;
//   }

//   const message = {
//     notification: {
//       title: notification_obj.title,
//       body: notification_obj.body
//     },

//     data: {},
//     token: token // Make sure this token is valid
//   };

//   try {
//     const response = await admin.messaging().send(message)
//     console.log('Notification sent:', response);
//   } catch (error) {
//     console.error('Error sending notification:', error);
//   }
// };
