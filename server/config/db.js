/**
 * Cat Booking System
 * Purrfect Stack | COMP229 | Developers: Gyubin Mun 301520556; Yosuke Nakamura 301526834; Juan Rojas 301520306; Tolga Unal 301439216; Yuhan Su 301533347.
 * This file serves as a function to connect to MongoDB, provided by the connection strings in the .env file.
 */


let mongoose = require('mongoose');
require('dotenv').config()

module.exports = async function(){
  try {
    await mongoose.connect(process.env.ATLASDB);
    console.log("You successfully connected to MongoDB!");
    return mongoose;
    } catch (err) {
      console.dir(err);
    }
}