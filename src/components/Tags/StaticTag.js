import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';

function StaticTag({ type }) {
    return (
      <View  style={styles.container}>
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
      marginLeft: wp('9.067%')
    },
    roadmapTagConatiner: {
      backgroundColor: Colors.greyRoadmapBackgroundColor,
      borderRadius: wp('1.334%')
    },
    topicTagConatiner: {
      backgroundColor: Colors.blueTopicBackgroundColor,
      borderRadius: wp('1.334%')
    },
    subTopicTagConatiner: {
      backgroundColor: Colors.pinkSubTopicBackgroundColor,
      borderRadius: wp('1.334%')
    },
    tagTextStyle: {
      marginHorizontal: wp('2.134%'),
      marginVertical: wp('1.067%'),
      fontFamily: 'BeVietnamProRegular',
      fontSize: wp('3.2%'),
      color: Colors.blackishGreyShadeButtonColor
    }
});