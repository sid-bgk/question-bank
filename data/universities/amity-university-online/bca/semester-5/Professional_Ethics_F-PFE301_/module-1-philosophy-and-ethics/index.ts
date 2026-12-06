import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_1_philosophy_and_ethics: Module = {
    id: "module-1-philosophy-and-ethics",
    name: "Module 1: Philosophy and Ethics",
    mcq,
    brief,
    case_study
};
