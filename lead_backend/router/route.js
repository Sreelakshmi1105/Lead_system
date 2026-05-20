const express = require('express')

const router = express.Router()

const { addLead } = require('../controller/leadcontroller')
const { getLeads } = require('../controller/leadcontroller')
const { updateLead } = require('../controller/leadcontroller')
const { deleteLead } = require('../controller/leadcontroller')

router.post('/add', addLead);
// GET ALL LEADS
router.get("/all", getLeads);
// UPDATE LEAD
router.put("/update/:id", updateLead);

// DELETE LEAD
router.delete("/delete/:id", deleteLead);


module.exports = router