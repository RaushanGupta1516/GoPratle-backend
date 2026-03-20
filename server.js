const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const requirementRoutes = require('./routes/requirements')

const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL || '*'
}))
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ mongodb connected'))
  .catch((err) => console.log(err))

app.use('/api/requirements', requirementRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`server running on port ${PORT}`))