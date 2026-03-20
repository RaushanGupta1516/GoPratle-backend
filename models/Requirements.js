
const mongoose = require('mongoose')

const requirementSchema = new mongoose.Schema({
  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  location: { type: String, required: true },
  venue: { type: String },

  hireType: { type: String, required: true }, // event_planner | performer | crew

  plannerDetails: {
    budget: String,
    guestCount: Number,
    eventStyle: String,
    specialRequirements: String
  },

  performerDetails: {
    performerType: String,
    genre: String,
    duration: String,
    budget: String,
    specialRequirements: String
  },

  crewDetails: {
    roles: [String],
    crewCount: Number,
    budget: String,
    specialRequirements: String
  }

}, { timestamps: true })

module.exports = mongoose.model('Requirement', requirementSchema)