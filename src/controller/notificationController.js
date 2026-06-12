// import { publisher, saveNotification, userNotificationList } from "../redis/redisHelper.js";
import {
    createNotificationService,
    createPreferenceService,
    getNotificationService,
    getUserPreferenceService,
    markAsReadService,
    notificationRemovalAndDeletion,
    unreadCountNotification,
    updatePreferenceService
} from "../services/notificationServices.js";


// export const publishing = async (req, res) => {
//     const message = req.body;

//     try {
//         const published = await publisher(JSON.stringify(message));
//         res.status(200).json({ message: "published the notification" });
//     } catch (error) {
//         console.log("error in controller : ", error.message);
//         res.status(500).json({ message: "internal server error" });
//     }
// }

export const createNotificationController = async (req, res) => {

    const { userId, title, type, message } = req.body;
    if (!userId || !title || !type || !message) {
        return res.status(400).json({ message: "provide all fields" });
    }
    try {
        const notification = await createNotificationService({ userId, title, type, message })
        res.status(201).json({ message: "Notification created", notification });
    } catch (error) {
        return res.status(500).json({ message: "internal server error", error: error.message });
    }
}

export const userNotifications = async (req, res) => {
    const { user_id } = req.params;
    try {
        const notificationList = await getNotificationService(user_id);
        res.status(200).json({ message: "fetch user notification", notificationList });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const markAsReadController = async (req, res) => {
    const { notificationId } = req.params;
    if (!notificationId)
        return res.status(400).json({ message: "please provide valid notification ID" });

    try {
        const response = await markAsReadService(notificationId);
        if (response === true) res.status(200).json({ message: "Notification marked as read" });
        else res.status(404).json({ message: "Notification not found" });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const deleteNotification = async (req, res) => {
    const { notificationId } = req.params;

    try {
        const response = await notificationRemovalAndDeletion(notificationId);
        if (response === true) {
            res.status(200).json({ message: "successfully deleted notificaton" });
        }
        else res.status(404).json({ message: "notification not found" });
    } catch (error) {
        console.log(error.message)
        res.status(500).json("Internal server Error");
    }
}

export const unreadCount = async (req, res) => {
    const { userId } = req.params;
    if (!userId) res.status(400).json({ message: "provide valid userId" });
    try {
        const unread = await unreadCountNotification(userId);
        res.status(200).json({ unread });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "internal server error" })
    }
}


// user preference section

// create user preference
export const createPreference = async (req, res) => {
    const { userId } = req.params;
    const { email, push, marketing, social, projectUpdate } = req.body;
    // console.log(userId, email, push, marketing, social, projectUpdate);
    if (!userId) {
        return res.status(400).json({ message: "provide valid userId" });
    }
    if (email === undefined || push === undefined || marketing === undefined || social === undefined || projectUpdate === undefined) { return res.status(400).json({ message: "field cannot be empty" }); }

    // check if preference already exists for the user
    const existingPreference = await getUserPreferenceService(userId);
    if (existingPreference && Object.keys(existingPreference).length > 0) {
        return res.status(400).json({ message: "preference already exists for this user, please update the preference" });
    }
    try {
        // console.log(userId, email, push, marketing, social, projectUpdate);
        const preference = await createPreferenceService(userId, { email, push, marketing, social, projectUpdate });
        res.status(200).json({ preference });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

// get user preference
export const getPreference = async (req, res) => {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ message: "provide valid userId" });
    try {
        const preference = await getUserPreferenceService(userId);
        res.status(200).json({ preference });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const updatePreference = async (req, res) => {
    const { userId } = req.params;
    const [field] = Object.keys(req.body);
    const value = req.body[field];
    if (!userId) return res.status(400).json({error: "provide valid userId"});
    if (!field || value === undefined) return res.status(400).json({error: "provide valid field and value to update preference"});
    const allowedFields = [
        "email",
        "push",
        "marketing",
        "social",
        "projectUpdate"
    ]

    if(!allowedFields.includes(field)) return res.status(400).json({error: "provide valid field to update preference"});
    if (typeof value !== "boolean") return res.status(400).json({error: "preference value should be boolean"});

    try{
        const existing = await getUserPreferenceService(userId);
        if(!existing || Object.keys(existing).length === 0) {
            return res.status(404).json({error: "preference not found for the user, please create preference first"});
        } else {
            await updatePreferenceService(userId, field, value);
            res.status(200).json({message: "preference updated successfully"});
        }
    } catch(error) {
        console.log(error.message);
        res.status(500).json({error: "Internal server error"});
    }
}