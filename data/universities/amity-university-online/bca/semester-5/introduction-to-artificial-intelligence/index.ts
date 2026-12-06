import { Subject } from '../../../../../types';
import { module_1_introduction_to_ai_and_problem_representation } from './module-1-introduction-to-ai-and-problem-representation';
import { module_2_heuristic_search_techniques } from './module-2-heuristic-search-techniques';
import { module_3_game_playing } from './module-3-game-playing';
import { module_4_logic } from './module-4-logic';
import { module_5_knowledge_representation } from './module-5-knowledge-representation';

export const introduction_to_artificial_intelligence: Subject = {
    id: "introduction-to-artificial-intelligence",
    name: "Introduction to Artificial Intelligence",
    modules: [module_1_introduction_to_ai_and_problem_representation, module_2_heuristic_search_techniques, module_3_game_playing, module_4_logic, module_5_knowledge_representation]
};
