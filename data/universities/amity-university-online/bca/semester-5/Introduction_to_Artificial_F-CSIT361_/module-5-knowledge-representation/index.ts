import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_5_knowledge_representation: Module = {
    id: "module-5-knowledge-representation",
    name: "Module 5: Knowledge Representation",
    mcq,
    brief,
    case_study
};
