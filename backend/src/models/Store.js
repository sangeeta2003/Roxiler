const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Store = sequelize.define(
  "Store",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    address: { type: DataTypes.STRING(400), allowNull: false },
    ownerId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  },
  { tableName: "stores", timestamps: true }
);

module.exports = Store;
