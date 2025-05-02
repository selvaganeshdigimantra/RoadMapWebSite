import React, {useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SubTopicListItemComponent from './SubtopicListItemComponent';

function SubTopicListComponent(props) {
  const [subTopicItems, setSubTopicItems] = useState(props.data);

  useEffect(() => {
    const renderSubtitems = [...props.data];
    const filteredSubtopicItems = renderSubtitems.filter(subtopicItem =>
      subtopicItem.name
        .toLowerCase()
        .includes(props.inputSearchText.toLowerCase()),
    );
    setSubTopicItems([...filteredSubtopicItems]);
  }, [props.data, props.inputSearchText]);

  const handleSubtopicListItemFn = (index, isChecked) => {
    const itemList = [...subTopicItems];

    if (props.isCategoryModal) {
      itemList.forEach(item => {
        item.isChecked = false;
      });

      if (!isChecked) {
        itemList[index].isChecked = true;
      }
    } else {
      itemList[index].isChecked = !isChecked;
    }

    setSubTopicItems(itemList);
    props.handleDataFromParentModal(itemList[index], !isChecked);
  };
  return (
    <View style={styles.outerTopicListBox}>
      <ScrollView
        style={styles.scrollViewStyle}
        bounces={false}
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={false}>
        <SubTopicListItemComponent
          subTopicItems={subTopicItems}
          handleParentFn={handleSubtopicListItemFn}
        />
      </ScrollView>
    </View>
  );
}

export default SubTopicListComponent;

const styles = StyleSheet.create({
  outerTopicListBox: {
    marginTop: wp('6.4%'),
  },
  scrollViewStyle: {
    height: hp('45%'),
  },
});
