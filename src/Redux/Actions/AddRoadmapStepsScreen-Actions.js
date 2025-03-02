export const durationModalVisibleAction = isVisible => ({
  type: 'DURATION_MODAL',
  payload: isVisible,
});

export const AddRoadmapStepsLiveDataUpdaterAction = (
  stepNo,
  keyToBeUpdated,
  valueOfKeyToBeUpdated,
  roadmapStepsDataArray,
) => ({
  type: 'ROADMAP_STEPS_DATA_UPDATER',
  payload: {
    stepNo,
    keyToBeUpdated,
    valueOfKeyToBeUpdated,
    roadmapStepsDataArray,
  },
});
