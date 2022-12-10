import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../utils/Colors';
import HomeIcon from '../Icons/HomeIcon';
import ProfileIcon from '../Icons/ProfileIcon';
import PlusIcon from '../../assets/Icons/PlusIcon.svg';
import { HomeStackScreens } from '../utils/StackScreensNavigation';
import AddRoadmapScreen from '../screens/AddRoadmapScreen';
import ProfileScreen from '../screens/ProfileScreen';  

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity
    activeOpacity={1.0}
    style={styles.customTabBarButton} 
    onPress={onPress}
  >
    <View style={styles.plusIconButton} >
      {children}      
    </View>   
  </TouchableOpacity>
);

//TODO: We have to revisit plus button shadow 
const BottomTabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarShowLabel: false,
      headerShown: false,
      tabBarStyle: styles.tabBarNavigator,
    }}
    backBehavior="history"
  >
    <Tab.Screen
      name="Home" 
      component={HomeStackScreens} 
      options={{
        tabBarIcon: ({ focused }) => (
          <View style={styles.homeIcon}>
            <HomeIcon 
              viewBox="0 0 20 20" 
              width={'100%'} 
              height={'100%'} 
              color={focused ? Colors.navyBluethemeColor : Colors.greyUntappedColor}
            />
          </View>
        )
    }}
    />
    <Tab.Screen 
      name="AddRoadmap" 
      component={AddRoadmapScreen}
      options={{
        tabBarStyle: { display: 'none' },
        tabBarIcon: ({ focused }) => (
          <View style={styles.plusIconViewBox}>
            <View style={styles.plusIcon}>
              <PlusIcon 
                width={'100%'} 
                height={'100%'} 
                color={focused ? Colors.navyBluethemeColor : Colors.greyUntappedColor}
              />
            </View>
            <View style={styles.plusIconShadow} />
          </View>
    ),
    tabBarButton: (props) => (
      <CustomTabBarButton {...props} />
    )
    }}
    />
    <Tab.Screen 
      name="Profile" 
      component={ProfileScreen} 
      options={{
      tabBarIcon: ({ focused }) => (
        <View style={styles.profileIcon}>
          <ProfileIcon 
            viewBox="0 0 16 20" 
            width={'100%'} 
            height={'100%'} 
            color={focused ? Colors.navyBluethemeColor : Colors.greyUntappedColor}
          />
        </View>
    )
    }}
    />

  </Tab.Navigator>
);

export default BottomTabNavigator;

const styles = StyleSheet.create({
    tabBarNavigator: {
        position: 'absolute',
        height: wp('20.533%'),
        backgroundColor: Colors.whiteBackgroundColor,  
    },
    homeIcon: {
        width: wp('6.4%'),
        height: wp('6.4%'),
        justifyContent: 'center',
        alignItems: 'center',

    },
    profileIcon: {
        width: wp('6.4%'),
        height: wp('6.4%'),
        justifyContent: 'center',
        alignItems: 'center',

    },
    customTabBarButton: {
        top: -wp('9.34%'),
        justifyContent: 'center',
        alignItems: 'center',

    },
    plusIconButton: {
        width: wp('17.067%'),
        height: wp('17.067%'),
        borderRadius: wp('9.34%'),

    },
    plusIcon: {
        width: wp('30%'),
        height: wp('30%'),
        zIndex: 100,
    
    },
    plusIconShadow: {
        width: wp('20%'),
        height: wp('18.2%'),
        borderRadius: wp('9.34%'),
        marginTop: -wp('25%'),
        marginLeft: wp('5%'), 
        zIndex: 0,
        backgroundColor: Colors.blackShadeShadowColor,
        opacity: 0.2

    },
    plusIconViewBox: { 
        height: wp('24%')
    }
});
