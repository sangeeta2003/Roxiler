const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const { USER_ROLES } = require("../utils/constants");

const User = sequelize.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(60), allowNull: false },
    email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    address: { type: DataTypes.STRING(400), allowNull: false },
    password: { type: DataTypes.STRING(255), allowNull: false },
    role: {
      type: DataTypes.ENUM(USER_ROLES.ADMIN, USER_ROLES.USER, USER_ROLES.OWNER),
      allowNull: false,
      defaultValue: USER_ROLES.USER,
    },
  },
  {
    tableName: "users",
    timestamps: true,
    defaultScope: {
      attributes: { exclude: ["password"] },
    },
    scopes: {
      withPassword: {},
    },
  }
);

module.exports = User;
