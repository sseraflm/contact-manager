const contacts = [];

function addContact(name, phone, email, isFavorite) {
    const contact = {
        name,
        phone,
        email,
        isFavorite,
    };
    contacts.push(contact);
}

function displayContacts() {
    for (const contact of contacts) console.log(contact);
}

function findContact(name) {
    const foundContact = contacts.find(contact => contact.name === name);
    return foundContact;
}

function removeContact(name) {
    const contactIndex = contacts.findIndex(contact => contact.name === name);
    if (contactIndex === -1) {
        return "Could not find the contact.";
    }
    contacts.splice(contactIndex, 1);
    return "Contact removed.";
}

function displayFavoriteContacts() {
    const favoriteContacts = contacts.filter(contact => contact.isFavorite);
    console.log(favoriteContacts);
}

//Tests

// displayContacts();

// addContact("sserafim", "123456789", "sserafim@yes.com", true);
// addContact("ssera", "123456789", "ssera@no.com", true);
// addContact("ill", "123456789", "ill@yes.com", false);

// displayContacts();

// console.log(findContact("ssera"));
// console.log(findContact("thisDoesNotExist"));

// displayFavoriteContacts();

// console.log(removeContact("ill"));

// displayContacts();

// console.log(removeContact("illit"));

// displayContacts();
// displayFavoriteContacts();
// console.log(findContact("ssera"));
