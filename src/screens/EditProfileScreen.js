import React, {useState, useMemo, useCallback, useEffect} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Modal,
  FlatList,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../utils/Colors';
import UserProfileIcon from '../../assets/Icons/UserProfileIcon.svg';
import CheckedCheckBoxIcon from '../../assets/Icons/CheckedCheckBoxIcon.svg';
import UnCheckedCheckBoxIcon from '../../assets/Icons/UnCheckedCheckBoxIcon.svg';
import ArrowIcon from '../../assets/Icons/ArrowIcon.svg';
import CrossIcon from '../../assets/Icons/CrossIcon.svg';
import BackTitleCrossHeader from '../components/Headers/BackTitleCrossHeader';
import SubtopicTag from '../components/Tags/SubtopicTag';
import Loader from '../components/Loader';
import {
  useGetTopics,
  useGetUserProfile,
  useUpdateUserProfile,
} from '../../apis/apis';
import {currentUser} from '../utils/AuthListener';
import * as CONSTANT from '../../Constant/constant';

const EditProfileScreen = ({navigation}) => {
  const [formData, setFormData] = useState(
    CONSTANT?.EDIT_PROFILE_INITIAL_FORM_DATA,
  );
  const [renderInterestsListArr, setRenderInterestsListArr] = useState([]);
  const [workExperiences, setWorkExperiences] = useState(
    CONSTANT?.EDIT_PROFILE_INITIAL_WORK_EXPERIENCES,
  );
  const [educations, setEducations] = useState(
    CONSTANT?.EDIT_PROFILE_INITIAL_EDUCATIONS,
  );

  const [dropdownVisible, setDropdownVisible] = useState({
    visible: false,
    type: '', // 'startMonth', 'startYear', 'endMonth', 'endYear'
    itemId: null,
    itemType: null, // 'experience' or 'education'
  });

  const months = useMemo(() => CONSTANT?.EDIT_PROFILE_MONTHS, []);
  const years = useMemo(() => CONSTANT?.generateEditProfileYearsArray(), []);

  const userId = currentUser()?.uid;
  const queryGetTopics = useGetTopics();
  const queryGetUserProfile = useGetUserProfile(userId);
  const updateProfileMutation = useUpdateUserProfile(userId);
  const topicsData = queryGetTopics.data;
  const userData = queryGetUserProfile.data;

  const handleTopicItemsAPI = useCallback(async argQueryResponse => {
    if (argQueryResponse && argQueryResponse.length > 0) {
      const topicItemsData = [...argQueryResponse];
      topicItemsData.forEach(item => {
        // Set checked state based on user's existing interests
        // For now, defaulting to some topics - this can be improved when we have user's interests data
        item.isChecked = CONSTANT?.EDIT_PROFILE_DEFAULT_INTERESTS?.includes(
          item?.name,
        );
      });
      setRenderInterestsListArr(topicItemsData);
    }
  }, []);

  useEffect(() => {
    handleTopicItemsAPI(topicsData);
  }, [topicsData, handleTopicItemsAPI]);

  useEffect(() => {
    if (userData) {
      setFormData(prev => ({
        ...prev,
        fullName: userData?.full_name || prev?.fullName,
        bio: userData?.headline || prev?.bio,
        aboutYourself: userData?.description || prev?.aboutYourself,
        location:
          userData?.city && userData?.country
            ? `${userData?.city}, ${userData?.country}`
            : userData?.city || userData?.country || prev?.location,
      }));

      // Set work experiences from user data
      if (
        userData?.user_experiences &&
        userData?.user_experiences?.length > 0
      ) {
        const formattedExperiences = userData?.user_experiences?.map(
          (exp, index) => ({
            id: index + 1,
            role: exp?.role || '',
            company: exp?.company || '',
            startMonth: exp?.start_month ? months?.[exp?.start_month - 1] : '',
            startYear: exp?.start_year ? exp?.start_year?.toString() : '',
            isCurrentWork: !exp?.end_month && !exp?.end_year,
            endMonth: exp?.end_month ? months?.[exp?.end_month - 1] : '',
            endYear: exp?.end_year ? exp?.end_year?.toString() : '',
          }),
        );
        setWorkExperiences(formattedExperiences);
      }

      // Set educations from user data
      if (userData?.user_educations && userData?.user_educations?.length > 0) {
        const formattedEducations = userData?.user_educations?.map(
          (edu, index) => ({
            id: index + 1,
            institute: edu?.institute || '',
            degree: edu?.degree || '',
            major: edu?.major || '',
            startYear: edu?.start_year ? edu?.start_year?.toString() : '',
            endYear: edu?.end_year ? edu?.end_year?.toString() : '',
          }),
        );
        setEducations(formattedEducations);
      }
    }
  }, [userData, months]);

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleInterestTagFn = useCallback(
    (item, isChecked) => {
      const updatedInterests = renderInterestsListArr?.map(interest => {
        if (interest?.id === item?.id) {
          return {...interest, isChecked};
        }
        return interest;
      });
      setRenderInterestsListArr(updatedInterests);
    },
    [renderInterestsListArr],
  );

  const handleWorkExperienceChange = useCallback((id, field, value) => {
    setWorkExperiences(prev =>
      prev?.map(exp => (exp?.id === id ? {...exp, [field]: value} : exp)),
    );
  }, []);

  const handleCurrentWorkToggle = useCallback(id => {
    setWorkExperiences(prev =>
      prev?.map(exp =>
        exp?.id === id
          ? {
              ...exp,
              isCurrentWork: !exp?.isCurrentWork,
              endMonth: !exp?.isCurrentWork ? '' : exp?.endMonth,
              endYear: !exp?.isCurrentWork ? '' : exp?.endYear,
            }
          : exp,
      ),
    );
  }, []);

  const addWorkExperience = useCallback(() => {
    const newId =
      workExperiences?.length > 0
        ? Math.max(...workExperiences?.map(exp => exp?.id)) + 1
        : 1;
    const newExperience = {
      id: newId,
      ...CONSTANT?.EDIT_PROFILE_EMPTY_WORK_EXPERIENCE,
    };
    setWorkExperiences(prev => [...prev, newExperience]);
  }, [workExperiences]);

  const deleteWorkExperience = useCallback(id => {
    setWorkExperiences(prev => {
      // Don't allow deletion if there's only one experience left
      if (prev?.length <= 1) {
        return prev;
      }
      return prev?.filter(exp => exp?.id !== id);
    });
  }, []);

  const handleEducationChange = useCallback((id, field, value) => {
    setEducations(prev =>
      prev?.map(edu => (edu?.id === id ? {...edu, [field]: value} : edu)),
    );
  }, []);

  const deleteEducation = useCallback(id => {
    setEducations(prev => {
      // Don't allow deletion if there's only one education left
      if (prev?.length <= 1) {
        return prev;
      }
      return prev?.filter(edu => edu?.id !== id);
    });
  }, []);

  const addEducation = useCallback(() => {
    const newId =
      educations?.length > 0
        ? Math.max(...educations?.map(edu => edu?.id)) + 1
        : 1;
    const newEducation = {
      id: newId,
      ...CONSTANT?.EDIT_PROFILE_EMPTY_EDUCATION,
    };
    setEducations(prev => [...prev, newEducation]);
  }, [educations]);

  const showDropdown = useCallback(
    (
      type,
      itemId,
      itemType = CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EXPERIENCE,
    ) => {
      setDropdownVisible({
        visible: true,
        type,
        itemId,
        itemType,
      });
    },
    [],
  );

  const hideDropdown = useCallback(() => {
    setDropdownVisible({
      visible: false,
      type: '',
      itemId: null,
      itemType: null,
    });
  }, []);

  const handleDropdownSelect = useCallback(
    value => {
      const {type, itemId, itemType} = dropdownVisible || {};
      if (itemType === CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EXPERIENCE) {
        handleWorkExperienceChange(itemId, type, value);
      } else if (itemType === CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EDUCATION) {
        handleEducationChange(itemId, type, value);
      }
      hideDropdown();
    },
    [
      dropdownVisible,
      handleWorkExperienceChange,
      handleEducationChange,
      hideDropdown,
    ],
  );

  const renderDropdownItem = useCallback(
    ({item}) => (
      <TouchableOpacity
        style={styles.dropdownItem}
        onPress={() => handleDropdownSelect(item)}
        activeOpacity={0.7}>
        <Text style={styles.dropdownItemText}>{item}</Text>
      </TouchableOpacity>
    ),
    [handleDropdownSelect],
  );

  const getDropdownData = useMemo(() => {
    const {type} = dropdownVisible || {};
    if (
      type === CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.START_MONTH ||
      type === CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.END_MONTH
    ) {
      return months;
    } else if (
      type === CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.START_YEAR ||
      type === CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.END_YEAR
    ) {
      return years;
    }
    return [];
  }, [dropdownVisible, months, years]);

  const handleSave = useCallback(async () => {
    const [firstName, lastName] = formData?.fullName?.split(' ') || [];
    const selectedInterests = renderInterestsListArr
      ?.filter(interest => interest?.isChecked)
      ?.map(interest => parseInt(interest?.id));

    // Transform work experiences to API format
    const formattedWorkExperiences = workExperiences
      ?.filter(exp => exp?.role?.trim() && exp?.company?.trim()) // Only include experiences with role and company
      ?.map(exp => ({
        company: exp?.company,
        role: exp?.role,
        start_month: exp?.startMonth
          ? months?.indexOf(exp?.startMonth) + 1
          : null,
        start_year: exp?.startYear ? parseInt(exp?.startYear) : null,
        end_month: exp?.isCurrentWork
          ? null
          : exp?.endMonth
          ? months?.indexOf(exp?.endMonth) + 1
          : null,
        end_year: exp?.isCurrentWork
          ? null
          : exp?.endYear
          ? parseInt(exp?.endYear)
          : null,
      }));

    // Transform educations to API format
    const formattedEducations = educations
      ?.filter(edu => edu?.institute?.trim() && edu?.degree?.trim()) // Only include educations with institute and degree
      ?.map(edu => ({
        institute: edu?.institute,
        degree: edu?.degree,
        major: edu?.major,
        start_year: edu?.startYear ? parseInt(edu?.startYear) : null,
        end_year: edu?.endYear ? parseInt(edu?.endYear) : null,
      }));

    const updateData = {
      first_name: firstName || '',
      last_name: lastName || '',
      headline: formData?.bio,
      description: formData?.aboutYourself,
      location: formData?.location || '',
      interests: selectedInterests,
      user_experiences: formattedWorkExperiences,
      user_educations: formattedEducations,
    };

    //TODO : will do testing in part 2, when we have the api ready
    await updateProfileMutation?.mutateAsync({
      userId,
      data: updateData,
    });

    navigation?.goBack();
  }, [
    formData,
    renderInterestsListArr,
    workExperiences,
    educations,
    months,
    navigation,
    userId,
    updateProfileMutation,
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackTitleCrossHeader
          isBackArrowVisible={true}
          title="Edit Profile"
          navigation={navigation}
          onCrossPress={handleSave}
        />
      </View>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}>
        {/* Profile Picture Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <UserProfileIcon width={'100%'} height={'100%'} />
          </View>
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          {/* Full Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full name</Text>
            <View style={styles.textInputInnerView}>
              <TextInput
                style={styles.textInput}
                value={formData?.fullName}
                onChangeText={value =>
                  handleInputChange(
                    CONSTANT?.EDIT_PROFILE_FORM_FIELDS?.FULL_NAME,
                    value,
                  )
                }
                placeholder="Enter your full name"
                placeholderTextColor={Colors?.greyShadeFontColor}
                selectionColor={Colors?.greyShadeFontColor}
              />
            </View>
          </View>

          {/* Bio */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Bio</Text>
            <View style={styles.textInputInnerView}>
              <TextInput
                style={styles.textInput}
                value={formData?.bio}
                onChangeText={value =>
                  handleInputChange(
                    CONSTANT?.EDIT_PROFILE_FORM_FIELDS?.BIO,
                    value,
                  )
                }
                placeholder="Enter your bio"
                placeholderTextColor={Colors?.greyShadeFontColor}
                selectionColor={Colors?.greyShadeFontColor}
              />
            </View>
          </View>

          {/* Write About Yourself */}
          <View style={styles.inputGroup}>
            <View style={styles.aboutYourselfHeader}>
              <Text style={styles.inputLabel}>Write about yourself</Text>
              <Text style={styles.wordCount}>
                {CONSTANT?.EDIT_PROFILE_WORD_COUNT_DISPLAY}
              </Text>
            </View>
            <View style={styles.multilineTextInputInnerView}>
              <TextInput
                style={styles.multilineTextInput}
                value={formData?.aboutYourself}
                onChangeText={value =>
                  handleInputChange(
                    CONSTANT?.EDIT_PROFILE_FORM_FIELDS?.ABOUT_YOURSELF,
                    value,
                  )
                }
                placeholder="Tell us about yourself..."
                placeholderTextColor={Colors?.greyShadeFontColor}
                selectionColor={Colors?.greyShadeFontColor}
                multiline={true}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Location</Text>
            <View style={styles.textInputInnerView}>
              <TextInput
                style={styles.textInput}
                value={formData?.location}
                onChangeText={value =>
                  handleInputChange(
                    CONSTANT?.EDIT_PROFILE_FORM_FIELDS?.LOCATION,
                    value,
                  )
                }
                placeholder="Enter your location"
                placeholderTextColor={Colors?.greyShadeFontColor}
                selectionColor={Colors?.greyShadeFontColor}
              />
            </View>
          </View>

          {/* Content Interests */}
          <View style={styles.interestsSection}>
            <Text style={styles.interestsTitle}>
              Select your content interests
            </Text>
            <View style={styles.subtopicsView}>
              {renderInterestsListArr?.map(item => (
                <View style={styles.subtopicItem} key={item?.id}>
                  <SubtopicTag
                    item={item}
                    subtopicName={item?.name}
                    isChecked={item?.isChecked}
                    handleParentFn={handleInterestTagFn}
                  />
                </View>
              ))}
            </View>
          </View>

          {/* Work Experience */}
          <View style={styles.workExperienceSection}>
            <Text style={styles.sectionTitle}>Work Experience</Text>

            {workExperiences?.map((experience, index) => (
              <View key={experience?.id} style={styles.experienceItem}>
                {/* Delete Button - only show if there's more than one experience */}
                {workExperiences?.length > 1 && (
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteWorkExperience(experience?.id)}
                    activeOpacity={0.7}>
                    <CrossIcon width={wp('4.27%')} height={wp('4.27%')} />
                  </TouchableOpacity>
                )}

                {/* Role */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Role</Text>
                  <View style={styles.textInputInnerView}>
                    <TextInput
                      style={styles.textInput}
                      value={experience?.role}
                      onChangeText={value =>
                        handleWorkExperienceChange(
                          experience?.id,
                          CONSTANT?.EDIT_PROFILE_EXPERIENCE_FIELDS?.ROLE,
                          value,
                        )
                      }
                      placeholder="Enter your role"
                      placeholderTextColor={Colors?.greyShadeFontColor}
                      selectionColor={Colors?.greyShadeFontColor}
                    />
                  </View>
                </View>

                {/* Company */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Company</Text>
                  <View style={styles.textInputInnerView}>
                    <TextInput
                      style={styles.textInput}
                      value={experience?.company}
                      onChangeText={value =>
                        handleWorkExperienceChange(
                          experience?.id,
                          CONSTANT?.EDIT_PROFILE_EXPERIENCE_FIELDS?.COMPANY,
                          value,
                        )
                      }
                      placeholder="Enter company name"
                      placeholderTextColor={Colors?.greyShadeFontColor}
                      selectionColor={Colors?.greyShadeFontColor}
                    />
                  </View>
                </View>

                {/* Started on */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Started on</Text>
                  <View style={styles.datePickerRow}>
                    <View style={styles.dropdownContainer}>
                      <TouchableOpacity
                        style={styles.dropdownButton}
                        onPress={() =>
                          showDropdown(
                            CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.START_MONTH,
                            experience?.id,
                            CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EXPERIENCE,
                          )
                        }
                        activeOpacity={0.7}>
                        <Text
                          style={[
                            styles.dropdownButtonText,
                            !experience?.startMonth && styles.placeholderText,
                          ]}>
                          {experience?.startMonth || 'Month'}
                        </Text>
                        <View style={styles.arrowIcon}>
                          <ArrowIcon width={'100%'} height={'100%'} />
                        </View>
                      </TouchableOpacity>
                    </View>
                    <View style={styles.dropdownContainer}>
                      <TouchableOpacity
                        style={styles.dropdownButton}
                        onPress={() =>
                          showDropdown(
                            CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.START_YEAR,
                            experience?.id,
                            CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EXPERIENCE,
                          )
                        }
                        activeOpacity={0.7}>
                        <Text
                          style={[
                            styles.dropdownButtonText,
                            !experience?.startYear && styles.placeholderText,
                          ]}>
                          {experience?.startYear || 'Year'}
                        </Text>
                        <View style={styles.arrowIcon}>
                          <ArrowIcon width={'100%'} height={'100%'} />
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                {/* Ended on - only show if not current work */}
                {!experience?.isCurrentWork && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Ended on</Text>
                    <View style={styles.datePickerRow}>
                      <View style={styles.dropdownContainer}>
                        <TouchableOpacity
                          style={styles.dropdownButton}
                          onPress={() =>
                            showDropdown(
                              CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.END_MONTH,
                              experience?.id,
                              CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EXPERIENCE,
                            )
                          }
                          activeOpacity={0.7}>
                          <Text
                            style={[
                              styles.dropdownButtonText,
                              !experience?.endMonth && styles.placeholderText,
                            ]}>
                            {experience?.endMonth || 'Month'}
                          </Text>
                          <View style={styles.arrowIcon}>
                            <ArrowIcon width={'100%'} height={'100%'} />
                          </View>
                        </TouchableOpacity>
                      </View>
                      <View style={styles.dropdownContainer}>
                        <TouchableOpacity
                          style={styles.dropdownButton}
                          onPress={() =>
                            showDropdown(
                              CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.END_YEAR,
                              experience?.id,
                              CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EXPERIENCE,
                            )
                          }
                          activeOpacity={0.7}>
                          <Text
                            style={[
                              styles.dropdownButtonText,
                              !experience?.endYear && styles.placeholderText,
                            ]}>
                            {experience?.endYear || 'Year'}
                          </Text>
                          <View style={styles.arrowIcon}>
                            <ArrowIcon width={'100%'} height={'100%'} />
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                )}

                {/* Current work checkbox - always at bottom */}
                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => handleCurrentWorkToggle(experience?.id)}
                  activeOpacity={0.7}>
                  <Text style={styles.checkboxLabel}>
                    I currently work here
                  </Text>
                  <View style={styles.checkboxIcon}>
                    {experience?.isCurrentWork ? (
                      <CheckedCheckBoxIcon width={'100%'} height={'100%'} />
                    ) : (
                      <UnCheckedCheckBoxIcon width={'100%'} height={'100%'} />
                    )}
                  </View>
                </TouchableOpacity>
              </View>
            ))}

            {/* Add Experience Button */}
            <TouchableOpacity
              style={styles.addExperienceButton}
              onPress={addWorkExperience}
              activeOpacity={0.7}>
              <Text style={styles.addExperienceButtonText}>Add experience</Text>
            </TouchableOpacity>
          </View>

          {/* Education */}
          <View style={styles.educationSection}>
            <Text style={styles.sectionTitle}>Education</Text>

            {educations?.map((education, index) => (
              <View key={education?.id} style={styles.experienceItem}>
                {/* Delete Button - only show if there's more than one education */}
                {educations?.length > 1 && (
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteEducation(education?.id)}
                    activeOpacity={0.7}>
                    <CrossIcon width={wp('4.27%')} height={wp('4.27%')} />
                  </TouchableOpacity>
                )}

                {/* Institute */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Institute</Text>
                  <View style={styles.textInputInnerView}>
                    <TextInput
                      style={styles.textInput}
                      value={education?.institute}
                      onChangeText={value =>
                        handleEducationChange(
                          education?.id,
                          CONSTANT?.EDIT_PROFILE_EDUCATION_FIELDS?.INSTITUTE,
                          value,
                        )
                      }
                      placeholder="Enter institute name"
                      placeholderTextColor={Colors?.greyShadeFontColor}
                      selectionColor={Colors?.greyShadeFontColor}
                    />
                  </View>
                </View>

                {/* Degree */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Degree</Text>
                  <View style={styles.textInputInnerView}>
                    <TextInput
                      style={styles.textInput}
                      value={education?.degree}
                      onChangeText={value =>
                        handleEducationChange(
                          education?.id,
                          CONSTANT?.EDIT_PROFILE_EDUCATION_FIELDS?.DEGREE,
                          value,
                        )
                      }
                      placeholder="Enter degree"
                      placeholderTextColor={Colors?.greyShadeFontColor}
                      selectionColor={Colors?.greyShadeFontColor}
                    />
                  </View>
                </View>

                {/* Major */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Major</Text>
                  <View style={styles.textInputInnerView}>
                    <TextInput
                      style={styles.textInput}
                      value={education?.major}
                      onChangeText={value =>
                        handleEducationChange(
                          education?.id,
                          CONSTANT?.EDIT_PROFILE_EDUCATION_FIELDS?.MAJOR,
                          value,
                        )
                      }
                      placeholder="Enter major/field of study"
                      placeholderTextColor={Colors?.greyShadeFontColor}
                      selectionColor={Colors?.greyShadeFontColor}
                    />
                  </View>
                </View>

                {/* Started in */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Started in</Text>
                  <View style={styles.dropdownContainer}>
                    <TouchableOpacity
                      style={styles.dropdownButton}
                      onPress={() =>
                        showDropdown(
                          CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.START_YEAR,
                          education?.id,
                          CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EDUCATION,
                        )
                      }
                      activeOpacity={0.7}>
                      <Text
                        style={[
                          styles.dropdownButtonText,
                          !education?.startYear && styles.placeholderText,
                        ]}>
                        {education?.startYear || 'Year'}
                      </Text>
                      <View style={styles.arrowIcon}>
                        <ArrowIcon width={'100%'} height={'100%'} />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Ended in */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Ended in</Text>
                  <View style={styles.dropdownContainer}>
                    <TouchableOpacity
                      style={styles.dropdownButton}
                      onPress={() =>
                        showDropdown(
                          CONSTANT?.EDIT_PROFILE_DROPDOWN_TYPES?.END_YEAR,
                          education?.id,
                          CONSTANT?.EDIT_PROFILE_ITEM_TYPES?.EDUCATION,
                        )
                      }
                      activeOpacity={0.7}>
                      <Text
                        style={[
                          styles.dropdownButtonText,
                          !education?.endYear && styles.placeholderText,
                        ]}>
                        {education?.endYear || 'Year'}
                      </Text>
                      <View style={styles.arrowIcon}>
                        <ArrowIcon width={'100%'} height={'100%'} />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}

            {/* Add Education Button */}
            <TouchableOpacity
              style={styles.addExperienceButton}
              onPress={addEducation}
              activeOpacity={0.7}>
              <Text style={styles.addExperienceButtonText}>Add education</Text>
            </TouchableOpacity>
          </View>

          {/* Save Profile Button */}
          <TouchableOpacity onPress={handleSave} activeOpacity={0.7}>
            <View style={styles.saveProfileContainer}>
              <Text style={styles.saveProfileText}>Save Profile</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {(queryGetTopics?.isLoading ||
        queryGetUserProfile?.isLoading ||
        updateProfileMutation?.isPending) && <Loader />}

      {/* Dropdown Modal */}
      <Modal
        visible={dropdownVisible?.visible}
        transparent={true}
        animationType="fade"
        onRequestClose={hideDropdown}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={hideDropdown}>
          <View style={styles.dropdownModal}>
            <Text style={styles.dropdownModalTitle}>
              Select{' '}
              {dropdownVisible?.type?.includes('Month') ? 'Month' : 'Year'}
            </Text>
            <FlatList
              data={getDropdownData}
              renderItem={renderDropdownItem}
              keyExtractor={item => item.toString()}
              style={styles.dropdownList}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightGreyBackgroundColor,
  },
  header: {
    backgroundColor: Colors.whiteBackgroundColor,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: wp('40%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: wp('6.4%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    marginHorizontal: wp('6.4%'),
    borderRadius: wp('2.67%'),
  },
  profileImageContainer: {
    width: wp('21.33%'),
    height: wp('21.33%'),
    borderRadius: wp('10.67%'),
    marginBottom: wp('6.4%'),
    overflow: 'hidden',
  },
  changeProfilePictureButton: {
    backgroundColor: Colors.lightBlueButtonColor,
    paddingHorizontal: wp('8%'),
    paddingVertical: wp('3.2%'),
    borderRadius: wp('2.13%'),
  },
  changeProfilePictureText: {
    fontSize: wp('3.73%'),
    fontFamily: 'BeVietnamProMedium',
    color: Colors.navyBluethemeColor,
  },
  formContainer: {
    paddingHorizontal: wp('6.4%'),
    backgroundColor: Colors.whiteBackgroundColor,
    paddingTop: wp('6.4%'),
  },
  inputGroup: {
    marginBottom: wp('6.4%'),
  },
  inputLabel: {
    fontSize: wp('3.2%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('2.13%'),
  },
  textInputInnerView: {
    width: '100%',
    height: wp('14.9334%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    justifyContent: 'center',
    borderRadius: wp('1.334%'),
  },
  textInput: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    marginLeft: wp('4.8%'),
    marginRight: wp('4.8%'),
  },
  multilineTextInputInnerView: {
    width: '100%',
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
  },
  multilineTextInput: {
    height: wp('65.0667%'),
    margin: wp('4.8%'),
    textAlignVertical: 'top',
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
  },
  aboutYourselfHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp('2.13%'),
  },
  wordCount: {
    fontSize: wp('3.73%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
  },
  interestsSection: {
    marginTop: wp('2.13%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  interestsTitle: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('4.27%'),
  },
  subtopicsView: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    lineHeight: wp('45%'),
  },
  subtopicItem: {
    marginBottom: wp('2%'),
  },
  workExperienceSection: {
    marginTop: wp('6.4%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  educationSection: {
    marginTop: wp('6.4%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  sectionTitle: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('4.27%'),
  },
  experienceItem: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('2.67%'),
    padding: wp('4.27%'),
    marginBottom: wp('4.267%'),
    shadowOffset: {width: 0, height: wp('1.9%')},
    shadowOpacity: 0.1,
    blackShadeShadowColor: Colors.blackShadowColor,
    shadowRadius: wp('1%'),
    elevation: wp('1.8%'),
    marginTop: wp('0.5%'),
    borderTopColor: Colors.blackShadowColor,
    borderTopWidth: Platform.OS === 'ios' ? 1 : 0,
  },
  datePickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: wp('2.67%'),
  },
  dropdownContainer: {
    flex: 1,
  },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: wp('4.27%'),
    marginBottom: wp('2.13%'),
  },
  checkboxIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  checkboxLabel: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
  },
  addExperienceButton: {
    width: wp('87.2%'),
    height: wp('16%'),
    backgroundColor: Colors.lightBlueButtonColor,
    marginTop: wp('2.13%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  addExperienceButtonText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor,
  },
  deleteButton: {
    position: 'absolute',
    top: wp('2.13%'),
    right: wp('2.13%'),
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('4%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  dropdownButton: {
    width: '100%',
    height: wp('14.9334%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    paddingHorizontal: wp('4.8%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  arrowIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  dropdownButtonText: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
  },
  placeholderText: {
    color: Colors.greyShadeFontColor,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownModal: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('2.67%'),
    margin: wp('6.4%'),
    maxHeight: wp('80%'),
    width: wp('80%'),
  },
  dropdownModalTitle: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    padding: wp('4.27%'),
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGreyBackgroundColor,
    textAlign: 'center',
  },
  dropdownList: {
    maxHeight: wp('60%'),
  },
  dropdownItem: {
    paddingVertical: wp('4.27%'),
    paddingHorizontal: wp('6.4%'),
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGreyBackgroundColor,
  },
  dropdownItemText: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    textAlign: 'center',
  },
  saveProfileContainer: {
    marginTop: wp('6.4%'),
    height: wp('16%'),
    backgroundColor: Colors.navyBluethemeColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
    marginBottom: wp('6.4%'),
  },
  saveProfileText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.whiteBackgroundColor,
  },
});

export default EditProfileScreen;
