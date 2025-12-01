import React from 'react';
import {View, Text} from '../../utils/webComponents';
import {wp} from '../../utils/responsive';
import Colors from '../../utils/Colors';
import './Tag.css';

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

const styles = {
  container: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: wp('1.067%'),
  },
  roadmapTagConatiner: {
    backgroundColor: Colors.greyRoadmapBackgroundColor,
    borderRadius: wp('1.334%'),
    paddingLeft: wp('2.134%'),
    paddingRight: wp('2.134%'),
    paddingTop: wp('1.067%'),
    paddingBottom: wp('1.067%'),
    alignSelf: 'flex-start',
  },
  topicTagConatiner: {
    backgroundColor: Colors.blueTopicBackgroundColor,
    borderRadius: wp('1.334%'),
    paddingLeft: wp('2.134%'),
    paddingRight: wp('2.134%'),
    paddingTop: wp('1.067%'),
    paddingBottom: wp('1.067%'),
    alignSelf: 'flex-start',
  },
  subTopicTagConatiner: {
    backgroundColor: Colors.pinkSubTopicBackgroundColor,
    borderRadius: wp('1.334%'),
    paddingLeft: wp('2.134%'),
    paddingRight: wp('2.134%'),
    paddingTop: wp('1.067%'),
    paddingBottom: wp('1.067%'),
    alignSelf: 'flex-start',
  },
  tagTextStyle: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.2%'),
    color: Colors.blackShadeFontColor,
    fontWeight: '400',
    lineHeight: wp('3.2%'),
    letterSpacing: -0.24,
  },
};
