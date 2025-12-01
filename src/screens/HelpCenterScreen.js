import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Platform,
} from '../utils/webComponents';
import { wp } from '../utils/responsive';
import { useNavigate } from 'react-router-dom';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import './HelpCenterScreen.css';

function HelpCenterScreen() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [budget, setBudget] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = [
    { id: 1, name: 'Product Development' },
    { id: 2, name: 'Technical Support' },
    { id: 3, name: 'Billing Inquiry' },
    { id: 4, name: 'Feature Request' },
    { id: 5, name: 'Other' },
  ];

  const handleSubmit = () => {
    if (!name || !email || !message || !selectedCategory) {
      return;
    }

    // TODO: Implement actual API call to submit help request
    console.log('Help Center Request:', {
      name,
      email,
      message,
      category: selectedCategory,
      budget,
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setName('');
      setEmail('');
      setMessage('');
      setSelectedCategory('');
      setBudget('');
      navigate(-1);
    }, 2000);
  };

  const calculateCost = () => {
    if (!selectedCategory || !budget) return '0';
    
    // Cost analysis based on category and budget
    const budgetNum = parseFloat(budget) || 0;
    const costFactors = {
      'Product Development': 1.0,
      'Technical Support': 0.3,
      'Billing Inquiry': 0.1,
      'Feature Request': 0.5,
      'Other': 0.4,
    };

    const factor = costFactors[selectedCategory] || 0.5;
    const estimatedCost = budgetNum * factor;
    
    return estimatedCost.toFixed(2);
  };

  const isValid = name.trim() && email.trim() && message.trim() && selectedCategory;

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Help Center'} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Help Center</Text>
          <Text style={styles.subtitle}>
            Get support for your questions and inquiries
          </Text>

          {/* Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Name <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </View>
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Email <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.inputContainer}>
              <TextInput
                type="email"
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </View>
          </View>

          {/* Category */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Category <Text style={styles.required}>*</Text>
            </Text>
            <ScrollView
              horizontal
              style={styles.categoryScroll}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryChip,
                    selectedCategory === cat.name && styles.categoryChipActive,
                  ]}
                  onPress={() => setSelectedCategory(cat.name)}>
                  <Text
                    style={[
                      styles.categoryChipText,
                      selectedCategory === cat.name &&
                        styles.categoryChipTextActive,
                    ]}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Budget (Cost Analysis) */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Estimated Budget ($)</Text>
            <View style={styles.inputContainer}>
              <TextInput
                type="number"
                style={styles.input}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Enter estimated budget"
              />
            </View>
          </View>

          {/* Cost Analysis Display */}
          {selectedCategory && budget && (
            <View style={styles.costAnalysisContainer}>
              <Text style={styles.costAnalysisTitle}>Cost Analysis</Text>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Category:</Text>
                <Text style={styles.costValue}>{selectedCategory}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Budget:</Text>
                <Text style={styles.costValue}>${budget}</Text>
              </View>
              <View style={[styles.costRow, styles.costRowTotal]}>
                <Text style={styles.costTotalLabel}>Estimated Cost:</Text>
                <Text style={styles.costTotalValue}>${calculateCost()}</Text>
              </View>
            </View>
          )}

          {/* Message */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Message <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.textAreaContainer}>
              <textarea
                style={styles.textArea}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your issue or question..."
                rows={6}
              />
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!isValid || showSuccess}
            style={[styles.submitButton, !isValid && styles.submitButtonDisabled]}>
            <Text style={styles.submitButtonText}>
              {showSuccess ? 'Submitted Successfully!' : 'Submit Request'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default HelpCenterScreen;

const styles = {
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  horizontalThickRoadIcon: {
    marginTop: wp('2.134%'),
  },
  scrollView: {
    display: 'flex',
    flex: 1,
  },
  scrollContent: {
    paddingBottom: wp('10%'),
  },
  contentContainer: {
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
    paddingTop: wp('4%'),
  },
  title: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('6%'),
    color: Colors.blackShadeFontColor,
    marginBottom: wp('2%'),
  },
  subtitle: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.7%'),
    color: Colors.greyShadeFontColor,
    marginBottom: wp('6%'),
  },
  inputGroup: {
    marginBottom: wp('5%'),
  },
  label: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.5%'),
    color: Colors.blackShadeFontColor,
    marginBottom: wp('2%'),
  },
  required: {
    color: Colors.redColor,
  },
  inputContainer: {
    height: wp('14.934%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    display: 'flex',
    justifyContent: 'center',
    paddingLeft: wp('4.8%'),
    paddingRight: wp('4.8%'),
  },
  input: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    width: '100%',
  },
  categoryScroll: {
    display: 'flex',
    flexDirection: 'row',
    overflowX: 'auto',
  },
  categoryChip: {
    paddingLeft: wp('4%'),
    paddingRight: wp('4%'),
    paddingTop: wp('3%'),
    paddingBottom: wp('3%'),
    borderRadius: wp('6%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    marginRight: wp('2.5%'),
  },
  categoryChipActive: {
    backgroundColor: Colors.navyBluethemeColor,
  },
  categoryChipText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.5%'),
    color: Colors.greyShadeFontColor,
    whiteSpace: 'nowrap',
  },
  categoryChipTextActive: {
    color: Colors.whiteBackgroundColor,
    fontFamily: 'BeVietnamProSemiBold',
  },
  costAnalysisContainer: {
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('2%'),
    padding: wp('4%'),
    marginTop: wp('2%'),
    marginBottom: wp('2%'),
    borderLeft: `4px solid ${Colors.navyBluethemeColor}`,
  },
  costAnalysisTitle: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.5%'),
    color: Colors.blackShadeFontColor,
    marginBottom: wp('3%'),
  },
  costRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: wp('2%'),
  },
  costRowTotal: {
    marginTop: wp('2%'),
    paddingTop: wp('2%'),
    borderTop: `1px solid ${Colors.greyBorderColor}`,
  },
  costLabel: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.7%'),
    color: Colors.greyShadeFontColor,
  },
  costValue: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.7%'),
    color: Colors.blackShadeFontColor,
  },
  costTotalLabel: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.2%'),
    color: Colors.blackShadeFontColor,
  },
  costTotalValue: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.2%'),
    color: Colors.navyBluethemeColor,
  },
  textAreaContainer: {
    minHeight: wp('40%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    padding: wp('4.8%'),
  },
  textArea: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    minHeight: wp('35%'),
    border: 'none',
    outline: 'none',
    background: 'transparent',
    resize: 'vertical',
    width: '100%',
  },
  submitButton: {
    height: wp('16%'),
    backgroundColor: Colors.navyBluethemeColor,
    borderRadius: wp('1.334%'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('4%'),
    marginBottom: wp('20%'),
    cursor: 'pointer',
  },
  submitButtonDisabled: {
    backgroundColor: Colors.greyBorderColor,
    cursor: 'not-allowed',
    opacity: 0.6,
  },
  submitButtonText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.267%'),
    color: Colors.whiteBackgroundColor,
  },
};
