import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_3_code_of_ethics: Module = {
    id: "module-3-code-of-ethics",
    name: "Module 3: Code of Ethics",
    mcq,
    brief,
    case_study
};
