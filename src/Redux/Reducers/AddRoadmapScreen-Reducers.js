import AddRoadmapSteps from '../../components/AddRoadmapStepsComponent';
import { roadmapStepsComponentDataForStep1, 
    roadmapStepBasicDetails } from '../../utils/AddRoadmapStepsDataUtils';

const addRoadmapStepsDataReducerInitialState = {
    roadmapStepsComponentArray: [<AddRoadmapSteps {...roadmapStepsComponentDataForStep1} />],
    roadmapStepsData: [{ ...roadmapStepBasicDetails }, { ...roadmapStepsComponentDataForStep1 }]

};

const addRoadmapLastStepInitialState = {
    finalStep: 1
};

export const addRoadmapStepsDataReducer = 
  (state = addRoadmapStepsDataReducerInitialState, action) => {
    switch (action.type) {
        case 'ROADMAP_STEPS_COMPONENT_ARRAY':
            return {
                ...state,
                roadmapStepsComponentArray: action.payload
            };
        case 'ROADMAP_STEPS_DATA':
            return {
                ...state,
                roadmapStepsData: action.payload
            };    
        default:
            return state;    
    }
};

export const addRoadmapLastStepReducer = (state = addRoadmapLastStepInitialState, action) => {
    switch (action.type) {
        case 'ROADMAP_LAST_STEP':
            return {
                ...state,
                finalStep: action.payload
            }; 
        default:
            return state;    
    }
};
