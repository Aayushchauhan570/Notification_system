import { redisClient } from "./redisClient.js";

// user preference creation
export const createUserPreferences = async (userId, preferencesData) => {
    try {
        const preference = await redisClient.hset(`user:${userId}:preferences`, preferencesData);
        return preference;
    } catch(error) {
        console.log(error.message);
        throw new Error("error occured in user preference creation");
    }
}

// get user preferences;
export const getUserPreferences = async (userId) => {
    try {
        const userPreference = await redisClient.hgetall(`user:${userId}:preferences`);
        return userPreference;
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in get user prefernce");
    }
} 

// update user preference
export const updateUserPreference = async (userId, field, value) => {
    try {
        await redisClient.hset(`user:${userId}:preferences`, field, value);
    } catch (error) {
        console.log(error.message);
        throw new Error("error occured in update preference");
    }
}