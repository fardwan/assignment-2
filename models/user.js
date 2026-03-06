const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const User = sequelize.define('User', {
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { notEmpty: true }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { notEmpty: true, isEmail: true }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { notEmpty: true, len: [6,100] }
        }
    }, {
        tableName: 'Users',
        timestamps: true
    });

    User.associate = (models) => {
        User.hasMany(models.Task, { foreignKey: 'userId', as: 'tasks' });
    };

    return User;
};