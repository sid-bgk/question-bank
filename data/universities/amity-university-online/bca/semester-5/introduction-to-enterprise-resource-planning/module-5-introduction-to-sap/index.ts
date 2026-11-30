import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_5_introduction_to_sap: Module = {
    id: "module-5-introduction-to-sap",
    name: "Module 5: Introduction to SAP",
    mcq,
    brief,
    case_study
};
