const durationModalVsibleInitialState = {
    durationModal: {
        stepNumber: null,
        isVisible: false
    }
};

const AddRoadmapStepsLiveDataUpdaterInitialState = {
    stepNo: null,
    keyToBeUpdated: '',
    valueOfKeyToBeUpdated: '',
    roadmapStepsDataArray: []
};

export const durationModalVisibleReducer = (state = durationModalVsibleInitialState, action) => {
    switch (action.type) {
        case 'DURATION_MODAL':
            return {
                ...state,
                durationModal: action.payload
            };
        default:
            return state;   
    }
};

export const AddRoadmapStepsLiveDataUpdaterReducer 
    = (state = AddRoadmapStepsLiveDataUpdaterInitialState, action) => {
        switch (action.type) {
            case 'ROADMAP_STEPS_DATA_UPDATER':
                return {
                    ...state,
                    StepNo: action.payload.stepNo,
                    keyToBeUpdated: action.payload.keyToBeUpdated,
                    valueOfKeyToBeUpdated: action.payload.valueOfKeyToBeUpdated,
                    roadmapStepsDataArray: action.payload.roadmapStepsDataArray
                };
            default:
                return state;   
        }
};
