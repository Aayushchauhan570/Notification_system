import {
    createNotificationRedis,
    getAllNotification,
    getNotificationList,
    removeNotificationFromUserList,
    updateReadStatus,
    userNotificationList,
    deleteNotificatonFromRedis,
    unReadNotificationCounter,
    decrNotificationUnReadCount,
    getUnReadNotificationCount,
    readStatus,
    publisher
} from "../redis/redisHelper.js";
import { createUserPreferences, getUserPreferences, updateUserPreference } from "../redis/redisUser.js";
import { generate_notification_id, generate_user_id } from "../utils/idGenerator.js";

export const createNotificationService = async (notificationData) => {
    // console.trace("Who called me?");
    const Notification_id = await generate_notification_id();

    try {
        await createNotificationRedis(Notification_id, notificationData);

        await userNotificationList(notificationData.userId, Notification_id);

        await unReadNotificationCounter(notificationData.userId);

        await publisher(JSON.stringify({
            userId: notificationData.userId,
            title: notificationData.title,
            type: notificationData.type,
            message: notificationData.message,
            notificationId: Notification_id
        }));

        return { Notification_id, ...notificationData };
    } catch (error) {
        throw new Error("Error occured in service", error.message);
    }

}

export const getNotificationService = async (userId) => {
    try {
        const notificationList = await getNotificationList(userId);

        const data = await Promise.all(
            notificationList.map(async (element) => {
                return await getAllNotification(element);
            })
        );

        return data;
    } catch (error) {
        console.log("error in get notification service", error.message);
        throw new Error("Error occured in get notification service", error.message);
    }
}

export const markAsReadService = async (notificationId) => {
    try {
        const notification = await getAllNotification(notificationId);
        if (!notification.id) return "Notification not found";
        await updateReadStatus(notificationId, true);
        await decrNotificationUnReadCount(notification.userId);
    } catch (error) {
        console.log("error in mark as read service", error.message);
        throw new Error("Error occured in mark as read service", error.message);
    }
    return true;
}

export const notificationRemovalAndDeletion = async (notificationId) => {
    try {
        const notification = await getAllNotification(notificationId);
        if (!notification.id || !notification.userId) return "Notification not found";
        await removeNotificationFromUserList(notification.userId, notification.id);

        const status = await readStatus(notification.id);
        console.log("status in service: ", status);
        if(status === "false"){
            console.log("this is running");
            await decrNotificationUnReadCount(notification.userId);
        }
        await deleteNotificatonFromRedis(notification.id);
        return true;
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in service");
    }
}

export const unreadCountNotification = async (userId) => {
    try {
        const count = await getUnReadNotificationCount(userId);
        return count;
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in unread count service");
    }
}


// user preference section

// user preference creation
export const createPreferenceService = async (userId, preferenceData) => {
    // console.log("service: ", userId, preferenceData);
    try {
        
        const response = await createUserPreferences(userId, preferenceData);
        return response;
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in preference service");
    }
}

// getting user preference
export const getUserPreferenceService = async (userId) => {
    try {
        const userPreference = await getUserPreferences(userId);
        return userPreference;
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in get preference service");
    }
}

// update user preference
export const updatePreferenceService = async (userId, field, value) => {
    try {
        await updateUserPreference(userId, field, value);
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in update preference service");
    }
}

// export const emitNotificationService = async (userId, notificationData) => 