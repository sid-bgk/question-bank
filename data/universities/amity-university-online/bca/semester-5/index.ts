import { Semester } from '../../../../types';
import { introduction_to_enterprise_resource_planning } from './introduction-to-enterprise-resource-planning';
import { Fundamentals_of_E_Commerce_F_CSIT334 } from './Fundamentals_of_E-Commerce_F-CSIT334';
import { Data_Warehousing_Mining_F_CSIT341 } from './Data_Warehousing_Mining_F-CSIT341';
import { Introduction_to_Artificial_F_CSIT361_ } from './Introduction_to_Artificial_F-CSIT361_';
import { Professional_Ethics_F_PFE301_ } from './Professional_Ethics_F-PFE301_';

export const semester_5: Semester = {
    id: "semester-5",
    name: "Semester 5",
    subjects: [Data_Warehousing_Mining_F_CSIT341, Fundamentals_of_E_Commerce_F_CSIT334, Introduction_to_Artificial_F_CSIT361_, introduction_to_enterprise_resource_planning, Professional_Ethics_F_PFE301_]
};
