import { Semester } from '../../../../types';
import { introduction_to_enterprise_resource_planning } from './introduction-to-enterprise-resource-planning';
import { fundamentals_of_e_commerce } from './fundamentals-of-e-commerce';
import { data_warehousing_and_mining } from './data-warehousing-and-mining';
import { introduction_to_artificial_intelligence } from './introduction-to-artificial-intelligence';
import { professional_ethics } from './professional-ethics';

export const semester_5: Semester = {
    id: "semester-5",
    name: "Semester 5",
    subjects: [data_warehousing_and_mining, fundamentals_of_e_commerce, introduction_to_artificial_intelligence, introduction_to_enterprise_resource_planning, professional_ethics]
};
