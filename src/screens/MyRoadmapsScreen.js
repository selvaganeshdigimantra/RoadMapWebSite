import React, { useMemo, useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  ScrollView,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';
import Loader from '../components/Loader';
import { currentUser } from '../utils/AuthListener';
import { useGetUserProfile } from '../../apis/apis';
import {
  formatDuration,
  getDayLabel,
  getTimeInTwelveHourFormat,
} from '../utils/TimeFormatter';
import { useFocusEffect } from '@react-navigation/native';

function MyRoadmapsScreen(props) {
  const userId = currentUser()?.uid;
  const {
    data: userData,
    isLoading,
    isError,
    refetch,
  } = useGetUserProfile(userId);
  const [myRoadmapsState, setMyRoadmapsState] = useState([]);

  useFocusEffect(
    useCallback(() => {
      refetch?.();
    }, [refetch]),
  );

  // Format created roadmaps with date, time, and duration (same format as topMaps)
  const formattedRoadmaps = useMemo(() => {
    if (!userData?.created_roadmaps) return [];
    
    const roadmaps = userData.created_roadmaps || [];
    
    if (roadmaps && Array.isArray(roadmaps)) {
      return roadmaps.map(item => ({
        ...item,
        author: {
          ...item.author,
          full_name: item.author?.full_name || userData.full_name || '',
          headline: item.author?.headline || userData.headline || '',
        },
        duration: formatDuration(item.duration_in_seconds),
        creation_time: getTimeInTwelveHourFormat(item.created_at),
        creation_date: getDayLabel(item.created_at),
      }));
    }
    
    return roadmaps;
  }, [userData]);

  useEffect(() => {
    setMyRoadmapsState(formattedRoadmaps);
  }, [formattedRoadmaps]);

  const handleLikeChange = useCallback(
    (roadmapId, {isLiked, likesCount, error}) => {
      if (!roadmapId || error) {
        return;
      }

      setMyRoadmapsState(prev =>
        prev.map(item =>
          item.id === roadmapId
            ? {
                ...item,
                is_liked: isLiked,
                number_of_likes:
                  typeof likesCount === 'number' ? likesCount : item.number_of_likes,
              }
            : item,
        ),
      );
      refetch?.();
    },
    [refetch],
  );

  const handleSaveChange = useCallback(
    (roadmapId, {isSaved, error}) => {
      if (!roadmapId || error) {
        return;
      }

      setMyRoadmapsState(prev =>
        prev.map(item =>
          item.id === roadmapId
            ? {
                ...item,
                is_saved: isSaved,
              }
            : item,
        ),
      );
      refetch?.();
    },
    [refetch],
  );
 
  const shouldShowInitialLoader = isLoading && myRoadmapsState.length === 0;

  if (shouldShowInitialLoader) {
    return <Loader />;
  }

  // Handle error state
  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <MainLogoHeader backArrowVisible screenName={'My Roadmaps'} navigation={props.navigation} />
        <HorizontalThickRoad
          width={'100%'}
          height={wp('10%')}
          style={styles.horizontalThickRoadIcon}
        />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load your roadmaps</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'My Roadmaps'} navigation={props.navigation} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />

      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>My Roadmaps</Text>
        
        {myRoadmapsState.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              You haven't created any roadmaps yet.
            </Text>
            <Text style={styles.emptySubText}>
              Start creating your first roadmap to see it here!
            </Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}>
            {myRoadmapsState.map(roadmap => (
              <RoadmapPreviewBox
                key={roadmap.id}
                roadmap={roadmap}
                navigation={props.navigation}
                onLikeChange={handleLikeChange}
                onSaveChange={handleSaveChange}
              />
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

export default MyRoadmapsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  horizontalThickRoadIcon: {
    marginTop: wp('2.134%'),
  },
  contentContainer: {
    flex: 1,
    paddingTop: hp('2%'),
    marginBottom: wp('26%'),
  },
  titleText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('6%'),
    color: Colors.blackShadeFontColor,
    marginBottom: hp('2%'),
    paddingHorizontal: wp('6%'),
  },
  scrollView: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: hp('10%'),
  },
  emptyText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.5%'),
    color: Colors.blackShadeFontColor,
    textAlign: 'center',
    marginBottom: hp('1%'),
  },
  emptySubText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.5%'),
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4%'),
    color: Colors.redColor,
    textAlign: 'center',
  },
});

