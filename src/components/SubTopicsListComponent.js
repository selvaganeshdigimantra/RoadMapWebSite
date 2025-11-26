import React, {useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SubTopicListItemComponent from './SubtopicListItemComponent';

function SubTopicListComponent(props) {
  // Keep a master list with selection state
  const [allSubTopicItems, setAllSubTopicItems] = useState(props.data || []);
  // Visible list after applying search filter
  const [subTopicItems, setSubTopicItems] = useState(props.data || []);

  // When data changes from parent (e.g. new subtopic added),
  // reset selection if we're in category modal (single select),
  // but preserve isChecked otherwise.
  useEffect(() => {
    if (!props.data) {
      setAllSubTopicItems([]);
      setSubTopicItems([]);
      return;
    }

    let baseItems = props.data;

    if (props.isCategoryModal) {
      // For category modal, ensure at most one checked; default to none.
      baseItems = baseItems.map(item => ({
        ...item,
        isChecked: false,
      }));
    }

    setAllSubTopicItems(baseItems);

    const filtered = baseItems.filter(subtopicItem =>
      subtopicItem.name
        .toLowerCase()
        .includes(props.inputSearchText.toLowerCase()),
    );
    setSubTopicItems(filtered);
  }, [props.data, props.isCategoryModal]);

  // When search text changes, only refilter; keep selection in allSubTopicItems
  useEffect(() => {
    const filtered = allSubTopicItems.filter(subtopicItem =>
      subtopicItem.name
        .toLowerCase()
        .includes(props.inputSearchText.toLowerCase()),
    );
    setSubTopicItems(filtered);
  }, [props.inputSearchText, allSubTopicItems]);

  const handleSubtopicListItemFn = (index, isChecked) => {
    const visibleList = [...subTopicItems];

    if (props.isCategoryModal) {
      const selectedItem = visibleList[index];
      if (!selectedItem) {
        return;
      }

      // Update master list: only this id is selected
      setAllSubTopicItems(prev =>
        prev.map(item => ({
          ...item,
          isChecked: item.id === selectedItem.id,
        })),
      );

      // Update visible list to reflect single selection
      const updatedVisible = visibleList.map(item => ({
        ...item,
        isChecked: item.id === selectedItem.id,
      }));
      setSubTopicItems(updatedVisible);

      // Inform parent that this item is selected
      props.handleDataFromParentModal(selectedItem, true);
      return;
    } else {
      visibleList[index].isChecked = !isChecked;
      setAllSubTopicItems(prev =>
        prev.map(item =>
          item.id === visibleList[index].id
            ? {...item, isChecked: !isChecked}
            : item,
        ),
      );
    }

    setSubTopicItems(visibleList);
    props.handleDataFromParentModal(visibleList[index], !isChecked);
  };
  return (
    <View style={styles.outerTopicListBox}>
      <ScrollView
        style={{height: props.isButtonVisible ? hp('26%') : hp('45%'), width: wp('98%')}}
        bounces={false}
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={true}>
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
});
