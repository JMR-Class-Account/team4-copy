const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/Auth');
const requireAdmin = require('../middleware/requireAdmin');
const
{
  listCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
} = require('../controllers/coursesController');

router.get('/', listCourses);//-----------------------------------------Lists current courses
router.get('/:courseId', getCourse);//----------------------------------Lists one course
router.post('/', requireAuth, requireAdmin, createCourse);//------------Creates a course
router.put('/:courseId', requireAuth, requireAdmin, updateCourse);//----Update/replace a course (delete if you'd rather just delete then remake the course)
router.patch('/:courseId', requireAuth, requireAdmin, updateCourse);//--Update part of the course (not full change like previous)
router.delete('/:courseId', requireAuth, requireAdmin, deleteCourse);//-Deletes a course (duh)

module.exports = router;

//the following code is for if users need to eroll in a couse

// router.post('/:courseId/enrollments', requireAuth, enrollInCourse);
// router.get('/:courseId/progress/me', requireAuth, getMyCourseProgress);
// router.get('/me/courses', requireAuth, listMyCourses);

// TO NOTE!!!
// This code won't be needed if the course completeion only updates when the user
// either completes it or they somehow update their progress (like submit smth)
// This can also be done in the controller/model so its only here depending on how
// we decide to deal with the progression of the course.
