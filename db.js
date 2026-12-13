const { Sequelize } = require("sequelize");
const fs = require("fs");
const path = require("path");

const database = path.join(__dirname, "database.sqlite");
const fixture = path.join(__dirname, "fixtures", "demo.sqlite");
try {
  fs.copyFileSync(fixture, database, fs.constants.COPYFILE_EXCL);
} catch (err) {
  if (err.code !== "EEXIST") throw err;
}

module.exports = new Sequelize({
  dialect: "sqlite",
  storage: database,
});
