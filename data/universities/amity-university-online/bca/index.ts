import { Course } from '../../../types';
import { semester_5 } from './semester-5';
import { semester_4 } from './semester-4';
import { semester_3 } from './semester-3';

export const bca: Course = {
    id: "bca",
    name: "BCA",
    semesters: [semester_3, semester_4, semester_5]
};
