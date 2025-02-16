const openFilterModalInitialState = {
  isVisible: false,
};

const selectedFiltersInitialState = {
  filters: [],
};

export const openFilterModalReducer = (
  state = openFilterModalInitialState,
  action,
) => {
  switch (action.type) {
    case 'OPEN_FILTER_MODAL':
      return {
        ...state,
        isVisible: action.payload,
      };
    default:
      return state;
  }
};

export const selectedFiltersReducer = (
  state = selectedFiltersInitialState,
  action,
) => {
  switch (action.type) {
    case 'SELECTED_FILTERS':
      return {
        ...state,
        filters: action.payload,
      };
    default:
      return state;
  }
};
