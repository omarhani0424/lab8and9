const express = require('express');;
const router = express.Router();
const Course = require('../models/CourseSchema');
router.get('/', async (req, res)=>{
    const courses = await Course.find();
    res.send(courses);
});

router.get('/:id', (req, ress) =>{
    res.send(`course with id ${req.params.id}`);
}
);

router.post('/create', async(req, res)=>{
    const newcourse = await Course.create({
        title: req.body.title,
        Description: req.body.Description,
        instructorName: req.body.instructorName,
        price: req.body.price,
        Category: req.body.Category,
        NumberOfStudents: req.body.NumberOfStudents,
    });
    res.send(newcourse);
});

router.put

module.exports = router;