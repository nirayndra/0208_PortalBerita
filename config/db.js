require('dotenv').config({ quiet: true });
const { Sequelize } = require('sequelize');
const pg = require('pg');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    dialectModule: pg,

    logging: process.env.NODE_ENV === 'development' ? console.log : false,

    dialectOptions:
      process.env.DB_SSL === 'true'
        ? { ssl: { require: true, rejectUnauthorized: false } }
        : {},

    pool: { max: process.env.VERCEL ? 2 : 10, min: 0, idle: 10000, acquire: 30000 },

    define: {
      underscored: true,
      timestamps: true,
    },
  }
);

module.exports = sequelize;
