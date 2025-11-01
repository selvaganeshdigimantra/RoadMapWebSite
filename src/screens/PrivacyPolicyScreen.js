import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  ScrollView,
} from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';

function PrivacyPolicyScreen(props) {
  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Privacy Policy'} navigation={props.navigation} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Privacy Policy</Text>
          <Text style={styles.lastUpdated}>Last updated: {new Date().toLocaleDateString()}</Text>

          <Text style={styles.sectionTitle}>1. Introduction</Text>
          <Text style={styles.sectionText}>
            Welcome to Roadmap! This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application. Please read this policy carefully to understand our practices regarding your data.
          </Text>

          <Text style={styles.sectionTitle}>2. Information We Collect</Text>
          <Text style={styles.sectionText}>
            We may collect information that you provide directly to us, such as:
            {'\n\n'}• Personal Information: Name, email address, and profile information
            {'\n\n'}• User Content: Roadmaps, comments, and other content you create or share
            {'\n\n'}• Usage Information: How you interact with the app
          </Text>

          <Text style={styles.sectionTitle}>3. How We Use Your Information</Text>
          <Text style={styles.sectionText}>
            We use the information we collect to:
            {'\n\n'}• Provide, maintain, and improve our services
            {'\n\n'}• Personalize your experience and deliver content relevant to you
            {'\n\n'}• Communicate with you about updates and support
            {'\n\n'}• Ensure security and prevent fraudulent activity
          </Text>

          <Text style={styles.sectionTitle}>4. Data Sharing and Disclosure</Text>
          <Text style={styles.sectionText}>
            We do not sell, trade, or rent your personal information. We may share your information:
            {'\n\n'}• With your consent
            {'\n\n'}• To comply with legal obligations
            {'\n\n'}• To protect our rights and safety
            {'\n\n'}• In connection with a business transfer
          </Text>

          <Text style={styles.sectionTitle}>5. Data Security</Text>
          <Text style={styles.sectionText}>
            We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </Text>

          <Text style={styles.sectionTitle}>6. Your Rights and Choices</Text>
          <Text style={styles.sectionText}>
            You have certain rights regarding your personal information, including:
            {'\n\n'}• Access to your personal data
            {'\n\n'}• Correction of inaccurate information
            {'\n\n'}• Deletion of your personal data
            {'\n\n'}• Objection to processing
            {'\n\n'}• Data portability
          </Text>

          <Text style={styles.sectionTitle}>7. Cookies and Tracking Technologies</Text>
          <Text style={styles.sectionText}>
            We use cookies and similar tracking technologies to track activity on our application and store certain information. You can instruct your device to refuse all cookies or to indicate when a cookie is being sent.
          </Text>

          <Text style={styles.sectionTitle}>8. Third-Party Services</Text>
          <Text style={styles.sectionText}>
            Our application may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies.
          </Text>

          <Text style={styles.sectionTitle}>9. Children's Privacy</Text>
          <Text style={styles.sectionText}>
            Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
          </Text>

          <Text style={styles.sectionTitle}>10. International Data Transfers</Text>
          <Text style={styles.sectionText}>
            Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ from those of your jurisdiction.
          </Text>

          <Text style={styles.sectionTitle}>11. Changes to This Privacy Policy</Text>
          <Text style={styles.sectionText}>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this policy.
          </Text>

          <Text style={styles.sectionTitle}>12. Contact Us</Text>
          <Text style={styles.sectionText}>
            If you have any questions about this Privacy Policy, please contact us at:
            {'\n\n'}Email: privacy@roadmap.com
            {'\n'}Address: Roadmap Inc., Privacy Team
            {'\n'}Phone: +1 (555) 123-4567
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default PrivacyPolicyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
    marginBottom: wp('20%')
  },
  horizontalThickRoadIcon: {
    marginTop: wp('2.134%'),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: wp('10%'),
  },
  contentContainer: {
    paddingHorizontal: wp('6.4%'),
    paddingTop: wp('4%'),
  },
  title: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('6%'),
    color: Colors.blackShadeFontColor,
    marginBottom: wp('2%'),
    textAlign: 'center',
  },
  lastUpdated: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3%'),
    color: Colors.greyShadeFontColor,
    marginBottom: wp('6%'),
    textAlign: 'center',
  },
  sectionTitle: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.5%'),
    color: Colors.blackShadeFontColor,
    marginTop: wp('4%'),
    marginBottom: wp('2%'),
  },
  sectionText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.7%'),
    color: Colors.blackShadeFontColor,
    lineHeight: wp('6%'),
    marginBottom: wp('2%'),
    textAlign: 'justify',
  },
});

