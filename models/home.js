const mongoose = require('mongoose');

const homeSchema = mongoose.Schema({
  houseName: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  rating: { type: Number, required: true },
  photo: String, 
});

// homeSchema.pre('findOneAndDelete', async function () {
//   console.log('came to pre hook while deleting a home');
//   const homeID = this.getQuery()._id;
//   await favourite.deleteMany({homeID : homeID});
// })


module.exports = mongoose.model("Home", homeSchema)
