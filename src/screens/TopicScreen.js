import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, 
  Text, SafeAreaView, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'; 
import FilterModal from '../components/Modals/FilterModal';
import Colors from '../utils/Colors';
import TopicScreenHeader from '../components/Headers/TopicScreenHeader';
import SubtopicTag from '../components/Tags/SubtopicTag';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';
import FilterTag from '../components/Tags/FilterTag';
import { filterArrAction, openFilterModalAction } from '../Redux/Actions/HomeScreen-Actions';
import { getSubtopicList } from '../Redux/Actions/TopicScreen-Actions';
 
function TopicScreen(props) { 
  const topicName = props.route.params.topicName;
  const dispatch = useDispatch();
  const filterArrChecked = useSelector(state => state.filterArrReducer.filterArr);
  const [filterNo, setFilterNo] = useState(0);  
  const [showFilterTag, setShowFilterTag] = useState(false);
  const [subTopicListArrSt, setShowTopicListArrSt] = useState([]);
  const [subTopicItemsSt, setSubTopicItemsSt] = useState([]);


  // const subTopicListArr = [
  //   { id: 1, name: 'DSA', isChecked: false },
  //   { id: 2, name: 'Python', isChecked: false },
  //   { id: 3, name: 'Java', isChecked: false },
  //   { id: 6, name: 'C++', isChecked: false },
  //   { id: 9, name: 'Ruby', isChecked: false }
  // ];
 
  // const subTopicItems = [
  //   { id: 1, name: 'DSA', isChecked: false },
  //   { id: 2, name: 'Python', isChecked: false },
  //   { id: 3, name: 'Java', isChecked: false },
  //   { id: 4, name: 'Web3', isChecked: false },
  //   { id: 5, name: 'NFTs', isChecked: false },
  //   { id: 6, name: 'C++', isChecked: false },
  //   { id: 7, name: 'Backend', isChecked: false },
  //   { id: 8, name: 'Full Stack Web', isChecked: false },
  //   { id: 9, name: 'Ruby', isChecked: false },
  //   { id: 10, name: 'Data Structures', isChecked: false },
  //   { id: 11, name: 'Object Oriented Programming', isChecked: false }
  // ];

  const [renderSubtopicListArr, setRenderSubtopicListArr] = useState([]);
  const [renderSubTopicItems, setRenderSubTopicItems] = useState([]);
  useEffect(() => {
    dispatch(getSubtopicList('1',
     (res) => {
      const subTopicItemsArr = res.subTopics;

      subTopicItemsArr.forEach((item, index) => {
        subTopicItemsArr[index].isChecked = false; 
      });
      const subtopicItemDupListArr = [...subTopicItemsArr];
      const filteredArr = [...subtopicItemDupListArr.slice(0, 5)]; 
      setShowTopicListArrSt([...filteredArr]);
      setSubTopicItemsSt([...subTopicItemsArr]);
      setRenderSubtopicListArr([...filteredArr]);
      setRenderSubTopicItems([...subTopicItemsArr]);
     } 
    ));
  }, []); 

  const subTopicListArr = [];

  subTopicListArrSt.map((item) => {
    const dupItem = { ...item };
    dupItem.isChecked = false;
    subTopicListArr.push(dupItem);
    return null;
  });

  const subTopicItems = [];

  subTopicItemsSt.map((item) => {
    const dupItem = { ...item };
    dupItem.isChecked = false;
    subTopicItems.push(dupItem);
    return null;
  });


  useEffect(() => {
    if (filterArrChecked.length !== 0) {
      let duplicateRenderSubTopicArr = []; 
      if (showFilterTag) {
       duplicateRenderSubTopicArr = [...subTopicItems];
     } else {
      duplicateRenderSubTopicArr = [...subTopicListArr];
      } 
 
      filterArrChecked.forEach((item) => {
        const itemDup = { ...item };
        itemDup.isChecked = false;
        const index = duplicateRenderSubTopicArr.findIndex((obj) => JSON.stringify(obj) 
        === JSON.stringify(itemDup));
        if (index > -1) {
          duplicateRenderSubTopicArr.splice(index, 1);
        }
      }     
      ); 

      if (showFilterTag) {
        setRenderSubtopicListArr([...filterArrChecked]);
      } else {
        setRenderSubtopicListArr([...filterArrChecked, ...duplicateRenderSubTopicArr]);
      }
      setRenderSubTopicItems([...filterArrChecked, ...duplicateRenderSubTopicArr]);
    } else {
      setRenderSubtopicListArr([...subTopicListArr]);
      setRenderSubTopicItems([...subTopicItems]);
    }
  }, [filterArrChecked]);

  const handleFilterModalFn = (updatedSubtopicArr, filterNoArg) => {
    if (updatedSubtopicArr.length !== 0) {
      setRenderSubtopicListArr([...updatedSubtopicArr]);
      setFilterNo(filterNoArg);
      setShowFilterTag(true);
    } else {
      setRenderSubTopicItems([...subTopicListArr]);
      setFilterNo(0);
      setShowFilterTag(false);
    }
  };
 
  const handleFilterTagPress = () => {
    const duplicateRenderSubTopicArr = [...subTopicItems];
      filterArrChecked.forEach((item) => {
        const itemDup = { ...item };
        itemDup.isChecked = false;
        const index = duplicateRenderSubTopicArr.findIndex((obj) => JSON.stringify(obj) === 
        JSON.stringify(itemDup));
        if (index > -1) {
          duplicateRenderSubTopicArr.splice(index, 1);
        }
      }     
      );

      setRenderSubTopicItems([...filterArrChecked, ...duplicateRenderSubTopicArr]);
    dispatch(openFilterModalAction(true));
  };
 
  const handleSubtopicTagFn = (item, isChecked) => {
    let duplicateFilterArrChecked = [];
    if (showFilterTag || (!showFilterTag && !isChecked)) {
        duplicateFilterArrChecked = [...filterArrChecked];
        
        const index = duplicateFilterArrChecked.indexOf(item);
        if (index > -1) {
          duplicateFilterArrChecked.splice(index, 1);
        } 
    } else {
      duplicateFilterArrChecked = [...filterArrChecked];
      const dupItem = { ...item };
      dupItem.isChecked = isChecked;
        duplicateFilterArrChecked.push(dupItem);
    }
    dispatch(filterArrAction([...duplicateFilterArrChecked]));
    setFilterNo(duplicateFilterArrChecked.length); 
    if (duplicateFilterArrChecked.length === 0) {
      setFilterNo(0);
      setShowFilterTag(false);
      setRenderSubtopicListArr([...subTopicListArr]);
      dispatch(filterArrAction([])); 
    }
  };

  return (
    
    <SafeAreaView style={styles.container}>
      <TopicScreenHeader 
        navigation={props.navigation}
        handleParentFn={handleFilterTagPress}

      />
      <ScrollView style={styles.mainScrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.topicName}>
          {topicName}
        </Text>
      
        <ScrollView 
        horizontal alwaysBounceHorizontal={false} 
        bounces={false} alwaysBounceVertical={false} showsHorizontalScrollIndicator={false} 
        overScrollMode="never"
        > 
          <View style={styles.subtopicsView}>
            <View style={styles.emptySubtopicTagView} />
            {showFilterTag ?
              <TouchableOpacity
                onPress={handleFilterTagPress}
                activeOpacity={1.0}
              >
                <FilterTag title={`Filters (${filterNo})`} /> 
              </TouchableOpacity>
              : null
            }
            {renderSubtopicListArr.map((item) => (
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
        < View style={styles.emptyContainer} />
      </ScrollView>
      <FilterModal 
        data={renderSubTopicItems}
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
    color: Colors.blackShadeFontColor
  },
  subtopicsView: {
    marginTop: wp('4.2667%'),
    justifyContent: 'flex-start',
    flexDirection: 'row'
  },
  emptySubtopicTagView: {
    width: wp('6.4%')
  },
  topicRelatedRoadmaps: {
    marginTop: wp('8.5334%')
  },
  mainScrollView: {
    marginBottom: wp('20.534%')
  },
  emptyContainer: {
    marginTop: wp('20%')
  }
  
});

