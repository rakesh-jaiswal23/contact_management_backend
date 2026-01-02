const Contact = require("../models/Contact")

// Create a new contact
exports.createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body

    // Validation
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and phone are required",
      })
    }

    const newContact = new Contact({
      name,
      email,
      phone,
      message: message || "",
    })

    const savedContact = await newContact.save()

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: savedContact,
    })
  } catch (error) {
    console.error(" Create contact error:", error)
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Get all contacts
exports.getContacts = async (req, res) => {
  try {
    const { sortBy = "newest" } = req.query

    let sortOption = {}
    if (sortBy === "oldest") {
      sortOption = { createdAt: 1 }
    } else if (sortBy === "name") {
      sortOption = { name: 1 }
    } else {
      sortOption = { createdAt: -1 }
    }

    const contacts = await Contact.find().sort(sortOption)

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    })
  } catch (error) {
    console.error(" Get contacts error:", error)
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Update a contact by ID
exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params
    const { name, email, phone, message } = req.body

    // Validation
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and phone are required",
      })
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      {
        name,
        email,
        phone,
        message: message || "",
      },
      { new: true, runValidators: true },
    )

    if (!updatedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      })
    }

    res.status(200).json({
      success: true,
      message: "Contact updated successfully",
      data: updatedContact,
    })
  } catch (error) {
    console.error(" Update contact error:", error)
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Delete a contact
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params

    const contact = await Contact.findByIdAndDelete(id)

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      })
    }

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
    })
  } catch (error) {
    console.error(" Delete contact error:", error)
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
