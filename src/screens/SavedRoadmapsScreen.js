import React from 'react';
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
import { useGetSavedMaps } from '../../apis/apis';

function SavedRoadmapsScreen(props) {
  const { data: savedRoadmaps, isLoading } = useGetSavedMaps();

  // Show loader while fetching data
  if (isLoading) {
    return <Loader />;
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
        
        {(!savedRoadmaps || savedRoadmaps.length === 0) ? (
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
            {savedRoadmaps.map((roadmap) => (
              <RoadmapPreviewBox
                key={roadmap.id}
                roadmap={roadmap}
                navigation={props.navigation}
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
});

