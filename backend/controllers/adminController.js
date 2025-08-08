// backend/controllers/adminController.js
const Item = require('../models/Item');
const User = require('../models/User');
const AbuseReport = require('../models/AbuseReport');

// @desc    Get all items (pending, approved, etc.)
// @route   GET /api/admin/items
// @access  Admin
const getAllItemsForAdmin = async (req, res) => {
    try {
        const items = await Item.find({}).populate('postedBy', 'name email').sort({ createdAt: -1 });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve an item post
// @route   PATCH /api/admin/items/:id/approve
// @access  Admin
// const approveItem = async (req, res) => {
//     try {
//         const item = await Item.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
//         if (!item) return res.status(404).json({ message: 'Item not found' });
//         res.json(item);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

const approveItem = async (req, res) => {
    try {
        console.log("Clicked Approve Item!!");
        // Log the incoming request for debugging
        console.log('Approving item with ID:', req.params.id);

        // Find the item and update its approval status
        const item = await Item.findByIdAndUpdate(
            req.params.id, 
            { 
                isApproved: true, 
               // status  // Optionally, update the status as well
            }, 
            { new: true } // Return the updated item
        );

        if (!item) {
            // If item not found, return 404
            console.log('Item not found with ID:', req.params.id);
            return res.status(404).json({ message: 'Item not found' });
        }

        // If successful, send back the updated item with a success message
        console.log('Item approved successfully:', item);
        res.json({ message: 'Item approved successfully', item });

    } catch (error) {
        // Log the error for debugging
        console.error('Error approving item:', error.message);
        res.status(500).json({ message: 'Server error while approving item', error: error.message });
    }
};


// @desc    Delete an item
// @route   DELETE /api/admin/items/:id
// @access  Admin
const deleteItem = async (req, res) => {
    try {
        console.log('Deleting item with ID:', req.params.id);
        const item = await Item.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ message: 'Item not found' });
        res.json({ message: 'Item removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Admin
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Block or unblock a user
// @route   PATCH /api/admin/users/:id/block
// @access  Admin
const toggleBlockUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.isBlocked = !user.isBlocked;
        await user.save();
        res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully.`, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getAbuseReports = async (req, res) => {
    try {
        const reports = await AbuseReport.find().populate('reportedBy', 'name email').populate('itemId', 'title');
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update abuse report status (reviewed or resolved)
// @route   PATCH /api/admin/reports/:id/status
// @access  Admin
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body; // 'reviewed' or 'resolved'
        const report = await AbuseReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }

        report.status = status;
        await report.save();
        res.json({ message: `Report marked as ${status}.`, report });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = { getAllItemsForAdmin, approveItem, deleteItem, getAllUsers, toggleBlockUser,getAbuseReports,updateReportStatus };