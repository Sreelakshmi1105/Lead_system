const leadSchema = new mongoose.Schema({

    fullName: String,
    phone: String,
    email: String,
    location: String,
    propertyType: String,
    systemSize: String,
    source: String,

    status: {
        type: String,
        default: "New Lead",
    }

},
{
    timestamps: true
});