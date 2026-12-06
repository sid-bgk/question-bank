import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_3_data_mining: Module = {
    id: "module-3-data-mining",
    name: "Module 3: Data Mining",
    mcq,
    brief,
    case_study
};
