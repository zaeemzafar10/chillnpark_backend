import { Request, Response } from 'express';
import { created , getAllNotifications,getOneNotification } from '../../services/notification'
import notificationModel from '../../models/notification';


interface NotificationService extends Request{
    body:{
        title: string;
        desc: string;
        role?: 'employee' | 'admin' | 'subadmin';
        type?: 'push' | 'alert';
    }
}



const createNotification = async (req: NotificationService, res: Response): Promise<void> => {
    try {
        const { title, desc , role , type } = req.body;
        if (!title || !desc) {
            res.status(400).json({ message: 'Title and description are required.' , status: false });
            return;
        }
        
        const notification = await created({ title, desc , role: role, type: type });
        res.status(201).json({ data : notification, status: true , message: 'Notification created successfully.' });
    } catch (error) {
        console.error('Error creating notification:', error);
        res.status(500).json({ message: 'Internal server error', status: false });
    }
}

const getNotifications = async (req: Request, res: Response): Promise<void> => {
    try {
        const { limit = 10, page = 1, search, fromDate, toDate } = req.query;
        const notifications = await getAllNotifications(Number(limit), Number(page), search as string, fromDate as string, toDate as string);
        const total = await notificationModel.countDocuments({});
        res.status(200).json({ total ,data : notifications, status: true , message: 'Notifications fetched successfully.' });
    } catch (error) {
        console.error('Error fetching notifications:', error);
        res.status(500).json({ message: 'Internal server error' , status: false});
    }
}

const getNotificationDetails = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        if (!id) {
            res.status(400).json({ message: 'Notification ID is required.' , status: false});
            return;
        }

        const notification = await getOneNotification(id);
        if (!notification) {
            res.status(404).json({ message: 'Notification not found.' });
            return;
        }
        res.status(200).json({ data : notification, status: true , message: 'Notification fetched successfully.' });
    } catch (error) {
        console.error('Error fetching notification:', error);
        res.status(500).json({ message: 'Internal server error' , status: false});
    }
}

export {
    createNotification,
    getNotifications,
    getNotificationDetails
};