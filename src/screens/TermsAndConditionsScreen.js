import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';

function TermsAndConditionsScreen(props) {
  // const handleAccept = () => {
  //   // Navigate to SignupScreen after accepting terms
  //   props.navigation.navigate('SignupScreen');
  // };

  // const handleDecline = () => {
  //   // Navigate back to LoginScreen if user declines
  //   props.navigation.navigate('LoginScreen');
  // };

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Terms & Conditions'} navigation={props.navigation} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />
      
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Terms & Conditions</Text>
        <Text style={styles.subtitleText}>
          Please read our terms and conditions before signing up
        </Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.contentContainer}>
          {/* Section 1: Introduction */}
          <Text style={styles.sectionTitle}>1. Introduction</Text>
          <Text style={styles.sectionText}>
            Welcome to Roadmap App. By using our service, you agree to comply with and be bound by the following terms and conditions. Please review them carefully.
          </Text>

          {/* Section 2: User Accounts */}
          <Text style={styles.sectionTitle}>2. User Accounts</Text>
          <Text style={styles.sectionText}>
            • You must provide accurate and complete information when creating an account.{'\n'}
            • You are responsible for maintaining the confidentiality of your account credentials.{'\n'}
            • You must notify us immediately of any unauthorized use of your account.{'\n'}
            • You must be at least 13 years old to use this service.
          </Text>

          {/* Section 3: User Content */}
          <Text style={styles.sectionTitle}>3. User Content</Text>
          <Text style={styles.sectionText}>
            • You retain ownership of any content you create using our service.{'\n'}
            • By uploading content, you grant us a license to use, store, and display that content.{'\n'}
            • You are responsible for the content you post and must ensure it complies with applicable laws.{'\n'}
            • We reserve the right to remove content that violates our policies.
          </Text>

          {/* Section 4: Privacy Policy */}
          <Text style={styles.sectionTitle}>4. Privacy Policy</Text>
          <Text style={styles.sectionText}>
            Your privacy is important to us. We collect and use your personal information as described in our Privacy Policy. By using our service, you consent to our collection and use of personal data.
          </Text>

          {/* Section 5: Prohibited Activities */}
          <Text style={styles.sectionTitle}>5. Prohibited Activities</Text>
          <Text style={styles.sectionText}>
            You agree not to:{'\n'}
            • Use the service for any illegal or unauthorized purpose{'\n'}
            • Attempt to gain unauthorized access to our systems{'\n'}
            • Interfere with or disrupt the service{'\n'}
            • Harass, abuse, or harm other users{'\n'}
            • Upload malicious code or viruses
          </Text>

          {/* Section 6: Intellectual Property */}
          <Text style={styles.sectionTitle}>6. Intellectual Property</Text>
          <Text style={styles.sectionText}>
            All content, features, and functionality of the service are owned by Roadmap App and are protected by international copyright, trademark, and other intellectual property laws.
          </Text>

          {/* Section 7: Termination */}
          <Text style={styles.sectionTitle}>7. Termination</Text>
          <Text style={styles.sectionText}>
            We reserve the right to suspend or terminate your account at any time for violations of these terms or for any other reason at our sole discretion.
          </Text>

          {/* Section 8: Disclaimer */}
          <Text style={styles.sectionTitle}>8. Disclaimer</Text>
          <Text style={styles.sectionText}>
            The service is provided "as is" without warranties of any kind. We do not guarantee that the service will be uninterrupted, secure, or error-free.
          </Text>

          {/* Section 9: Limitation of Liability */}
          <Text style={styles.sectionTitle}>9. Limitation of Liability</Text>
          <Text style={styles.sectionText}>
            To the maximum extent permitted by law, Roadmap App shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.
          </Text>

          {/* Section 10: Changes to Terms */}
          <Text style={styles.sectionTitle}>10. Changes to Terms</Text>
          <Text style={styles.sectionText}>
            We reserve the right to modify these terms at any time. We will notify users of any material changes. Your continued use of the service after changes constitutes acceptance of the new terms.
          </Text>

          {/* Section 11: Contact Information */}
          <Text style={styles.sectionTitle}>11. Contact Information</Text>
          <Text style={styles.sectionText}>
            If you have any questions about these Terms & Conditions, please contact us at:{'\n'}
            Email: support@roadmapapp.com{'\n'}
            Phone: +1 (555) 123-4567
          </Text>

          <Text style={styles.lastUpdated}>
            Last Updated: October 25, 2025
          </Text>
        </View>
      </ScrollView>

      {/* Accept and Decline Buttons */}
      {/* <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.declineButton}
          onPress={handleDecline}
        >
          <Text style={styles.declineButtonText}>Decline</Text>
        </TouchableOpacity>

        <View style={styles.buttonSpacer} />

        <TouchableOpacity 
          style={styles.acceptButton}
          onPress={handleAccept}
        >
          <Text style={styles.acceptButtonText}>Accept & Continue</Text>
        </TouchableOpacity>
      </View> */}
    </SafeAreaView>
  );
}

export default TermsAndConditionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  horizontalThickRoadIcon: {
    marginTop: wp('2.134%'),
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: hp('2%'),
    paddingHorizontal: wp('6.4%'),
  },
  titleText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('5.334%'),
    color: Colors.blackShadeFontColor,
    marginBottom: hp('1%'),
  },
  subtitleText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.5%'),
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    marginTop: hp('2%'),
  },
  scrollContent: {
    paddingBottom: hp('2%'),
  },
  contentContainer: {
    paddingHorizontal: wp('6.4%'),
  },
  sectionTitle: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4%'),
    color: Colors.blackShadeFontColor,
    marginTop: hp('2%'),
    marginBottom: hp('1%'),
  },
  sectionText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.5%'),
    color: Colors.blackShadeFontColor,
    lineHeight: wp('5.5%'),
    textAlign: 'justify',
  },
  lastUpdated: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3%'),
    color: Colors.greyShadeFontColor,
    marginTop: hp('3%'),
    textAlign: 'center',
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: wp('6.4%'),
    paddingVertical: hp('2%'),
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: Colors.lightGreyColor,
  },
  declineButton: {
    flex: 1,
    backgroundColor: Colors.lightGreyBackgroundColor,
    height: wp('14%'),
    borderRadius: wp('1.334%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.greyShadeFontColor,
  },
  declineButtonText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4%'),
    color: Colors.greyShadeFontColor,
  },
  buttonSpacer: {
    width: wp('3%'),
  },
  acceptButton: {
    flex: 1,
    backgroundColor: Colors.navyBluethemeColor,
    height: wp('14%'),
    borderRadius: wp('1.334%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptButtonText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4%'),
    color: Colors.whiteBackgroundColor,
  },
});
