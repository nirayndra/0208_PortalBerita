const sequelize = require('../config/db');

const Pengguna = require('./pengguna');
const Kategori = require('./kategori');
const Artikel = require('./artikel');
const Komentar = require('./komentar');
const Pengumuman = require('./pengumuman');
const ArtikelKategori = require('./artikelkategori');

// aturan hapus/ubah data induk yang dipakai berulang
const CASCADE = { onDelete: 'CASCADE', onUpdate: 'CASCADE' };   // anak ikut terhapus
const RESTRICT = { onDelete: 'RESTRICT', onUpdate: 'CASCADE' }; // induk tidak boleh dihapus jika masih dipakai

Pengguna.hasMany(Artikel, { foreignKey: 'pengguna_id', as: 'artikel', ...RESTRICT });
Artikel.belongsTo(Pengguna, { foreignKey: 'pengguna_id', as: 'penulis', ...RESTRICT });

Artikel.belongsToMany(Kategori, {
  through: ArtikelKategori,
  foreignKey: 'artikel_id',
  otherKey: 'kategori_id',
  as: 'kategori',
  constraints: false,
});
Kategori.belongsToMany(Artikel, {
  through: ArtikelKategori,
  foreignKey: 'kategori_id',
  otherKey: 'artikel_id',
  as: 'artikel',
  constraints: false,
});

Artikel.hasMany(Komentar, { foreignKey: 'artikel_id', as: 'komentar', ...CASCADE });
Komentar.belongsTo(Artikel, { foreignKey: 'artikel_id', as: 'artikel', ...CASCADE });

Pengguna.hasMany(Komentar, { foreignKey: 'pengguna_id', as: 'komentar', ...CASCADE });
Komentar.belongsTo(Pengguna, { foreignKey: 'pengguna_id', as: 'pengguna', ...CASCADE });

Pengguna.hasMany(Pengumuman, { foreignKey: 'pengguna_id', as: 'pengumuman', ...RESTRICT });
Pengumuman.belongsTo(Pengguna, { foreignKey: 'pengguna_id', as: 'penulis', ...RESTRICT });

module.exports = {
  sequelize,
  Pengguna,
  Kategori,
  Artikel,
  Komentar,
  Pengumuman,
  ArtikelKategori,
};
