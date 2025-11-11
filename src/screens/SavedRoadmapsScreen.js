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
import { useGetUserProfile } from '../../apis/apis';
import { currentUser } from '../utils/AuthListener';
import {
  formatDuration,
  getDayLabel,
  getTimeInTwelveHourFormat,
} from '../utils/TimeFormatter';
import { useFocusEffect } from '@react-navigation/native';

function SavedRoadmapsScreen(props) {
  const userId = currentUser()?.uid;
  const {
    data: queryGetUserData,
    isLoading,
    isError,
    refetch,
  } = useGetUserProfile(userId);
  const [savedRoadmapsState, setSavedRoadmapsState] = useState([]);

  const userData = useMemo(() => {
    if (!queryGetUserData) {
      return null;
    }

    return {
      ...queryGetUserData,
      created_roadmaps: (queryGetUserData?.created_roadmaps || []).map(item => ({
        full_name: queryGetUserData?.full_name,
        ...item,
      })),
    };
  }, [queryGetUserData]);

  useFocusEffect(
    useCallback(() => {
      refetch?.();
    }, [refetch]),
  );

  // Filter and format roadmaps where is_saved: true (same format as topMaps)
  const savedRoadmaps = useMemo(() => {
    if (!userData) return [];

    // Check all possible roadmap fields in user profile response
    // Combine all roadmaps from different possible fields
    const allRoadmaps = [
      ...(userData.created_roadmaps || []),
      ...(userData.saved_roadmaps || []),
      ...(userData.roadmaps || []),
    ];

    // Filter roadmaps where is_saved is true
    const filteredRoadmaps = allRoadmaps.filter(roadmap => roadmap && roadmap.is_saved === true);

    // Format data exactly like topMaps does - matching screenshot structure
    if (filteredRoadmaps && Array.isArray(filteredRoadmaps)) {
      return filteredRoadmaps.map(item => {

        // Handle author field - it can be a string or an object
        let authorObj = {
          full_name: '',
          headline: '',
        };

        if (item.author || item.full_name) {
          if (typeof item.author === 'string') {
            // If author is a string (like "Software Engineer at TechCorp"), use it as headline
            authorObj = {
              full_name: item.full_name || "",
              headline: item.author || "",
            };
          } else if (typeof item.author === 'object' && item.author !== null) {
            // If author is an object, extract full_name and headline
            authorObj = {
              full_name: item.author.full_name || '',
              headline: item.author.headline || '',
            };
          }
        }

        return {
          ...item,
          // Ensure author object structure exists with full_name and headline
          // This displays: Profile picture → Name (full_name) → Role/Company (headline below name)
          author: authorObj,
          // Format date and time exactly like screenshot: "26 July 2025 • 11:49 PM • 3 seconds duration"
          duration: formatDuration(item.duration_in_seconds || 0),
          creation_time: getTimeInTwelveHourFormat(item.created_at),
          creation_date: getDayLabel(item.created_at),
        };
      });
    }

    return filteredRoadmaps;
  }, [userData]);

  useEffect(() => {
    setSavedRoadmapsState(savedRoadmaps);
  }, [savedRoadmaps]);

  const handleLikeChange = useCallback(
    (roadmapId, {isLiked, likesCount, error}) => {
      if (!roadmapId || error) {
        return;
      }

      setSavedRoadmapsState(prev =>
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

      setSavedRoadmapsState(prev =>
        prev
          .map(item =>
            item.id === roadmapId
              ? {
                  ...item,
                  is_saved: isSaved,
                }
              : item,
          )
          .filter(item => item.is_saved !== false),
      );
      refetch?.();
    },
    [refetch],
  );

  const shouldShowInitialLoader = isLoading && savedRoadmapsState.length === 0;

  if (shouldShowInitialLoader) {
    return <Loader />;
  }

  // Handle error state
  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <MainLogoHeader backArrowVisible screenName={'Saved Roadmaps'} navigation={props.navigation} />
        <HorizontalThickRoad
          width={'100%'}
          height={wp('10%')}
          style={styles.horizontalThickRoadIcon}
        />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load saved roadmaps</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Saved Roadmaps'} navigation={props.navigation} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />

      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>Saved Roadmaps</Text>

        {savedRoadmapsState.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              You haven't saved any roadmaps yet.
            </Text>
            <Text style={styles.emptySubText}>
              Start exploring and save roadmaps you like!
            </Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}>
            {savedRoadmapsState.map(roadmap => (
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

export default SavedRoadmapsScreen;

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

