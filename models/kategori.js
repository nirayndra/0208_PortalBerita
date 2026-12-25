const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Kategori = sequelize.define(
  'Kategori',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nama: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: { notEmpty: { msg: 'Nama kategori wajib diisi' } },
    },
    slug: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true, 
    },
  },
  {
    tableName: 'kategori',
  }
);

module.exports = Kategori;
