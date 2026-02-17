import { Component, useState } from 'react';
import './TelBook.css'

const ContactList = ({ name, number, filter, delet }) => {
    const filterList = () => {
        const lengthText = filter.length
        const listString = name.slice(0, lengthText)

        if (listString === filter) {
            console.log(true)
            return true
        } else if (lengthText === 0) {
            console.log(true)
            return true
        } else {
            console.log(false)
            return false
        }
    }

    return (
        <>
            <div className='contact-box' style={filterList() ? { display: 'flex' } : { display: 'none' }}>
                <li className='contact'>{`${name} ${number}`}</li>
                <button onClick={() => delet(name)}>видалити контакт</button>
            </div>
        </>
    )
}

export default class TelBook extends Component {
    state = {
        contacts: [],
        name: '',
        number: '',
        filter: '',
    }

    componentDidMount() {
        const dataContacts = localStorage.getItem('contacts')

        this.setState({
            contacts: JSON.parse(dataContacts)
        })
    }

    componentDidUpdate(prevProps, prevState) {
  if (this.state.contacts !== prevState.contacts) {
    localStorage.setItem('contacts', JSON.stringify(this.state.contacts))
  }
}

    handleChange = (e) => {
        const { name, value } = e.target

        this.setState(prev => ({
            ...prev,
            [name]: value
        }))
        console.log(value)
    }

    handleSubmit = (event) => {
        event.preventDefault()

        if (this.state.contacts.some(contact => contact.name === this.state.name)) {
            return alert(`${this.state.name} is already in contacts`)
        } else {
            this.setState(prev => ({
                ...prev,
                contacts: [...prev.contacts, { name: prev.name, number: prev.number }],
                number: '',
                name: ''
            }))
        }

    }

    handleOrder = (event) => {
        const { name, value } = event.target
        this.setState(prev => ({
            ...prev,
            [name]: value
        }))
    }

    isDelet = (eDelet) => {
        const newList = this.state.contacts.filter(e => e.name != eDelet)
        this.setState({
            contacts: newList
        })
    }

    render() {
        const { name, contacts, number, filter } = this.state

        return (
            <>
                <h1 className="title-form">Ponebook</h1>
                <form className='add-tel-form' onSubmit={this.handleSubmit}>
                    <label className='tel-name'>
                        Name
                        <input
                            onChange={this.handleChange}
                            value={name}
                            type="text"
                            name="name"
                            pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                            title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                            required
                        />
                    </label>

                    <label className='tel-number'>
                        Number
                        <input
                            onChange={this.handleChange}
                            value={number}
                            type="tel"
                            name="number"
                            pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                            title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                            required
                        />
                    </label>
                    <button type='submit' className='submit'>Add contact</button>
                </form>
                <h1>Contacts</h1>
                <div>
                    <p>Find contacts by name</p>
                    <input type="text" name='filter' onChange={this.handleOrder} />
                </div>
                <ul className="tel-list">
                    {contacts.map((contact, index) => (
                        <ContactList key={index} filter={filter} delet={this.isDelet} name={contact.name} number={contact.number} />
                    ))}
                </ul>
            </>
        )
    }
}