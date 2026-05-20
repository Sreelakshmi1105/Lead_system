const mongoose = require('mongoose')

const leadSchema = new mongoose.Schema({

    fullName: String,
    phone: String,
    email: String,
    location: String,
    propertyType: String,
    systemSize: String,
    source: String

})

const Lead = mongoose.model('user', leadSchema)

module.exports = Lead