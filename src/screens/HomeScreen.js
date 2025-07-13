import React, {useMemo, useCallback} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import LogoAndSideBarMenuHeader from '../components/Headers/LogoAndSideBarMenuHeader';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';
import Colors from '../utils/Colors';
import Search from '../components/SearchComponent';
import TopicTag from '../components/Tags/TopicTag';
import BulbIcon from '../../assets/Icons/BulbIcon.svg';
import ScreenNames from '../../Constant/ScreenNames';
import {useGetTopics} from '../../apis/apis';
import Loader from '../components/Loader';

function HomeScreen(props) {
  const {data: topicsData, isLoading} = useGetTopics();

  const topicListArr = useMemo(() => {
    return topicsData || [];
  }, [topicsData]);

  const handleTopicTagOnPress = useCallback(
    topicItem => {
      const data = {
        topicName: topicItem.name,
        topicId: topicItem.id,
      };
      props.navigation.navigate(ScreenNames.TopicScreen, data);
    },
    [props.navigation],
  );

  if (isLoading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <LogoAndSideBarMenuHeader />
        <ScrollView
          style={styles.mainScrollView}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.whatAreYouLookingForText}>
            What are you looking for?
          </Text>
          <TouchableOpacity
            onPress={() => props.navigation.navigate(ScreenNames.SearchScreen)}
            activeOpacity={1.0}>
            <Search
              marginLeft={6.4}
              marginRight={6.4}
              marginTop={6.4}
              placeholder={'Search'}
              navigation={props.navigation}
            />
          </TouchableOpacity>
          <View style={styles.outerViewHorizontalScroll}>
            <ScrollView
              style={styles.horizontalScroll}
              horizontal
              alwaysBounceHorizontal={false}
              bounces={false}
              alwaysBounceVertical={false}
              showsHorizontalScrollIndicator={false}
              overScrollMode="never">
              <View style={styles.topicsView}>
                <View style={styles.emptyTopicTagView} />
                {topicListArr.map(item => (
                  <TopicTag
                    key={item.id}
                    topicItem={item}
                    navigation={props.navigation}
                    handleParentFn={handleTopicTagOnPress}
                  />
                ))}
              </View>
            </ScrollView>
          </View>
          <View style={styles.top3MapFromThisWeek}>
            <View style={styles.bulbIconStyle}>
              <BulbIcon width={'100%'} height={'100%'} />
            </View>
            <Text style={styles.topMapFromThisWeekText}>
              Top 3 maps from this week
            </Text>
          </View>
          <View style={styles.top3MapFromThisWeekRoadmaps}>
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
          </View>

          <View style={styles.recommendedForYouContainer}>
            <Text style={styles.recommendedForYouText}>
              Recommended for you
            </Text>
            <Text style={styles.seeAll}>See all</Text>
          </View>

          <View style={styles.recommendedForYouRoadmaps}>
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
          </View>

          <View style={styles.emptyContainer} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  whatAreYouLookingForText: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('5.334%'),
    color: Colors.blackShadeFontColor,
  },
  searchTextInputView: {
    justifyContent: 'center',
  },
  searchTextInputInnerView: {
    marginTop: wp('4.267%'),
    height: wp('14.934%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    borderRadius: wp('1.334%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginLeft: wp('4.267%'),
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  searchTextInput: {
    marginLeft: wp('3%'),
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    width: wp('70%'),
  },
  topicsView: {
    marginTop: wp('6.4%'),
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  horizontalScroll: {
    height: wp('16.8%'),
  },
  top3MapFromThisWeek: {
    marginTop: wp('8.534%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulbIconStyle: {
    width: wp('7.5%'),
    height: wp('10%'),
    marginLeft: wp('6.4%'),
  },
  topMapFromThisWeekText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    marginLeft: wp('1.067%'),
  },
  emptyTopicTagView: {
    width: wp('6.4%'),
  },
  top3MapFromThisWeekRoadmaps: {
    marginTop: wp('4.267%'),
  },
  recommendedForYouContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    marginTop: wp('10.667%'),
    alignItems: 'center',
  },
  mainScrollView: {
    marginBottom: wp('20.534%'),
  },
  recommendedForYouText: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
  },
  seeAll: {
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blueLinkButtonColor,
  },
  recommendedForYouRoadmaps: {
    marginTop: wp('4.2667%'),
  },
  emptyContainer: {
    marginTop: wp('32%'),
  },
});
