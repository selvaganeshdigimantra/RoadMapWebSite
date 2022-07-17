import React from 'react';
import { View, StyleSheet, ScrollView, 
Text, ActivityIndicator, TextInput, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useFonts } from 'expo-font';
import LogoAndSideBarMenuHeader from '../components/Headers/LogoAndSideBarMenuHeader';
import RoadmapPreviewBox from '../components/RoadmapPreviewBox';
import Colors from '../utils/Colors';
import SearchIcon from '../Icons/SearchIcon';
import TopicTag from '../components/Tags/TopicTag';
import BulbIcon from '../Icons/BulbIcon';

const BeVietnamProRegularFilePath = require('../../assets/fonts/BeVietnamPro-Regular.ttf');
const BeVietnamProSemiBoldFilePath = require('../../assets/fonts/BeVietnamPro-SemiBold.ttf');

function Home() {
  const [fontsLoaded] = useFonts({
    'BeVietnamPro-Regular': BeVietnamProRegularFilePath,
    'BeVietnamPro-SemiBold': BeVietnamProSemiBoldFilePath
  });

  if (!fontsLoaded) {
    return (<ActivityIndicator />);
  } 

  return (
    
    <View style={styles.container}>
      <SafeAreaView>
        <ScrollView style={styles.mainScrollView} showsVerticalScrollIndicator={false} >
          <LogoAndSideBarMenuHeader />
          <Text style={styles.whatAreYouLookingForText}>
            What are you looking for?
          </Text>
          <View style={styles.searchTextInputView}>
            <View style={styles.searchTextInputInnerView}>
              <View style={styles.searchIcon}>
                <SearchIcon width='100%' height='100%' />
              </View>
              <TextInput 
                style={styles.searchTextInput} 
                selectionColor={Colors.grayShadeFontColor} placeholder='Search' 
              />
            </View>
          </View>
          <View style={styles.outerViewHorizontalScroll}>
            <ScrollView 
              style={styles.horizontalScroll} horizontal alwaysBounceHorizontal={false} 
              bounces={false} alwaysBounceVertical={false} showsHorizontalScrollIndicator={false} 
              overScrollMode="never" 
            >
              <View style={styles.topicsView}>
                <View style={styles.emptyTopicTagView} />
                <TopicTag topicName="Engineering" />
                <TopicTag topicName="Medical" />
                <TopicTag topicName="Law" />
                <TopicTag topicName="Banking" />
                <TopicTag topicName="Design" />
                <TopicTag topicName="Architecture" />
                <TopicTag topicName="Teaching" />     
              </View>
            </ScrollView>
          </View>
          <View style={styles.top3MapFromThisWeek}>
            <View style={styles.bulbIconStyle}>
              <BulbIcon width={'100%'} height={'100%'} />
            </View>
            <Text style={styles.top3MapFromThisWeekText}>Top 3 maps from this week</Text>
          </View>
          <View style={styles.top3MapFromThisWeekRoadmaps}>
            <RoadmapPreviewBox numberOfInsightfuls="1.9k" numberOfComments="987" />
            <RoadmapPreviewBox numberOfInsightfuls="2.1k" numberOfComments="945" />
            <RoadmapPreviewBox numberOfInsightfuls="5.9k" numberOfComments="847" />
          </View>

          <View style={styles.recommendedForYouContainer}>
            <Text style={styles.recommendedForYouText}>
          Recommended for you
        </Text>
            <Text style={styles.seeAll}>
          See all
        </Text>
          </View>

          <View style={styles.recommendedForYouRoadmaps}>
            <RoadmapPreviewBox numberOfInsightfuls="1.9k" numberOfComments="987" />
            <RoadmapPreviewBox numberOfInsightfuls="2.1k" numberOfComments="945" />
            <RoadmapPreviewBox numberOfInsightfuls="5.9k" numberOfComments="847" />
          </View>

          < View style={styles.emptyContainer} />

        </ScrollView>
      </SafeAreaView>
    </View>
    
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: Colors.whiteBackground,
  },
  whatAreYouLookingForText: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    fontFamily: 'BeVietnamPro-SemiBold',
    fontSize: 20,
    color: Colors.blackShadeFontColor
  },
  searchTextInputView: {
    justifyContent: 'center'
  },
  searchTextInputInnerView: {
    marginTop: wp('4.267%'),
    height: wp('14.934%'),
    backgroundColor: Colors.searchBoxBackgroundGrayColor,
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    borderRadius: wp('1.334%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginLeft: wp('4.267%'),
    width: wp('6.4%'),
    height: wp('6.4%')
  },
  searchTextInput: {
    marginLeft: wp('3%'),
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamPro-Regular',
    color: Colors.grayShadeFontColor,
    width: wp('70%'),
  },
  topicsView: {
    marginTop: wp('6.4%'),
    justifyContent: 'flex-start',
    flexDirection: 'row'
  },
  horizontalScroll: {
    height: wp('16.8%')
  },
  top3MapFromThisWeek: {
    marginTop: wp('8.534%'),
    flexDirection: 'row',
    alignItems: 'center'
  },
  bulbIconStyle: {
    width: wp('7.5%'),
    height: wp('10%'),
    marginLeft: wp('6.4%')
  },
  top3MapFromThisWeekText: {
    fontFamily: 'BeVietnamPro-SemiBold',
    fontSize: wp('4.8%'),
    marginLeft: wp('1.067')
  },
  emptyTopicTagView: {
    width: wp('6.4%')
  },
  top3MapFromThisWeekRoadmaps: {
    marginTop: wp('4.267%')
  },
  recommendedForYouContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    marginTop: wp('10.667%'),
    alignItems: 'center'

  },
  mainScrollView: {
    marginBottom: wp('20.534%')
  },
  recommendedForYouText: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamPro-SemiBold'

  },
  seeAll: {
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamPro-SemiBold',
    color: Colors.blueButtonColor
  },
  recommendedForYouRoadmaps: {
    marginTop: wp('4.2667%')
  },
  emptyContainer: {
    marginTop: wp('32%')
  }
});

