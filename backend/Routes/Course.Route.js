import { Router } from "express";
import CourseController from "../Controller/Course.Controller.js";

const router = Router();


router.get('/', CourseController.getAllCourses)





export default router;