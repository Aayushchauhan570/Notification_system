import {nanoid} from 'nanoid';

export const generate_notification_id = async () => {
    return nanoid(5);
}

export const generate_user_id = async () => {
    return nanoid(3);
}