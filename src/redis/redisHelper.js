import { redisClient } from "./redisClient.js";

export const publisher = async (notificationData) => {
    console.log(notificationData);
    try {
        const published = await redisClient.publish("notification", notificationData);
        console.log(published);
        return published;
    } catch (error) {
        throw new Error("error occured", error.message);
    }
}

// POST
export const createNotificationRedis = async (notificationId, payload) => {
    try {
        await redisClient.hset(`notification:${notificationId}`, {id: notificationId, ...payload, read : false, createAt : new Date().toISOString()});
    } catch (error) {
        throw new Error("error occured", error.message);
    }
}

// POST user notification in Redis list 
export const userNotificationList = async (userId,notificationId) => {
    try {
        await redisClient.lpush(`user:${userId}:notification`, notificationId);
    } catch (error) {
        throw new Error("error occured", error.message);
    }
}

// get user notification list
export const getNotificationList = async (userId) => {
    try {
        const notificationList = await redisClient.lrange(`user:${userId}:notification`, 0, -1);
        return notificationList;
    } catch (error) {
        throw new Error("Error occured in get notification list", error.message);
    }
}

// fetch notification by ID
export const getAllNotification = async (notificationId) => {
    try {
        const data = await redisClient.hgetall(`notification:${notificationId}`);
        return data ;
    } catch (error) {
        throw new Error("error occured in getAllNotification", error.message);
    }
}

// get single notification
// export const getNotification = async (notificationId) => {
//     try {
//         const notification = await redisClient.hget(`notification:${notificationId}`, "id");
//         return notification;
//     } catch (error) {
//         console.log("error in get notification", error.message);
//         throw new Error("error occured during fetching notification", error.message);
//     }
// }

// PATCH - update read status
export const updateReadStatus = async (notificationId, readStatus) => {
    try {
        await redisClient.hset(`notification:${notificationId}`, "read", readStatus)
    } catch (error) {
        console.log("error in update read status", error.message);
        throw new Error("error occured in update read status", error.message);
    }
}

// notification read status
export const readStatus = async (notificationId) => {
    try {
        const status = await redisClient.hget(`notification:${notificationId}`, "read");
        console.log(status);
        return status;
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in readStatus redis ");
    }
}

// removing notification from user's notification list
export const removeNotificationFromUserList = async (userId, notificationId) => {
    console.log(userId, "  ", notificationId);
    try {
        await redisClient.lrem(`user:${userId}:notification`, 0,notificationId);
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in removeNotificationFromUserList");
    }
}

// Delete notification
export const deleteNotificatonFromRedis = async (notificationId) => {
    try {
        await redisClient.del(`notification:${notificationId}`);
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in del redis");
    }
}

// creating a notification unread counter
export const unReadNotificationCounter = async (userId) => {
    try {
        await redisClient.incr(`user:${userId}:unreadCount`);
    } catch (error) {
        console.log("error in unread notification counter", error.message);
        throw new Error("error occured in unread notification counter", error.message);
    }
}

// get unRead notification count
export const getUnReadNotificationCount = async (userId) => {
    try {
        const count = await redisClient.get(`user:${userId}:unreadCount`);
        return count;
    }catch(error) {
        console.log(error.message);
        throw new Error("error occured in get unread count");
    }
}

// decrease un-read count 
export const decrNotificationUnReadCount = async (userId) => {
    try {
        await redisClient.decr(`user:${userId}:unreadCount`);
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in decr unread count");
    }
}