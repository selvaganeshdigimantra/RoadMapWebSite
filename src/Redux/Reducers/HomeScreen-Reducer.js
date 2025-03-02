const openFilterModalInitialState = {
  isVisible: false,
};

const selectedFiltersInitialState = {
  filters: [],
};

export const toggleFilterModalReducer = (
  state = openFilterModalInitialState,
  action,
) => {
  switch (action.type) {
    case 'OPEN_FILTER_MODAL':
      return {
        ...state,
        isVisible: true,
      };
    case 'CLOSE_FILTER_MODAL':
      return {
        ...state,
        isVisible: false,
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
