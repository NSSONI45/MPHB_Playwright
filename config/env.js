
import 'dotenv/config';

export const ENV = {

    BASE_URL: process.env.BASE_URL,

    INITIAL_PASSWORD: process.env.INITIAL_PASSWORD,
    NEW_PASSWORD: process.env.NEW_PASSWORD,

    CAPTCHA_VALUE: process.env.CAPTCHA_VALUE,

    TIMEOUT: Number(process.env.TIMEOUT || 80000)

};
