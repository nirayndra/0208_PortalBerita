const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Artikel = sequelize.define(
  'Artikel',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    pengguna_id: {
      type: DataTypes.INTEGER,
      allowNull: false, //penulis (admin)
    },
    judul: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: { msg: 'Judul wajib diisi!' } },
    },
    slug: {
      type: DataTypes.STRING(280),
      allowNull: false,
      unique: true,
    },
    isi: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: { msg: 'Isi berita wajib diisi!' } },
    },
    url_thumbnail: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    tag_lokasi: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('draft', 'published'),
      allowNull: false,
      defaultValue: 'draft', //hanya published yang tampil ke publik
    },
  },
  {
    tableName: 'artikel',
    //index untuk mempercepat filter/pencarian dan join
    indexes: [
      { fields: ['pengguna_id'] },
      { fields: ['tag_lokasi'] },
      { fields: ['status'] },
    ],
  }
);

module.exports = Artikel;
