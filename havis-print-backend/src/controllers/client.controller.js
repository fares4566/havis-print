const Client = require('../models/Client.model');

// GET /api/clients
const getAllClients = async (req, res, next) => {
    try {
        const clients = await Client.find().sort({ createdAt: -1 }).lean();
        res.json({ success: true, count: clients.length, data: clients });
    } catch (err) {
        next(err);
    }
};

// GET /api/clients/:id
const getClientById = async (req, res, next) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) return res.status(404).json({ success: false, message: 'Client not found.' });
        res.json({ success: true, data: client });
    } catch (err) {
        next(err);
    }
};

// POST /api/clients
const createClient = async (req, res, next) => {
    try {
        const { name, phone, email } = req.body;
        const client = await Client.create({ name, phone, email });
        res.status(201).json({ success: true, data: client });
    } catch (err) {
        next(err);
    }
};

// PUT /api/clients/:id
const updateClient = async (req, res, next) => {
    try {
        const { name, phone, email } = req.body;
        const client = await Client.findByIdAndUpdate(
            req.params.id,
            { name, phone, email },
            { new: true, runValidators: true }
        );
        if (!client) return res.status(404).json({ success: false, message: 'Client not found.' });
        res.json({ success: true, data: client });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/clients/:id
const deleteClient = async (req, res, next) => {
    try {
        const client = await Client.findByIdAndDelete(req.params.id);
        if (!client) return res.status(404).json({ success: false, message: 'Client not found.' });
        res.json({ success: true, message: 'Client deleted successfully.' });
    } catch (err) {
        next(err);
    }
};

module.exports = { getAllClients, getClientById, createClient, updateClient, deleteClient };
