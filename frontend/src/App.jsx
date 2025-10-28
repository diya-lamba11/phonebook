import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNumber] = useState("");
  const [filter, setFilter] = useState("");

  // ✅ Fetch data from backend
  useEffect(() => {
    axios.get("http://localhost:3001/api/persons").then((response) => {
      setPersons(response.data);
    });
  }, []);

  // ✅ Input handlers
  const handleNamechange = (event) => setNewName(event.target.value);
  const handleNumberchange = (event) => setNumber(event.target.value);
  const handleFilterchange = (event) => setFilter(event.target.value);

  // ✅ Filtered list
  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  );

  // ✅ Add or update person
  const addPerson = (event) => {
    event.preventDefault();

    const existingPerson = persons.find((p) => p.name === newName);

    if (existingPerson) {
      if (
        window.confirm(
          `${newName} is already added. Replace the old number with a new one?`
        )
      ) {
        const updatedPerson = { ...existingPerson, number: newNumber };

        axios
          .put(
            `http://localhost:3001/api/persons/${existingPerson.id}`,
            updatedPerson
          )
          .then((response) => {
            setPersons(
              persons.map((p) =>
                p.id !== existingPerson.id ? p : response.data
              )
            );
            setNewName("");
            setNumber("");
          })
          .catch((error) => {
            alert("Error updating person: " + error.message);
          });
      }
      return;
    }

    const personObject = {
      name: newName,
      number: newNumber,
    };

    axios
      .post("http://localhost:3001/api/persons", personObject)
      .then((response) => {
        setPersons(persons.concat(response.data));
        setNewName("");
        setNumber("");
      })
      .catch((error) => {
        alert("Error adding person: " + error.message);
      });
  };

  // ✅ Delete person
  const deletePerson = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      axios
        .delete(`http://localhost:3001/api/persons/${id}`)
        .then(() => {
          setPersons(persons.filter((p) => p.id !== id));
        })
        .catch((error) => {
          alert("Error deleting person: " + error.message);
        });
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter: <input value={filter} onChange={handleFilterchange} />
      </div>
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNamechange} />
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNumberchange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>
      <ul>
        {personsToShow.map((person) => (
          <li key={person.id}>
            {person.name} - {person.number}{" "}
            <button onClick={() => deletePerson(person.id, person.name)}>
              delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
