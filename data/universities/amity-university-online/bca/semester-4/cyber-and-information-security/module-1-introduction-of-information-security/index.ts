import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_1_introduction_of_information_security: Module = {
    id: "module-1-introduction-of-information-security",
    name: "Module 1: Introduction of Information Security",
    mcq,
    brief,
    case_study
};
