import React from 'react';
import { View, StyleSheet, ScrollView, 
  Text, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';  
import Colors from '../utils/Colors';
import TopicScreenHeader from '../components/Headers/TopicScreenHeader';
import SubtopicTag from '../components/Tags/SubtopicTag';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';

function TopicScreen(props) {
  const topicName = props.route.params.topicName;
  return (
    
    <SafeAreaView style={styles.container}>
      <TopicScreenHeader navigation={props.navigation} />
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
            <SubtopicTag subtopicName="Python" />
            <SubtopicTag subtopicName="DSA" />
            <SubtopicTag subtopicName="Java" />
            <SubtopicTag subtopicName="C++" />
            <SubtopicTag subtopicName="Ruby" />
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

