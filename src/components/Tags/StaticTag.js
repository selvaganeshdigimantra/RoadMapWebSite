import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';

function StaticTag({type}) {
  return (
    <View style={styles.container}>
      {type == 'roadmap' && (
        <View style={styles.roadmapTagConatiner}>
          <Text style={styles.tagTextStyle}>Roadmap</Text>
        </View>
      )}
      {type == 'topic' && (
        <View style={styles.topicTagConatiner}>
          <Text style={styles.tagTextStyle}>Category</Text>
        </View>
      )}
      {type == 'subTopic' && (
        <View style={styles.subTopicTagConatiner}>
          <Text style={styles.tagTextStyle}>Sub-category</Text>
        </View>
      )}
    </View>
  );
}

export default StaticTag;

const styles = StyleSheet.create({
  // makes sure the background of tag text adjusts according to length of text
  container: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: wp('1.067%'), // 4px spacing below tag
  },
  roadmapTagConatiner: {
    backgroundColor: Colors.greyRoadmapBackgroundColor,
    borderRadius: wp('1.334%'), // 5px
    paddingHorizontal: wp('2.134%'), // 8px
    paddingVertical: wp('1.067%'), // 4px
    alignSelf: 'flex-start',
  },
  topicTagConatiner: {
    backgroundColor: Colors.blueTopicBackgroundColor,
    borderRadius: wp('1.334%'), // 5px
    paddingHorizontal: wp('2.134%'), // 8px
    paddingVertical: wp('1.067%'), // 4px
    alignSelf: 'flex-start',
  },
  subTopicTagConatiner: {
    backgroundColor: Colors.pinkSubTopicBackgroundColor,
    borderRadius: wp('1.334%'), // 5px
    paddingHorizontal: wp('2.134%'), // 8px
    paddingVertical: wp('1.067%'), // 4px
    alignSelf: 'flex-start',
  },
  tagTextStyle: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.2%'), // 12px
    color: Colors.blackShadeFontColor,
    fontWeight: '400',
    lineHeight: wp('3.2%'), // 12px line height (100%)
    letterSpacing: -0.24,
  },
});
