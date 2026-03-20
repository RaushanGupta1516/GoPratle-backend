
const express = require('express')
const router = express.Router()
const Requirement = require('../models/Requirements')

router.post('/', async (req, res) => {
  try {
    const body = req.body

    const payload = {
      eventName: body.eventName,
      eventType: body.eventType,
      startDate: body.startDate,
      endDate: body.endDate,
      location: body.location,
      venue: body.venue,
      hireType: body.hireType
    }

    if (body.hireType === 'event_planner') payload.plannerDetails = body.plannerDetails
    if (body.hireType === 'performer') payload.performerDetails = body.performerDetails
    if (body.hireType === 'crew') payload.crewDetails = body.crewDetails

    const newRequirement = new Requirement(payload)
    await newRequirement.save()

    res.status(201).json({ success: true, data: newRequirement })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

router.get('/', async (req, res) => {
  try {
    const all = await Requirement.find().sort({ createdAt: -1 })

    const grouped = {
      event_planner: [],
      performer: [],
      crew: []
    }

    all.forEach(r => {
      grouped[r.hireType].push(r)
    })

    res.json({ success: true, total: all.length, grouped })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router