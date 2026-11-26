//  API endpoints

const express = require('express');
const Lead = require('../models/Lead');

const router = express.Router();
const auth = require('../middleware/auth');
router.use(auth);

// GET /api/leads (get all leads)
router.get('/', async (req, res, next) => {
    try {
        const leads = await Lead.find().sort({ createdDate: -1 });
        res.json(leads);
    } catch (err) {
        next(err);
    }
});

//POST /api/leads (add a new lead)
router.post('/', async (req, res, next) => {
    try {
        const lead = await Lead.create(req.body);
        res.status(201).json(lead);
    } catch (err) {
        next(err);
    }
});

//PUT /api/leads/id (update an existing lead)
router.put('/:id', async (req, res, next) => {
    try {
        const updatedLead = await Lead.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedLead) {
            return res.status(404).json({ message: 'Lead not Found' });
        }
        res.json(updatedLead);
    } catch (err) {
        next(err);
    }
});

// DELETE /api/leads/id (delete a lead) 
router.delete('/:id', async (req, res, next) => {
    try {
        const deletedLead = await Lead.findByIdAndDelete(req.params.id);
        if (!deletedLead) {
            return res.status(404).json({ message: 'Lead not found' });
        }
        res.json({ message: 'Lead deleted successfully' });
    } catch (err) {
        next(err);
    }
});

module.exports = router;