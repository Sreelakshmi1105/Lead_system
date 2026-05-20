const Lead = require("../models/lead");


// ADD NEW LEAD
exports.addLead = async (req, res) => {

    try {

        const {
            fullName,
            phone,
            email,
            location,
            propertyType,
            systemSize,
            source,
        } = req.body;


        if (
            !fullName ||
            !phone ||
            !email ||
            !location
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields",
            });
        }



        const lead = new Lead({

            fullName,
            phone,
            email,
            location,
            propertyType,
            systemSize,
            source,

        });

        await lead.save();

 res.status(201).json({
            success: true,
            message: "Lead Added Successfully",
            data: lead,

        });

    } catch (err) {
        res.status(500).json({
              success: false,

            message: "Failed to add lead",

        });

    }

};


// GET ALL LEADS

exports.getLeads = async (req, res) => {

    try {

     
        const leads = await Lead.find();


        
        res.status(200).json({

            success: true,

            total: leads.length,

            data: leads,

        });

    } catch (err) {

       
        res.status(500).json({

            success: false,

            message: err.message,

        });

    }

};


// EDIT  LEAD

exports.updateLead = async (req, res) => {

    try {

      
        const updatedLead = await Lead.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
            }

        );


        
        if (!updatedLead) {

            return res.status(404).json({

                success: false,

                message: "Lead Not Found",

            });

        }

        res.status(200).json({

            success: true,

            message: "Lead Updated Successfully",

            data: updatedLead,

        });

    } catch (err) {

        // Error Response
        res.status(500).json({

            success: false,

            message: err.message,

        });

    }

};


// DELETE LEAD

exports.deleteLead = async (req, res) => {

    try {

        
        const deletedLead = await Lead.findByIdAndDelete(
            req.params.id
        );


       
        if (!deletedLead) {
              return res.status(404).json({
                success: false,
               message: "Lead Not Found",

            });

        }


      
        res.status(200).json({

            success: true,

            message: "Lead Deleted Successfully",

        });

    } catch (err) {

      
        res.status(500).json({

            success: false,

            message: err.message,

        });

    }

};



//dashbord

exports.dashboardAnalytics = async (req, res) => {

    try {

        
        const totalLeads = await Lead.countDocuments();

        const newLeads = await Lead.countDocuments({
            status: "New Lead",
        });


       
        const wonLeads = await Lead.countDocuments({
            status: "Won",
        });


        
        const contactedLeads = await Lead.countDocuments({
            status: "Contacted",
        });


       
        const lostLeads = await Lead.countDocuments({
            status: "Lost",
        });


       
        const conversionRate =
            totalLeads > 0
                ? ((wonLeads / totalLeads) * 100).toFixed(2)
                : 0;



        const recentLeads = await Lead.find()
            .sort({ createdAt: -1 })
            .limit(5);


      
        res.status(200).json({

            success: true,

            analytics: { totalLeads,newLeads, wonLeads, contactedLeads, lostLeads,conversionRate,recentLeads,

            },

        });

    } catch (err) {

       
        res.status(500).json({

            success: false,

            message: "Failed to Fetch Dashboard Data",

        });

    }

};