import 'dotenv/config'
import app from './app.js'
import connectDatabase from './config/database.js'

const port = process.env.PORT || 5001

await connectDatabase()
app.listen(port, '0.0.0.0', () => console.log(`resume.io API listening on http://localhost:${port}`))
