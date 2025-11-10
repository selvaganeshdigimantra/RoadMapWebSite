import AddRoadmapSteps from '../components/AddRoadmapStepsComponent';
import {
  roadmapStepsComponentArrayAction,
  roadmapStepsDataAction,
  addRoadmapLastStepAction,
} from '../Redux/Actions/AddRoadmapScreen-Actions';

export const roadmapStepsComponentDataForStep1 = {
  stepNo: 1,
  stepTitle: '',
  existingRoadmap: null,
  stepDuration: '',
  stepDurationNumber: null,
  stepDescription: '',
};

export const roadmapStepBasicDetails = {
  roadmapTitle: '',
  roadmapDescription: '',
};

export const roadmapStepsDataLiveUpdaterFunction = (
  stepNo,
  keyToBeUpdated,
  valueOfKeyToBeUpdated,
  roadmapStepsDataArray,
  dispatch,
) => {
  const indexOfArrayTobeUpdated = stepNo;
  const roadmapStepsDataArrayClone = [...roadmapStepsDataArray];

  if (!roadmapStepsDataArrayClone[indexOfArrayTobeUpdated]) {
    roadmapStepsDataArrayClone[indexOfArrayTobeUpdated] = {
      stepNo,
      stepTitle: '',
      existingRoadmap: null,
      stepDuration: '',
      stepDurationNumber: null,
      stepDescription: '',
    };
  }

  roadmapStepsDataArrayClone[indexOfArrayTobeUpdated][keyToBeUpdated] =
    valueOfKeyToBeUpdated;

  dispatch(roadmapStepsDataAction([...roadmapStepsDataArrayClone]));
};

export const deleteRoadmapSteps = (stepNo, roadmapStepDataArray, dispatch) => {
  const stepNoString = 'stepNo';
  const lengthOfRoadmapStepDataArray = roadmapStepDataArray.length;
  const roadmapStepsDataArrayClone = [...roadmapStepDataArray];

  for (let i = stepNo + 1; i < lengthOfRoadmapStepDataArray; i++) {
    roadmapStepsDataArrayClone[i][stepNoString] = i - 1;
  }
  const roadmapStepsDataArrayRemovedStep = [...roadmapStepsDataArrayClone];
  roadmapStepsDataArrayRemovedStep.splice(stepNo, 1);
  const totalNoOfSteps = roadmapStepsDataArrayRemovedStep.length - 1;

  updateRoadmapStepComponentArrayFromDataArray(
    roadmapStepsDataArrayRemovedStep,
    dispatch,
  );
  dispatch(addRoadmapLastStepAction(totalNoOfSteps));
};

export const updateRoadmapStepComponentArrayFromDataArray = (
  roadmapStepDataArray,
  dispatch,
) => {
  let roadmapStepsComponentArrayNewComponent = [];
  const lengthOfDataArray = roadmapStepDataArray.length;

  for (let i = 1; i < lengthOfDataArray; i++) {
    const roadmapStepsComponentDataForStep = {
      stepNo: roadmapStepDataArray[i].stepNo,
      stepTitle: roadmapStepDataArray[i].stepTitle,
      existingRoadmap: roadmapStepDataArray[i].existingRoadmap,
      stepDuration: roadmapStepDataArray[i].stepDuration,
      stepDurationNumber: roadmapStepDataArray[i].stepDurationNumber,
      stepDescription: roadmapStepDataArray[i].stepDescription,
    };

    const randomNo = Math.random() * 100;
    const roadmapStepComponent = (
      <AddRoadmapSteps key={randomNo} {...roadmapStepsComponentDataForStep} />
    );
    roadmapStepsComponentArrayNewComponent = [
      ...roadmapStepsComponentArrayNewComponent,
      roadmapStepComponent,
    ];
  }

  dispatch(
    roadmapStepsComponentArrayAction([
      ...roadmapStepsComponentArrayNewComponent,
    ]),
  );
  dispatch(roadmapStepsDataAction([...roadmapStepDataArray]));
};
