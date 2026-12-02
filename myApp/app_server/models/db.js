const mongoose = require('mongoose');

const dbURI = process.env.MONGODB_URI;

mongoose.connection.on('disconnected',()=>{

  console.log('Mongoose is Disconnected');
});

mongoose.connect(dbURI)
  .then(() => console.log('Mongoose is Finally Connected'))
  .catch(err => console.log('Could not connect:', err));

require('./songs');