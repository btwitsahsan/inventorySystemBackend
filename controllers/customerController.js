const expressAsyncHandler = require("express-async-handler");
const Customer = require("../models/customerModel");

const addCustomer = expressAsyncHandler(async (req, res) => {
  const { name, email, phone, address } = req.body;

  const customer = await Customer.create({
    name,
    email,
    phone,
    address,
  });
  if (customer) {
    res.status(201).json(customer);
  } else {
    res.status(400);
    throw new Error("Customer not Added");
  }
});

module.exports = {
  addCustomer,
};