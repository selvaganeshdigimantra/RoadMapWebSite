import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import LogoAndSideBarMenuHeader from '../components/Headers/LogoAndSideBarMenuHeader';
import RoadmapPreviewBox from '../components/RoadmapPreviewBox';
import Colors from '../utils/Colors';

//This screen content is temporary as now, will change later
function Home() {
  return (
    <View style={styles.container}>
      <LogoAndSideBarMenuHeader />

      <ScrollView style={{ marginTop: 50 }}>
        <RoadmapPreviewBox numberOfInsightfuls="1.9k" numberOfComments="999" />
        <RoadmapPreviewBox numberOfInsightfuls="2.1k" numberOfComments="945" />
        <RoadmapPreviewBox numberOfInsightfuls="5.9k" numberOfComments="847" />
        <RoadmapPreviewBox numberOfInsightfuls="999" numberOfComments="10" />
        <RoadmapPreviewBox numberOfInsightfuls="10" numberOfComments="15" />
        <RoadmapPreviewBox numberOfInsightfuls="5" numberOfComments="0" />
        <RoadmapPreviewBox numberOfInsightfuls="15" numberOfComments="2" />
      </ScrollView>
    </View>
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: Colors.whiteBackground,
  },
});

