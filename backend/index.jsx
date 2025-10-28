const express = require('express')
const cors = require('cors')
const morgan = require('morgan')


const app = express()
app.use(cors())
app.use(express.json()) // ✅ Allows Express to read JSON bodies


// Create custom token for request body
morgan.token('body', (req) => JSON.stringify(req.body))

// Use the custom format
app.use(morgan(':method :url :status :response-time ms :body'))



let persons = [
  { id: 1, name: 'Arto Hellas', number: '040-123456' },
  { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: 3, name: 'Dan Abramov', number: '12-43-234345' },
  { id: 4, name: 'Mary Poppendieck', number: '39-23-6423122' },
]

app.get('/api/persons', (req, res) => {
  res.json(persons)
})

// ✅ Step 3.2: Info Page
app.get('/info', (req, res) => {
  const total = persons.length
  const time = new Date()
  res.send(`
    <p>Phonebook has info for ${total} people</p>
    <p>${time}</p>
  `)
})

// ✅ Step 3.3: Get person by ID
app.get('/api/persons/:id', (req, res) => {
  const id = Number(req.params.id)
  const person = persons.find(person => person.id === id)

  if (person) {
    res.json(person)
  } else {
    res.status(404).end()
  }
})

// ✅ Step 3.4: Delete a person
app.delete('/api/persons/:id', (req, res) => {
  const id = Number(req.params.id)
  persons = persons.filter(person => person.id !== id)
  res.status(204).end()
})

// ✅ Step 3.6: POST new person with validation
app.post('/api/persons', (req, res) => {
  const body = req.body

  // ❌ Check if name or number missing
  if (!body.name) {
    return res.status(400).json({ error: 'name is missing' })
  }
  if (!body.number) {
    return res.status(400).json({ error: 'number is missing' })
  }

  // ❌ Check if name already exists
  const nameExists = persons.find(person => person.name === body.name)
  if (nameExists) {
    return res.status(400).json({ error: 'name must be unique' })
  }
  

  // ✅ Create person with random ID
  const newPerson = {
    id: Math.floor(Math.random() * 1000000),
    name: body.name,
    number: body.number,
  }

  persons.push(newPerson)
  res.json(newPerson)
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
