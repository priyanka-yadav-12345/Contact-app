import Contact from "../models/contacts.model.js";

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().limit(100);
    res.render('home', { contacts });
  } catch (err) {
    console.error('Error fetching contacts:', err);
  }
};

export const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    res.render('show-contact', { contact });
  } catch (err) {
    res.status(500).send('Something went wrong while fetching contact');
  }
};

export const addContactPage = (req, res) => {
  res.render('add-contact');
};

export const addContact = async (req, res) => {
  try {
    await Contact.create(req.body);
    res.redirect('/');
  } catch (err) {
    console.error('Error adding contact:', err);
    res.status(500).send('Something went wrong while adding contact');
  }
};

export const updateContactPage = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    res.render('update-contact', { contact });
  } catch (err) {
    res.status(500).send('Something went wrong while loading update form');
  }
};

export const updateContact = async (req, res) => {
  try {
    const { first_name, last_name, email, phone, address } = req.body;
    await Contact.findByIdAndUpdate(req.params.id, { first_name, last_name, email, phone, address });
    res.redirect('/');
  } catch (err) {
    console.error('Update failed:', err);
    res.status(500).send('Something went wrong while updating');
  }
};

export const deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Something went wrong while deleting');
  }
};