import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_1_introduction_to_enterprise_resource_planning: Module = {
    id: "module-1-introduction-to-enterprise-resource-planning",
    name: "Module 1: Introduction to Enterprise Resource Planning",
    mcq,
    brief,
    case_study
};
