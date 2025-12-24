const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
title: String,
Description : String,
instructorName: String,
price: Number,
Category: String,
NumberOfStudents: Number,
});
module.exports = mongoose.model('Course', courseSchema);