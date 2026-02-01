const router = require('express').Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

// GET all tasks
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({user: req.user.id}).sort({ createdAt: -1 }); // Sort by newest first
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new task
router.post('/', auth, async (req, res) => {
  try {
    const newTask = new Task({...req.body, user: req.user.id});
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update a task (Status or Details)
router.put('/:id', auth, async (req, res) => {
    const updatedTask = await Task.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id }, 
        req.body,
        { new: true }
    );
    res.json(updatedTask);
});

// DELETE a task
router.delete('/:id', auth, async (req, res) => {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Task deleted' });
});

module.exports = router;