const { Task, User } = require('../models');

// CREATE task
const createTask = async (req, res) => {
    try {
        const { name, details, userId } = req.body;

        if (!name || !details || !userId)
            return res.status(400).json({ error: 'name, details, userId required' });

        const user = await User.findByPk(userId);
        if (!user) return res.status(400).json({ error: 'UserId not found' });

        const task = await Task.create({ name, details, userId });

        // Fetch task again with nested user
        const taskWithUser = await Task.findOne({
            where: { id: task.id },
            include: {
                model: User,
                as: 'user',
                attributes: ['id', 'username', 'email', 'createdAt', 'updatedAt']
            }
        });

        res.status(201).json(taskWithUser);
    } catch (err) {
        console.error('CREATE /api/tasks error:', err);
        res.status(500).json({ error: err.message });
    }
};

// GET all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.findAll({
            include: {
                model: User,
                as: 'user',
                attributes: ['id', 'username', 'email', 'createdAt', 'updatedAt']
            }
        });
        res.json(tasks);
    } catch (err) {
        console.error('GET /api/tasks error:', err);
        res.status(500).json({ error: err.message });
    }
};

// GET single task by ID
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findOne({
            where: { id },
            include: {
                model: User,
                as: 'user',
                attributes: ['id', 'username', 'email', 'createdAt', 'updatedAt']
            }
        });

        if (!task) return res.status(404).json({ message: 'Task not found' });

        res.json(task);
    } catch (err) {
        console.error('GET /api/tasks/:id error:', err);
        res.status(500).json({ error: err.message });
    }
};

// UPDATE task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, details, userId } = req.body;

        const task = await Task.findByPk(id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        const user = await User.findByPk(userId);
        if (!user) return res.status(400).json({ error: 'UserId not found' });

        await task.update({ name, details, userId });

        const updatedTask = await Task.findOne({
            where: { id },
            include: {
                model: User,
                as: 'user',
                attributes: ['id', 'username', 'email', 'createdAt', 'updatedAt']
            }
        });

        res.json(updatedTask);
    } catch (err) {
        console.error('UPDATE /api/tasks/:id error:', err);
        res.status(500).json({ error: err.message });
    }
};

// DELETE task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findByPk(id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        await task.destroy();
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        console.error('DELETE /api/tasks/:id error:', err);
        res.status(500).json({ error: err.message });
    }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };