export default (sequelize, DataTypes) => {
    const Purok = sequelize.define("Purok", {
        purok_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }, {
        tableName: "Puroks",
        underscored: true,
    });
    return Purok;
};