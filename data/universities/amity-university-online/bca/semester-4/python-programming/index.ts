import { Subject } from '../../../../../types';
import { module_1_basic_concepts_of_python_programming } from './module-1-basic-concepts-of-python-programming';
import { module_2_conditional_and_looping_statements_in_python } from './module-2-conditional-and-looping-statements-in-python';
import { module_3_function_in_python } from './module-3-function-in-python';
import { module_4_data_structure_in_python } from './module-4-data-structure-in-python';
import { module_5_input_output_in_python } from './module-5-input-output-in-python';

export const python_programming: Subject = {
    id: "python-programming",
    name: "Python Programming",
    modules: [module_1_basic_concepts_of_python_programming, module_2_conditional_and_looping_statements_in_python, module_3_function_in_python, module_4_data_structure_in_python, module_5_input_output_in_python]
};
