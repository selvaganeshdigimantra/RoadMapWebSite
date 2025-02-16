export const openFilterModalAction = data => ({
  type: 'OPEN_FILTER_MODAL',
  payload: data,
});

export const updateSelectedFiltersAction = data => ({
  type: 'SELECTED_FILTERS',
  payload: data,
});
