import React, {useEffect, useState, useMemo, useCallback} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import FilterModal from '../components/Modals/FilterModal';
import Colors from '../utils/Colors';
import TopicScreenHeader from '../components/Headers/TopicScreenHeader';
import SubtopicTag from '../components/Tags/SubtopicTag';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';
import FilterTag from '../components/Tags/FilterTag';
import {
  toggleFilterModalAction,
  updateSelectedFiltersAction,
} from '../Redux/Actions/HomeScreen-Actions';
import {useGetSubtopics} from '../../apis/apis';
import Loader from '../components/Loader';

function TopicScreen(props) {
  const {topicName, topicId} = props.route.params;
  const dispatch = useDispatch();
  const selectedFilters = useSelector(
    state => state.selectedFiltersReducer.filters,
  );
  const [filterNo, setFilterNo] = useState(0);
  const [showFilterTag, setShowFilterTag] = useState(false);
  const [filteredSubtopics, setFilteredSubtopics] = useState([]);

  const {data: subtopicsData, isLoading} = useGetSubtopics(topicId);

  const subtopicList = useMemo(() => {
    return subtopicsData || [];
  }, [subtopicsData]);

  const displaySubtopics = useMemo(() => {
    if (showFilterTag) {
      return selectedFilters;
    }
    return filteredSubtopics.length > 0 ? filteredSubtopics : subtopicList;
  }, [showFilterTag, selectedFilters, filteredSubtopics, subtopicList]);

  const modalSubtopics = useMemo(() => {
    return filteredSubtopics.length > 0 ? filteredSubtopics : subtopicList;
  }, [filteredSubtopics, subtopicList]);

  useEffect(() => {
    if (selectedFilters.length !== 0) {
      let remainingSubtopics = [...subtopicList];

      selectedFilters.forEach(item => {
        const itemDup = {...item};
        itemDup.isChecked = false;
        const index = remainingSubtopics.findIndex(
          obj => JSON.stringify(obj) === JSON.stringify(itemDup),
        );
        if (index > -1) {
          remainingSubtopics.splice(index, 1);
        }
      });

      setFilteredSubtopics([...selectedFilters, ...remainingSubtopics]);
    } else {
      setFilteredSubtopics([...subtopicList]);
    }
  }, [selectedFilters, subtopicList]);

  const handleFilterModalFn = useCallback(
    (updatedSubtopicArr, filterNoArg) => {
      if (updatedSubtopicArr.length !== 0) {
        setFilteredSubtopics([...updatedSubtopicArr]);
        setFilterNo(filterNoArg);
        setShowFilterTag(true);
      } else {
        setFilteredSubtopics([...subtopicList]);
        setFilterNo(0);
        setShowFilterTag(false);
      }
    },
    [subtopicList],
  );

  const handleFilterTagPress = useCallback(() => {
    const remainingSubtopics = [...subtopicList];
    selectedFilters.forEach(item => {
      const itemDup = {...item};
      itemDup.isChecked = false;
      const index = remainingSubtopics.findIndex(
        obj => JSON.stringify(obj) === JSON.stringify(itemDup),
      );
      if (index > -1) {
        remainingSubtopics.splice(index, 1);
      }
    });

    setFilteredSubtopics([...selectedFilters, ...remainingSubtopics]);
    dispatch(toggleFilterModalAction('OPEN_FILTER_MODAL'));
  }, [subtopicList, selectedFilters, dispatch]);

  const handleSubtopicTagFn = useCallback(
    (item, isChecked) => {
      let duplicateFilterArrChecked = [];
      if (showFilterTag || (!showFilterTag && !isChecked)) {
        duplicateFilterArrChecked = [...selectedFilters];

        const index = duplicateFilterArrChecked.indexOf(item);
        if (index > -1) {
          duplicateFilterArrChecked.splice(index, 1);
        }
      } else {
        duplicateFilterArrChecked = [...selectedFilters];
        const dupItem = {...item};
        dupItem.isChecked = isChecked;
        duplicateFilterArrChecked.push(dupItem);
      }
      dispatch(updateSelectedFiltersAction([...duplicateFilterArrChecked]));
      setFilterNo(duplicateFilterArrChecked.length);
      if (duplicateFilterArrChecked.length === 0) {
        setFilterNo(0);
        setShowFilterTag(false);
        setFilteredSubtopics([...subtopicList]);
        dispatch(updateSelectedFiltersAction([]));
      }
    },
    [showFilterTag, selectedFilters, dispatch, subtopicList],
  );

  if (subtopicList && subtopicList?.length === 0) {
    //TODO show No subtopics found message screen here
    return;
  }

  if (isLoading) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <TopicScreenHeader
        navigation={props.navigation}
        handleParentFn={handleFilterTagPress}
      />
      <ScrollView
        style={styles.mainScrollView}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.topicName}>{topicName}</Text>

        <ScrollView
          horizontal
          alwaysBounceHorizontal={false}
          bounces={false}
          alwaysBounceVertical={false}
          showsHorizontalScrollIndicator={false}
          overScrollMode="never">
          <View style={styles.subtopicsView}>
            <View style={styles.emptySubtopicTagView} />
            {showFilterTag ? (
              <TouchableOpacity
                onPress={handleFilterTagPress}
                activeOpacity={1.0}>
                <FilterTag title={`Filters (${filterNo})`} />
              </TouchableOpacity>
            ) : null}
            {displaySubtopics.map(item => (
              <SubtopicTag
                key={item.id}
                item={item}
                subtopicName={item.name}
                isChecked={item.isChecked}
                handleParentFn={handleSubtopicTagFn}
              />
            ))}
          </View>
        </ScrollView>
        <View style={styles.topicRelatedRoadmaps}>
          <RoadmapPreviewBox
            numberOfInsightfuls="1.9k"
            numberOfComments="987"
            navigation={props.navigation}
          />
          <RoadmapPreviewBox
            numberOfInsightfuls="2.1k"
            numberOfComments="945"
            navigation={props.navigation}
          />
          <RoadmapPreviewBox
            numberOfInsightfuls="5.9k"
            numberOfComments="847"
            navigation={props.navigation}
          />
          <RoadmapPreviewBox
            numberOfInsightfuls="2.8k"
            numberOfComments="461"
            navigation={props.navigation}
          />
          <RoadmapPreviewBox
            numberOfInsightfuls="3.7k"
            numberOfComments="618"
            navigation={props.navigation}
          />
        </View>
        <View style={styles.emptyContainer} />
      </ScrollView>
      <FilterModal
        data={modalSubtopics}
        handleParentFn={handleFilterModalFn}
        topicName={topicName}
      />
    </SafeAreaView>
  );
}

export default TopicScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  topicName: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: 20,
    color: Colors.blackShadeFontColor,
  },
  subtopicsView: {
    marginTop: wp('4.2667%'),
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  emptySubtopicTagView: {
    width: wp('6.4%'),
  },
  topicRelatedRoadmaps: {
    marginTop: wp('8.5334%'),
  },
  mainScrollView: {
    marginBottom: wp('20.534%'),
  },
  emptyContainer: {
    marginTop: wp('20%'),
  },
});
