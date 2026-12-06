import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_4_sustainable_practices: Module = {
    id: "module-4-sustainable-practices",
    name: "Module 4: Sustainable Practices",
    mcq,
    brief,
    case_study
};
