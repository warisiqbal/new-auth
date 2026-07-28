const dotenv = require('dotenv'); 

dotenv.config()

if(!process.env.DATABASE_URL){
    throw new Error('DATABASE_URL is not defined in the environment variables');
}

const config = {
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET
};

module.exports = config;