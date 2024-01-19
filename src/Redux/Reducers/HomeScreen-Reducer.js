const openFilterModalInitialState = {
        isVisible: false
};

const filterArrInitialState = {
    filterArr: []
};

export const openFilterModalReducer = 
  (state = openFilterModalInitialState, action) => {
    switch (action.type) {
        case 'OPEN_FILTER_MODAL':
            return {
                ...state,
                isVisible: action.payload
            };
        default:
            return state;    
    }
};

export const filterArrReducer = 
  (state = filterArrInitialState, action) => {
    switch (action.type) {
        case 'FILTER_ARR_MODAL':
            return {
                ...state,
                filterArr: action.payload
            };
        default:
            return state;    
    }
};
