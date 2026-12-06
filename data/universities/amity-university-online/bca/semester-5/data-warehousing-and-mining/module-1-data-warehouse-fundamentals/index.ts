import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_1_data_warehouse_fundamentals: Module = {
    id: "module-1-data-warehouse-fundamentals",
    name: "Module 1: Data Warehouse Fundamentals",
    mcq,
    brief,
    case_study
};
