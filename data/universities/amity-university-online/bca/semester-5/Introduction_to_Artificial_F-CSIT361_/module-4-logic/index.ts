import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_4_logic: Module = {
    id: "module-4-logic",
    name: "Module 4: Logic",
    mcq,
    brief,
    case_study
};
