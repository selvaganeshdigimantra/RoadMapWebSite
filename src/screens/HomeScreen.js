import React, {useMemo, useCallback, useState, useEffect, useRef} from 'react';
import {
  View,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
} from '../utils/webComponents';
import {wp} from '../utils/responsive';
import {useNavigate} from 'react-router-dom';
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
import {useQueryClient} from '@tanstack/react-query';
import './HomeScreen.css';

function HomeScreen() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const scrollViewRef = useRef(null);
  const previousDataLengthRef = useRef(0);
  
  const [recommendedMapsData, setRecommendedMapsData] = useState([]);
  const [currentOffset, setCurrentOffset] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const PAGE_SIZE = 2;
  const TOPIC_ID = 1;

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

  useEffect(() => {
    fetchRecommendedMaps(0, true);
  }, []);

  useEffect(() => {
    if (recommendedMapsData.length > previousDataLengthRef.current && !isInitialLoading) {
      previousDataLengthRef.current = recommendedMapsData.length;
    }
  }, [recommendedMapsData.length, isInitialLoading]);

  const fetchRecommendedMaps = useCallback(
    async (offset, isInitial = false) => {
      if (isLoadingMore && !isInitial) return;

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
          navigate,
        );

        const transformedData = (response || []).map(item => ({
          ...item,
          duration: formatDuration(item.duration_in_seconds),
          creation_time: getTimeInTwelveHourFormat(item.created_at),
          creation_date: getDayLabel(item.created_at),
        }));

        if (isInitial) {
          const uniqueData = transformedData.filter(
            (item, index, self) =>
              index === self.findIndex(t => t.id === item.id),
          );
          setRecommendedMapsData(uniqueData);
          previousDataLengthRef.current = uniqueData.length;
          setCurrentOffset(0);
        } else {
          setRecommendedMapsData(prev => {
            const existingIds = new Set(prev.map(item => item.id));
            const newUniqueData = transformedData.filter(
              item => !existingIds.has(item.id),
            );
            return [...prev, ...newUniqueData];
          });
        }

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
      } finally {
        setIsInitialLoading(false);
        setIsLoadingMore(false);
      }
    },
    [navigate, isLoadingMore],
  );

  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore && hasMoreData && !error) {
      const nextOffset = currentOffset + 1;
      fetchRecommendedMaps(nextOffset, false);
    }
  }, [currentOffset, isLoadingMore, hasMoreData, error, fetchRecommendedMaps]);

  const handleScroll = useCallback(
    (event) => {
      const target = event.target;
      const paddingToBottom = 500;
      const isCloseToBottom =
        target.scrollHeight - target.scrollTop <= target.clientHeight + paddingToBottom;

      if (isCloseToBottom && hasMoreData && !isLoadingMore && !error) {
        handleLoadMore();
      }
    },
    [hasMoreData, isLoadingMore, error, handleLoadMore],
  );

  useEffect(() => {
    queryClient.invalidateQueries({queryKey: ['topics', 'get']});
    queryClient.invalidateQueries({queryKey: ['top-maps', 'get']});

    refetchTopics?.();
    refetchTopMaps?.();
    
    setRecommendedMapsData([]);
    setCurrentOffset(0);
    setIsLoadingMore(false);
    setHasMoreData(true);
    setIsInitialLoading(true);
    setError(null);
    previousDataLengthRef.current = 0;
    
    const fetchFreshData = async () => {
      try {
        setIsInitialLoading(true);
        setError(null);
        
        const response = await getRecommendedMapsPageable(
          0,
          TOPIC_ID,
          navigate,
        );

        const transformedData = (response || []).map(item => ({
          ...item,
          duration: formatDuration(item.duration_in_seconds),
          creation_time: getTimeInTwelveHourFormat(item.created_at),
          creation_date: getDayLabel(item.created_at),
        }));

        const uniqueData = transformedData.filter(
          (item, index, self) =>
            index === self.findIndex(t => t.id === item.id),
        );
        
        setRecommendedMapsData(uniqueData);
        previousDataLengthRef.current = uniqueData.length;
        setCurrentOffset(0);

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
  }, [queryClient, refetchTopics, refetchTopMaps, navigate]);

  const topicListArr = useMemo(() => {
    return topicsData || [];
  }, [topicsData]);

  const handleTopicTagOnPress = useCallback(
    topicItem => {
      const data = {
        topicName: topicItem.name,
        topicId: topicItem.id,
      };
      navigate(`/${ScreenNames.TopicScreen}`, { state: data });
    },
    [navigate],
  );

  if (isGetTopicsLoading || isGetTopMapsLoading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <LogoAndSideBarMenuHeader />
        <ScrollView
          ref={scrollViewRef}
          style={styles.mainScrollView}
          onScroll={handleScroll}
        >
          <Text style={styles.whatAreYouLookingForText}>
            What are you looking for?
          </Text>
          <TouchableOpacity
            onPress={() => navigate(`/${ScreenNames.SearchScreen}`)}>
            <Search
              marginLeft={6.4}
              marginRight={6.4}
              marginTop={6.4}
              placeholder={'Search'}
            />
          </TouchableOpacity>
          <View style={styles.outerViewHorizontalScroll}>
            <div
              style={styles.horizontalScroll}
              onScroll={(e) => {
                e.stopPropagation();
              }}>
              <View style={styles.topicsView}>
                <View style={styles.emptyTopicTagView} />
                {topicListArr.map(item => (
                  <TopicTag
                    key={item.id}
                    topicItem={item}
                    handleParentFn={handleTopicTagOnPress}
                  />
                ))}
              </View>
            </div>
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
            {topMaps?.map(item => (
              <RoadmapPreviewBox
                key={item.id}
                roadmap={item}
              />
            ))}
          </View>

          <View style={styles.recommendedForYouContainer}>
            <Text style={styles.recommendedForYouText}>
              Recommended for you
            </Text>
          </View>

          {isInitialLoading ? (
            <View style={styles.loadingContainer}>
              <div className="spinner" style={styles.spinner}></div>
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
              />
            ))}
              {isLoadingMore && (
                <View style={styles.loadMoreContainer}>
                  <div className="spinner" style={styles.spinnerSmall}></div>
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

const styles = {
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
    display: 'flex',
    flexDirection: 'column',
  },
  whatAreYouLookingForText: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('5.334%'),
    color: Colors.blackShadeFontColor,
  },
  topicsView: {
    marginTop: wp('6.4%'),
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  horizontalScroll: {
    height: wp('16.8%'),
    overflowX: 'auto',
    overflowY: 'hidden',
    display: 'flex',
    flexDirection: 'row',
  },
  outerViewHorizontalScroll: {
    width: '100%',
  },
  top3MapFromThisWeek: {
    marginTop: wp('8.534%'),
    display: 'flex',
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
    display: 'flex',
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
    paddingTop: wp('10%'),
    paddingBottom: wp('10%'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    border: '4px solid rgba(3, 4, 94, 0.3)',
    borderTop: '4px solid #03045E',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite',
  },
  spinnerSmall: {
    border: '3px solid rgba(3, 4, 94, 0.3)',
    borderTop: '3px solid #03045E',
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    animation: 'spin 1s linear infinite',
  },
  errorContainer: {
    paddingTop: wp('10%'),
    paddingBottom: wp('10%'),
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
    display: 'flex',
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
    paddingLeft: wp('6%'),
    paddingRight: wp('6%'),
    paddingTop: wp('3%'),
    paddingBottom: wp('3%'),
    borderRadius: wp('1.5%'),
  },
  retryButtonText: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.whiteBackgroundColor,
  },
  emptyStateContainer: {
    paddingTop: wp('10%'),
    paddingBottom: wp('10%'),
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
    display: 'flex',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
  loadMoreContainer: {
    paddingTop: wp('4%'),
    paddingBottom: wp('4%'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endOfListContainer: {
    paddingTop: wp('4%'),
    paddingBottom: wp('4%'),
    display: 'flex',
    alignItems: 'center',
  },
  endOfListText: {
    fontSize: wp('3.5%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
  },
};
