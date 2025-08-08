const { default: mongoose } = require("mongoose");
const customerSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, "please add a name"],
  },
  email: {
    type: String,
    required: [true, "please add email"],
    unique: true,
    trim: true,
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address",
    ],
  },
  role: {
    type: String,
    required: [true],
    default: "customer",
    enum: ["customer", "admin"],
  },
  phone: {
    type: String,
    default: "+92",
  },
  address: {
    type: Object,
    required: [true, "please add an address"],
    default: {
      address: "N/A",
      state: "N/A",
      country: "N/A",
    },
  },
},{
  timestamps: true,
});

const Customer = mongoose.model("Customer", customerSchema);

module.exports = Customer;
