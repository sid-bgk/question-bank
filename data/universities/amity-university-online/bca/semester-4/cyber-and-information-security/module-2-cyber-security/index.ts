import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_2_cyber_security: Module = {
    id: "module-2-cyber-security",
    name: "Module 2: Cyber Security",
    mcq,
    brief,
    case_study
};
