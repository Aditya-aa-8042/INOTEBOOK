
const mongoose = require('mongoose');
const mongoURI = "mongodb://localhost:27017/inotebook?readPreference=primary&appname=MongoDB%20Compass&directConnection=true&ssl=false"


const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB succesfully');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    // Don't exit the process here — keep the server running so we can
    // debug and return control to the caller. Nodemon will not enter a
    // crash loop and you can start MongoDB without losing server logs.
    // If you prefer the process to stop on DB failure, uncomment below.
    // process.exit(1);
  }
};

module.exports = connectToMongo;
