const mongoose = require('mongoose');
const Track = mongoose.model('Track');

// getting all my songs from the database in mongoDB

const songsList = async (req, res) => {
  try {
    const songs = await Track.find();
    if (!songs.length) {
      return res.status(404).json({ message: "No songs found" });
    }
    res.status(200).json(songs);
  } catch (err) {
    res.status(500).json({ message: "Could not get songs" });
  }
};

module.exports = { songsList };