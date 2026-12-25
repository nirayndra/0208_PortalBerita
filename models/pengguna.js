const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Pengguna = sequelize.define(
  'Pengguna',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nama: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: { msg: 'Nama wajib diisi' } },
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { isEmail: { msg: 'Format email tidak valid' } },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('admin', 'reader'),
      allowNull: false,
      defaultValue: 'reader',
    },
    refresh_token: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'pengguna',
    defaultScope: {
      attributes: { exclude: ['password', 'refresh_token'] },
    },
  }
);

Pengguna.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  delete values.refresh_token;
  return values;
};

module.exports = Pengguna;
