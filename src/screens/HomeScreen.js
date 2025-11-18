import React, {useMemo, useCallback, useState, useEffect, useRef} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import LogoAndSideBarMenuHeader from '../components/Headers/LogoAndSideBarMenuHeader';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';
import Colors from '../utils/Colors';
import Search from '../components/SearchComponent';
import TopicTag from '../components/Tags/TopicTag';
import BulbIcon from '../../assets/Icons/BulbIcon.svg';
import ScreenNames from '../../Constant/ScreenNames';
import {
  useGetTopics,
  useGetTopMaps,
  getRecommendedMapsPageable,
} from '../../apis/apis';
import {
  formatDuration,
  getDayLabel,
  getTimeInTwelveHourFormat,
} from '../utils/TimeFormatter';
import Loader from '../components/Loader';
import {useFocusEffect} from '@react-navigation/native';
import {useQueryClient} from '@tanstack/react-query';
import {useNavigation} from '@react-navigation/native';

function HomeScreen(props) {
  const queryClient = useQueryClient();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const previousDataLengthRef = useRef(0);
  
  // Recommended Maps Infinite Scroll State
  const [recommendedMapsData, setRecommendedMapsData] = useState([]);
  const [currentOffset, setCurrentOffset] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const PAGE_SIZE = 2; // Always use page_size=2 as per API requirement
  const TOPIC_ID = 1; // Topic ID for recommended roadmaps

  const {
    data: topicsData,
    isLoading: isGetTopicsLoading,
    refetch: refetchTopics,
  } = useGetTopics();
  const {
    data: topMaps,
    isLoading: isGetTopMapsLoading,
    refetch: refetchTopMaps,
  } = useGetTopMaps();

  // Fetch initial recommended maps
  useEffect(() => {
    fetchRecommendedMaps(0, true);
  }, []);

  // Track data length changes (no auto-scroll, user controls scrolling)
  useEffect(() => {
    if (recommendedMapsData.length > previousDataLengthRef.current && !isInitialLoading) {
      previousDataLengthRef.current = recommendedMapsData.length;
    }
  }, [recommendedMapsData.length, isInitialLoading]);

  // Fetch recommended maps function
  const fetchRecommendedMaps = useCallback(
    async (offset, isInitial = false) => {
      if (isLoadingMore && !isInitial) return; // Prevent multiple simultaneous requests

      try {
        if (isInitial) {
          setIsInitialLoading(true);
          setError(null);
        } else {
          setIsLoadingMore(true);
        }

        const response = await getRecommendedMapsPageable(
          offset,
          TOPIC_ID,
          navigation,
        );

        // Transform data
        const transformedData = (response || []).map(item => ({
          ...item,
          duration: formatDuration(item.duration_in_seconds),
          creation_time: getTimeInTwelveHourFormat(item.created_at),
          creation_date: getDayLabel(item.created_at),
        }));

        if (isInitial) {
          // Remove duplicates based on id
          const uniqueData = transformedData.filter(
            (item, index, self) =>
              index === self.findIndex(t => t.id === item.id),
          );
          setRecommendedMapsData(uniqueData);
          previousDataLengthRef.current = uniqueData.length;
          setCurrentOffset(0);
        } else {
          // Append new data to existing data, filtering out duplicates
          setRecommendedMapsData(prev => {
            const existingIds = new Set(prev.map(item => item.id));
            const newUniqueData = transformedData.filter(
              item => !existingIds.has(item.id),
            );
            return [...prev, ...newUniqueData];
          });
        }

        // Check if there's more data
        if (transformedData.length < PAGE_SIZE) {
          setHasMoreData(false);
        } else {
          setHasMoreData(true);
          setCurrentOffset(offset);
        }

        setError(null);
      } catch (err) {
        console.error('Error fetching recommended maps:', err);
        setError(err);
        // Keep previous data on error
      } finally {
        setIsInitialLoading(false);
        setIsLoadingMore(false);
      }
    },
    [navigation, isLoadingMore],
  );

  // Load more data when scrolling to bottom
  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore && hasMoreData && !error) {
      const nextOffset = currentOffset + 1;
      fetchRecommendedMaps(nextOffset, false);
    }
  }, [currentOffset, isLoadingMore, hasMoreData, error, fetchRecommendedMaps]);

  // Handle scroll event for infinite scrolling - sensitive to light scrolling
  const handleScroll = useCallback(
    (event) => {
      const {layoutMeasurement, contentOffset, contentSize} = event.nativeEvent;
      // Trigger load more when user reaches near the last item (within 500px of bottom)
      // Increased threshold to trigger even with light/smooth scrolling
      const paddingToBottom = 500;
      const isCloseToBottom =
        layoutMeasurement.height + contentOffset.y >=
        contentSize.height - paddingToBottom;

      if (isCloseToBottom && hasMoreData && !isLoadingMore && !error) {
        handleLoadMore();
      }
    },
    [hasMoreData, isLoadingMore, error, handleLoadMore],
  );

  useFocusEffect(
    useCallback(() => {
      queryClient.invalidateQueries({queryKey: ['topics', 'get']});
      queryClient.invalidateQueries({queryKey: ['top-maps', 'get']});

      refetchTopics?.();
      refetchTopMaps?.();
      
      // Reset recommended maps state and fetch fresh data
      setRecommendedMapsData([]);
      setCurrentOffset(0);
      setIsLoadingMore(false);
      setHasMoreData(true);
      setIsInitialLoading(true);
      setError(null);
      previousDataLengthRef.current = 0;
      
      // Fetch fresh recommended maps data
      const fetchFreshData = async () => {
        try {
          setIsInitialLoading(true);
          setError(null);
          
          const response = await getRecommendedMapsPageable(
            0,
            TOPIC_ID,
            navigation,
          );

          // Transform data
          const transformedData = (response || []).map(item => ({
            ...item,
            duration: formatDuration(item.duration_in_seconds),
            creation_time: getTimeInTwelveHourFormat(item.created_at),
            creation_date: getDayLabel(item.created_at),
          }));

          // Remove duplicates based on id
          const uniqueData = transformedData.filter(
            (item, index, self) =>
              index === self.findIndex(t => t.id === item.id),
          );
          
          setRecommendedMapsData(uniqueData);
          previousDataLengthRef.current = uniqueData.length;
          setCurrentOffset(0);

          // Check if there's more data
          if (transformedData.length < PAGE_SIZE) {
            setHasMoreData(false);
          } else {
            setHasMoreData(true);
          }

          setError(null);
        } catch (err) {
          console.error('Error fetching recommended maps:', err);
          setError(err);
        } finally {
          setIsInitialLoading(false);
        }
      };
      
      fetchFreshData();
    }, [queryClient, refetchTopics, refetchTopMaps, navigation, TOPIC_ID, PAGE_SIZE]),
  );

  // TODO: need to move functionality to apis.ts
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

  if (isGetTopicsLoading || isGetTopMapsLoading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <LogoAndSideBarMenuHeader navigation={props.navigation} />
        <ScrollView
          ref={scrollViewRef}
          style={styles.mainScrollView}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={100}
          onMomentumScrollEnd={handleScroll}>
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
            {topMaps.map(item => (
              <RoadmapPreviewBox
                key={item.id}
                roadmap={item}
                navigation={props.navigation}
              />
            ))}
          </View>

          <View style={styles.recommendedForYouContainer}>
            <Text style={styles.recommendedForYouText}>
              Recommended for you
            </Text>
          </View>

          {/* Recommended Maps with Infinite Scroll */}
          {isInitialLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="large"
                color={Colors.navyBluethemeColor}
              />
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                {error?.message || 'Failed to load recommended roadmaps. Please try again.'}
              </Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => fetchRecommendedMaps(0, true)}>
                <Text style={styles.retryButtonText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : recommendedMapsData.length === 0 ? (
            <View style={styles.emptyStateContainer}>
              <Text style={styles.emptyStateText}>
                No recommended roadmaps available
              </Text>
            </View>
          ) : (
            <View style={styles.recommendedForYouRoadmaps}>
              {recommendedMapsData.map((item, index) => (
                <RoadmapPreviewBox
                  key={
                    item.id !== undefined && item.id !== null
                      ? `recommended-${item.id}`
                      : `recommended-${index}`
                  }
                  roadmap={item}
                  navigation={props?.navigation}
                />
              ))}
              {/* Loading and end of list indicators */}
              {isLoadingMore && (
                <View style={styles.loadMoreContainer}>
                  <ActivityIndicator
                    size="small"
                    color={Colors.navyBluethemeColor}
                  />
                </View>
              )}
              {!hasMoreData && recommendedMapsData.length > 0 && (
                <View style={styles.endOfListContainer}>
                  <Text style={styles.endOfListText}>
                    No more roadmaps to load
                  </Text>
                </View>
              )}
            </View>
          )}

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
    marginTop: wp('4.0%'),
    alignItems: 'center',
  },
  mainScrollView: {
    marginBottom: wp('20.534%'),
  },
  recommendedForYouText: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    paddingBottom: wp('1.0%'),
  },
  recommendedForYouRoadmaps: {
    marginTop: wp('4.2667%'),
  },
  emptyContainer: {
    marginTop: wp('32%'),
  },
  loadingContainer: {
    paddingVertical: wp('10%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorContainer: {
    paddingVertical: wp('10%'),
    paddingHorizontal: wp('6.4%'),
    alignItems: 'center',
  },
  errorText: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
    marginBottom: wp('4%'),
  },
  retryButton: {
    backgroundColor: Colors.navyBluethemeColor,
    paddingHorizontal: wp('6%'),
    paddingVertical: wp('3%'),
    borderRadius: wp('1.5%'),
  },
  retryButtonText: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.whiteBackgroundColor,
  },
  emptyStateContainer: {
    paddingVertical: wp('10%'),
    paddingHorizontal: wp('6.4%'),
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
  loadMoreContainer: {
    paddingVertical: wp('4%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  endOfListContainer: {
    paddingVertical: wp('4%'),
    alignItems: 'center',
  },
  endOfListText: {
    fontSize: wp('3.5%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
  },
});
