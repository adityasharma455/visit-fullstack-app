
const Visit = require("../models/Visit");

const createVisit = async (req, res) => {
    console.log("Reach at controller")
    try {
        const {
            clientId,
            customerName,
            contactPerson,
            customerEmail,
            location,
            visitDate,
            territory,
            rawNotes,
            meetingSummary,
            painPoints,
            actionItems,
            nextStep,
            customerEmotion,
            dealProbability,
            suggestedStrategy,
            outcomeStatus,
            followUpDate,
            aiStatus
        } = req.body;

        // Basic validation
        if (!clientId?.trim() || !customerName?.trim() || !visitDate) {
            return res.status(400).json({
                message: "Client ID, customer name and visit date are required"
            });
        }

        // Create visit in MongoDB
        const visit = await Visit.create({
            clientId: clientId.trim(),

            // Get salesperson from authenticated JWT
            salesPerson: req.user.userId,

            customerName: customerName.trim(),
            contactPerson,
            customerEmail,
            location,
            visitDate,
            territory,
            rawNotes,
            meetingSummary,
            painPoints,
            actionItems,
            nextStep,
            customerEmotion,
            dealProbability,
            suggestedStrategy,
            outcomeStatus,
            followUpDate,
            aiStatus
        });

        return res.status(201).json({
            message: "Visit created successfully",
            visit
        });

    } catch (error) {

        // Duplicate visit protection
        if (error.code === 11000) {
            return res.status(409).json({
                message: "This visit has already been synced"
            });
        }

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

const getAllVisits = async (req, res) => {
    try {

        const visits = await Visit.find({
            salesPerson: req.user.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Visits fetched successfully",
            count: visits.length,
            visits
        });

    } catch (error) {

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });

    }
};

module.exports = {createVisit, getAllVisits};