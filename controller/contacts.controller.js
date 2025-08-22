import Contact from "../models/contacts.model.js";
import mongoose from "mongoose"
export const getContacts = async (req, res) => {
  try {
    const {page=1,limit =3 } = req.query
    const options = {
      page: parseInt(page),
      limit: parseInt(limit)
    }
   // const contacts = await Contact.find().limit(100);
   const result = await Contact.paginate({},options);
   //res.send(result);
   //res.render('home',{contacts})
    res.render('home', { totalDocs: result.totalDocs,
  limit: result.limit,
  totalPages: result.totalPages,
  currentPage: result.page,
  Counter: result.pagingCounter,
  hasPrevPage: result.hasPrevPage,
  hasNextPage: result.hasNextPage,
  prevPage: result.prevPage,
  nextPage: result.nextPage,
  //currentPage: page,
  contacts: result.docs
});
    
  } catch (err) {
    console.error('Error fetching contacts:', err);
  }
};

export const getContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.render('404', { message: "Invalid Id" }); // <-- return lagana zaroori hai
  }

  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.render('404', { message: "Contact not found" });

    res.render('show-contact', { contact });
  } catch (error) {
    res.render('500', { message: error }); // error.message best practice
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
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
     res.render('404',{ message: "Invalid Id"})
    }
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.render('404', { message: "Contact not found" });
    res.render('update-contact', { contact });
  } catch (err) {
    res.status(500).send('Something went wrong while loading update form');
  }
};

export const updateContact = async (req, res) => {
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
     res.render('404',{ message: "Invalid Id"})
    }
  try {
     const contact = await Contact.findById(req.params.id);
    if (!contact) return res.render('404', { message: "Contact not found" });
    await Contact.findByIdAndUpdate(req.params.id,req.body );
    res.redirect('/');
  } catch (err) {
    console.error('Update failed:', err);
    res.status(500).send('Something went wrong while updating');
  }
};

export const deleteContact = async (req, res) => {
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
     res.render('404',{ message: "Invalid Id"})
    }
  try {
   const contact =  await Contact.findByIdAndDelete(req.params.id);
    if(!contact) return res.render('404', { message: "Contact not found" });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Something went wrong while deleting');
  }
};