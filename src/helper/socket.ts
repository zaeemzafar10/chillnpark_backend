import { Server as SocketIOServer, Socket } from 'socket.io';
import userModel from '../models/user';
// import { push_notifications as push_notification } from './push_notification';


export const socketHandler = (io: SocketIOServer) => {
  io.on('connection', (socket: Socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    // For joining a room
       socket.on("Join" , (object) => {
            socket.join(object._id);
            console.log("User Joined Room: ", object._id);
            socket.emit("connected",object._id);
          });


        // For sending a notification
          socket.on('sendNotification', async (data) => {
            console.log("====$ Notifications  $===>" , data);
            let { role , type } = data;
                let allUsers :any[] = [];

            if(type === 'push'){
              // Send push notification logic here
                 const notifications = await userModel.find({role : "employee"}).populate('devices')
               
                let user_device_token = "";
                // let user_name = "";
                // let is_notification_reciever = " ";
                for (let i = 0; i < notifications.length; i++) {
                    console.log("notification_object", notifications);
                  const devices = Array.isArray(notifications[i].devices) ? (notifications[i].devices as any[]) : [];
                  user_device_token = devices.map((data) => (data as any).deviceToken).filter(Boolean).pop() || "";
                  // user_name = notifications[i].name;
                  // let is_notification_reciever = receiver_object[i].notificationOn;
                }
                const notification_obj_receiver = {
                  to: user_device_token,
                  title: data?.title,
                  body: data?.desc,
                }; 
                // push_notification(notification_obj_receiver);
            }
            else{
              // Alert notification logic here
              if( role === 'all') {
                allUsers = await userModel.find({role :  { $in: ['employee' , 'subadmin'] }}).exec();
              }
              if( role === 'subadmin') {
                allUsers = await userModel.find({role : 'subadmin'}).exec();
              }
              if( role === 'employee') {
                allUsers = await userModel.find({role : 'employee'}).exec();
              }
              // console.log("allUsers",allUsers);
              
            allUsers.forEach((user) => {
              socket.to(user?._id?.toString()).emit('notification', data);
            });
            }

          });

   


   // For leaving a room
   socket.on("Leave", (object) => {
     socket.leave(object._id);
     console.log("User Left Room: ", object._id);
     socket.emit("disconnected", object._id);
   });

    socket.on('disconnect', () => {
      console.log(`❌ Socket disconnected: ${socket.id}`);
    });


  });
};
