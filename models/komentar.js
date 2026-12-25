const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Komentar = sequelize.define(
  'Komentar',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    artikel_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    pengguna_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    isi: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: { msg: 'Isi komentar wajib diisi' } },
    },
  },
  {
    tableName: 'komentar',
    indexes: [{ fields: ['artikel_id'] }, { fields: ['pengguna_id'] }],
  }
);

module.exports = Komentar;
