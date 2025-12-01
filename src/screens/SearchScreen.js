import React, {useState, useCallback, useMemo, useEffect, useRef} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
} from '../utils/webComponents';
import {wp, hp} from '../utils/responsive';
import {useLocation, useNavigate} from 'react-router-dom';
import SearchHeader from '../components/Headers/SearchHeader';
import SearchResult from '../components/SearchResultComponent';
import CategoryChip from '../components/CategoryChip';
import Colors from '../utils/Colors';
import {useGetTopics, useGetRecommendedMaps, useSearchRoadmaps, useGetTopMaps, fetchSubtopicsByTopic} from '../../apis/apis';
import Loader from '../components/Loader';
import ScreenNames from '../../Constant/ScreenNames';
import './SearchScreen.css';

function SearchScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const isSelectRoadmapMode = location.state?.mode === 'selectRoadmap';
  const stepNo = location.state?.stepNo;
  
  const [searchedText, setSearchedText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const debounceTimerRef = useRef(null);
  const subtopicsCacheRef = useRef(new Map());
  const [subtopicSearchResults, setSubtopicSearchResults] = useState([]);
  
  // Fetch topics for categories
  const {data: topicsData, isLoading: isTopicsLoading} = useGetTopics();

  // Fetch recommended roadmaps for initial suggestions
  const {data: recommendedMapsData, isLoading: isRecommendedLoading} = useGetRecommendedMaps();
  
  // Fetch top roadmaps as a fallback for suggestions
  const {data: topMapsData, isLoading: isTopMapsLoading} = useGetTopMaps();

  // Debounce search text to avoid too many API calls
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    
    debounceTimerRef.current = setTimeout(() => {
      setDebouncedSearchText(searchedText);
    }, 300); // 300ms debounce
    
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchedText]);
  
  // Search API call (only when there's a debounced search query)
  const {data: searchResults, isLoading: isSearchLoading, isError: isSearchError} = useSearchRoadmaps(debouncedSearchText);

  // Dummy suggested roadmaps (if API doesn't return them)
  const suggestedRoadmaps = useMemo(() => {
    if (recommendedMapsData && Array.isArray(recommendedMapsData) && recommendedMapsData.length > 0) {
      return recommendedMapsData.slice(0, 3).map(rm => ({
        id: rm?.id || Math.random().toString(),
        type: 'roadmap',
        title: rm?.heading || 'Untitled Roadmap',
        data: rm,
      }));
    }

    if (topMapsData && Array.isArray(topMapsData) && topMapsData.length > 0) {
      return topMapsData.slice(0, 3).map(rm => ({
        id: rm?.id || Math.random().toString(),
        type: 'roadmap',
        title: rm?.heading || 'Untitled Roadmap',
        data: rm,
      }));
    }

    return [];
  }, [recommendedMapsData, topMapsData]);

  const hasRecommendedSuggestions = recommendedMapsData && Array.isArray(recommendedMapsData) && recommendedMapsData.length > 0;
  const hasTopSuggestions = topMapsData && Array.isArray(topMapsData) && topMapsData.length > 0;
  const isSuggestionsLoading = isRecommendedLoading || (!hasRecommendedSuggestions && isTopMapsLoading);
  const hasCategories = topicsData && Array.isArray(topicsData) && topicsData.length > 0;
  const shouldShowInitialState =
    !searchedText &&
    !debouncedSearchText &&
    (hasCategories || isSuggestionsLoading || (suggestedRoadmaps && suggestedRoadmaps.length > 0)) &&
    !isSelectRoadmapMode; // Don't show initial state in selection mode

  const handleSearchedTextChange = useCallback(text => {
      setSearchedText(text);
  }, []);

  const handleCategoryPress = useCallback(category => {
    setSelectedCategory(category);
    setSearchedText(category.name || category);
    // Optionally navigate to topic screen
    // navigate(`/${ScreenNames.TopicScreen}`, {
    //   state: {
    //     topicName: category.name,
    //     topicId: category.id,
    //   },
    // });
  }, []);

  const handleSearchResultPress = useCallback(result => {
    // If in roadmap selection mode, return selected roadmap
    if (isSelectRoadmapMode && result.type === 'roadmap' && result.data) {
      // Navigate back to AddRoadmapScreen with selected roadmap
      navigate(`/${ScreenNames.AddRoadmapScreen}`, {
        state: {
          selectedRoadmap: result.data,
          stepNo: stepNo,
        },
      });
      return;
    }
    
    if (result.type === 'roadmap' && result.data) {
      // Navigate to roadmap view
      navigate('/view-roadmap/' + result.data.id, {
        state: {
          showPublishButton: false,
          roadmap: result.data,
        },
      });
    } else if (result.type === 'category' && result.data) {
      // Navigate to topic screen
      navigate(`/topic/${result.data.id}`, {
        state: {
          topicName: result.data.name,
          topicId: result.data.id,
        },
      });
    } else if (result.type === 'sub-category' && result.data) {
      // Navigate to subtopic screen if available
      // navigate('/subtopic/' + result.data.id, {
      //   state: {
      //     subtopicName: result.data.name,
      //     subtopicId: result.data.id,
      //   },
      // });
    }
  }, [navigate, isSelectRoadmapMode, stepNo]);

  const handleSuggestedRoadmapPress = useCallback(result => {
    if (!result) {
      return;
    }

    // If in roadmap selection mode, return selected roadmap
    if (isSelectRoadmapMode && result.type === 'roadmap' && result.data) {
      // Navigate back to AddRoadmapScreen with selected roadmap
      navigate(`/${ScreenNames.AddRoadmapScreen}`, {
        state: {
          selectedRoadmap: result.data,
          stepNo: stepNo,
        },
      });
      return;
    }

    const titleFromResult = result?.title;
    const titleFromData = typeof result?.data === 'object' ? result?.data?.heading : '';
    const titleToSearch = titleFromResult || titleFromData;

    if (titleToSearch) {
      setSelectedCategory(null);
      setSearchedText(titleToSearch);
    }
  }, [setSelectedCategory, setSearchedText, isSelectRoadmapMode, navigate, stepNo]);

  useEffect(() => {
    if (!debouncedSearchText) {
      setSubtopicSearchResults([]);
      return;
    }

    const queryLower = debouncedSearchText.toLowerCase();
    const categoryResults = (Array.isArray(searchResults) ? searchResults : []).filter(
      item => item?.type === 'category' && (item?.data?.id || item?.id),
    );

    const categoriesToProcess = categoryResults.length > 0
      ? categoryResults.map(category => ({
          id: category?.data?.id || category?.id,
        }))
      : (Array.isArray(topicsData) ? topicsData : []);

    if (categoriesToProcess.length === 0) {
      setSubtopicSearchResults([]);
      return;
    }

    let isCancelled = false;

    const fetchSubtopicsForCategories = async () => {
      try {
        const allSubtopics = await Promise.all(
          categoriesToProcess.map(async category => {
            const categoryId = category?.id;
            if (!categoryId) {
              return [];
            }

            const numericCategoryId = Number(categoryId);
            if (!Number.isFinite(numericCategoryId)) {
              return [];
            }

            if (subtopicsCacheRef.current.has(numericCategoryId)) {
              return subtopicsCacheRef.current.get(numericCategoryId);
            }

            try {
              const subtopics = await fetchSubtopicsByTopic(numericCategoryId);
              subtopicsCacheRef.current.set(numericCategoryId, subtopics || []);
              return subtopics || [];
            } catch (error) {
              console.error('Error fetching subtopics:', error);
              return [];
            }
          }),
        );

        if (isCancelled) {
          return;
        }

        const flattened = allSubtopics.flat().filter(item => item?.name);
        const filtered = flattened
          .filter(subtopic =>
            subtopic.name?.toLowerCase().includes(queryLower),
          )
          .map(subtopic => ({
            id: subtopic.id,
            type: 'sub-category',
            title: subtopic.name,
            data: subtopic,
          }));

        setSubtopicSearchResults(filtered);
      } catch (error) {
        if (!isCancelled) {
          console.error('Error processing subtopics:', error);
          setSubtopicSearchResults([]);
        }
      }
    };

    fetchSubtopicsForCategories();

    return () => {
      isCancelled = true;
    };
  }, [debouncedSearchText, searchResults, topicsData]);

  const combinedSearchResults = useMemo(() => {
    const baseResults = Array.isArray(searchResults) ? [...searchResults] : [];

    // If in roadmap selection mode, filter to show only roadmaps
    if (isSelectRoadmapMode) {
      const roadmapResults = baseResults.filter(item => item?.type === 'roadmap');
      return roadmapResults;
    }

    if (subtopicSearchResults && subtopicSearchResults.length > 0) {
      const existingSubcategoryIds = new Set(
        baseResults
          .filter(item => item?.type === 'sub-category')
          .map(item => item?.id?.toString()),
      );

      subtopicSearchResults.forEach(subtopic => {
        if (!existingSubcategoryIds.has(subtopic.id?.toString())) {
          baseResults.push(subtopic);
        }
      });
    }

    return baseResults;
  }, [searchResults, subtopicSearchResults, isSelectRoadmapMode]);

  const renderCategoriesSection = () => {
    if (!topicsData || !Array.isArray(topicsData) || topicsData.length === 0) {
      return null;
    }

    return (
      <View style={[styles.section, styles.firstSection]}>
        <Text style={styles.sectionTitle}>Search for categories</Text>
        <View style={styles.categoriesContainer}>
          {topicsData.map((topic, index) => (
            <CategoryChip
              key={topic?.id || `topic-${index}`}
              category={topic}
              isSelected={selectedCategory?.id === topic?.id}
              onPress={handleCategoryPress}
            />
          ))}
        </View>
      </View>
    );
  };

  const renderRoadmapsSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Search for roadmaps</Text>
      {isSuggestionsLoading ? (
        <Loader />
      ) : suggestedRoadmaps && suggestedRoadmaps.length > 0 ? (
        suggestedRoadmaps.map((roadmap, index) => (
          <SearchResult
            key={roadmap?.id || `suggested-${index}`}
            result={roadmap}
            onPress={handleSuggestedRoadmapPress}
            showTag={false}
            highlightText={debouncedSearchText}
          />
        ))
      ) : (
        <View style={styles.noSuggestionsContainer}>
          <Text style={styles.noSuggestionsText}>
            No roadmaps available right now.
          </Text>
        </View>
      )}
    </View>
  );

  // Show loading state
  if (isTopicsLoading && !searchedText) {
    return (
      <SafeAreaView style={styles.container}>
        <SearchHeader
          onSearchedTextChange={handleSearchedTextChange}
          initialValue={searchedText}
        />
        <Loader />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <SearchHeader
        onSearchedTextChange={handleSearchedTextChange}
        initialValue={searchedText}
        placeholder={isSelectRoadmapMode ? 'Search for existing roadmaps' : 'Search for roadmaps or topics'}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Initial State: Show Categories and Suggested Roadmaps */}
        {shouldShowInitialState && (
          <>
            {/* Search for categories section - Hide in roadmap selection mode */}
            {!isSelectRoadmapMode && renderCategoriesSection()}

            {/* Search for roadmaps section */}
            {renderRoadmapsSection()}
          </>
        )}

        {/* Show top 3 roadmaps in selection mode when no search text */}
        {isSelectRoadmapMode && !searchedText && !debouncedSearchText && (
          <View style={styles.searchResultsContainer}>
            {isSuggestionsLoading ? (
              <Loader />
            ) : suggestedRoadmaps && suggestedRoadmaps.length > 0 ? (
              <>
                <View style={[styles.section, styles.firstSection]}>
                  <Text style={styles.sectionTitle}>Top Roadmaps</Text>
                </View>
                {suggestedRoadmaps.map((roadmap, index) => (
                  <SearchResult
                    key={roadmap?.id || `top-roadmap-${index}`}
                    result={roadmap}
                    onPress={handleSuggestedRoadmapPress}
                    showTag={true}
                    highlightText=""
                  />
                ))}
              </>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  No roadmaps available right now.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Search Results State: Show filtered results */}
        {debouncedSearchText && (
          <View style={styles.searchResultsContainer}>
            {isSearchLoading ? (
              <Loader />
            ) : isSearchError ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  Error loading search results. Please try again.
                </Text>
              </View>
            ) : searchResults && Array.isArray(searchResults) && searchResults.length > 0 ? (
              combinedSearchResults.map((result, index) => (
                <SearchResult
                  key={result?.id || `result-${index}`}
                  result={result}
                  onPress={handleSearchResultPress}
                  highlightText={debouncedSearchText}
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  No results found for "{debouncedSearchText}"
                </Text>
              </View>
            )}
          </View>
        )}
        
        {/* Show loading indicator while debouncing */}
        {searchedText && !debouncedSearchText && (
          <View style={styles.searchResultsContainer}>
            <Loader />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

export default SearchScreen;

const styles = {
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  scrollView: {
    display: 'flex',
    flex: 1,
  },
  scrollContent: {
    paddingBottom: hp('5%'),
  },
  section: {
    marginTop: wp('6.4%'), // 24px margin between sections
    marginBottom: wp('2.134%'),
  },
  firstSection: {
    marginTop: wp('4.267%'), // Reduced top margin for first section after header
  },
  sectionTitle: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'), // 18px
    fontWeight: '600',
    color: Colors.blackShadeFontColor,
    marginLeft: wp('6.4%'),
    marginBottom: wp('4.267%'), // 16px
    marginTop: 0,
    letterSpacing: -0.32,
    lineHeight: wp('4.8%'), // 100% line height (18px)
  },
  categoriesContainer: {
    paddingLeft: wp('6.4%'), // 24px left padding
    paddingRight: wp('6.4%'), // 24px right padding
    paddingTop: wp('0.5%'),
    paddingBottom: wp('1%'),
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  searchResultsContainer: {
    marginTop: hp('0.5%'),
    paddingTop: wp('1%'),
  },
  emptyState: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: hp('10%'),
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
  },
  emptyStateText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4%'),
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
  noSuggestionsContainer: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: hp('10%'),
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
  },
  noSuggestionsText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4%'),
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
};
