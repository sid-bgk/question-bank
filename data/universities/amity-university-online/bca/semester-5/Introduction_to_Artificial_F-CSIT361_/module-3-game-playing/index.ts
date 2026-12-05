import { Module } from '../../../../../../types';
import { mcq } from './mcq';
import { brief } from './brief';
import { case_study } from './case-study';

export const module_3_game_playing: Module = {
    id: "module-3-game-playing",
    name: "Module 3: Game Playing",
    mcq,
    brief,
    case_study
};
