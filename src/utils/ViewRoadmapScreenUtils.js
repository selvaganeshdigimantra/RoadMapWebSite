export function convertRoadmapDataArrayIntoAPIArray(subtopicId, dataArray) {
    const apiData = {
        author_id: 1,
        subtopic_id: subtopicId,
        heading: dataArray[0].roadmapTitle,
        roadmapDescription: dataArray[0].roadmapDescription
    }; 
    const roadmapStepsArr = [];

    for (let i = 1; i < dataArray.length; i++) {
        const stepData = {
            linked_roadmap_id: dataArray[i].existingRoadmap.id,
            heading: dataArray[i].stepTitle,
            description: dataArray[i].stepDescription,
            duration: 123,
        };

        roadmapStepsArr.push(stepData);
    }

    apiData.roadmap_steps = roadmapStepsArr;

    return apiData;
}
