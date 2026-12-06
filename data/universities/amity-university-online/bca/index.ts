import { Course } from '../../../types';
import { semester_5 } from './semester-5';
import { semester_4 } from './semester-4';

export const bca: Course = {
    id: "bca",
    name: "BCA",
    semesters: [semester_4, semester_5]
};
