import React, { useState, useCallback } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import SearchHeader from '../components/Headers/SearchHeader';
import SearchResult from '../components/SearchResultComponent';
import Colors from '../utils/Colors';

function SearchScreen(props) {

    const [searchedText, setSearchedText] = useState('');

    const handleSearchedTextChange = useCallback((text) => {
        setSearchedText(text);
    }, [setSearchedText]);

    // TODO: if nothing is searched show trending categories and roadmaps
    // and make API call to get search results 
    return (
        <SafeAreaView style={styles.container}>
            <SearchHeader 
              navigation={props.navigation} 
              onSearchedTextChange={handleSearchedTextChange}/>
            {searchedText !== '' && (
              <View>
                <SearchResult type={'topic'}></SearchResult>
                <SearchResult type={'roadmap'}></SearchResult>
                <SearchResult type={'subTopic'}></SearchResult>
              </View>
            )}
        </SafeAreaView>
    );
}

export default SearchScreen;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.whiteBackgroundColor,
    }
});