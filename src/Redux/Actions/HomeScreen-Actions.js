export const toggleFilterModalAction = type => ({
  type: type,
});
export const updateSelectedFiltersAction = data => ({
  type: 'SELECTED_FILTERS',
  payload: data,
});
