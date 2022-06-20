import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { widthPercentageToDP as wp } 
from 'react-native-responsive-screen';
import Home from '../screens/HomeScreen';
import Profile from '../screens/ProfileScreen';
import AddRoadmap from '../screens/RoadmapAddScreen';
import Colors from '../utils/Colors';
import HomeIcon from '../Icons/HomeIcon';
import ProfileIcon from '../Icons/ProfileIcon';
import PlusIcon from '../Icons/PlusIcon';

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }) => (
    <TouchableOpacity
        activeOpacity={1.0}
        style={styles.customTabBarButton} 
        onPress={onPress}
    >
        <View style={styles.plusIconButton} >
            { children}      
        </View>   
    </TouchableOpacity>


);

const Tabs = () => (
    <Tab.Navigator
        screenOptions={{
            tabBarShowLabel: false,
            headerShown: false,
            tabBarStyle: styles.tabBarNavigator,
            }}
    >
        <Tab.Screen
            name="Home" 
            component={Home} 
            options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.homeIcon}>
                    <HomeIcon 
                        viewBox="0 0 20 20" 
                        width={'100%'} 
                        height={'100%'} 
                        color={focused ? Colors.themeColor : Colors.iconNotTapped}
                    />
                </View>
            )
            }}
        />
        <Tab.Screen 
            name="AddRoadmap" 
            component={AddRoadmap} 
            options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.plusIconViewBox}>
                <View style={styles.plusIcon}>
                    <PlusIcon 
                        width={'100%'} 
                        height={'100%'} 
                        color={focused ? Colors.themeColor : Colors.iconNotTapped}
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
            component={Profile} 
            options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.profileIcon}>
                    <ProfileIcon 
                        viewBox="0 0 16 20" 
                        width={'100%'} 
                        height={'100%'} 
                        color={focused ? Colors.themeColor : Colors.iconNotTapped}
                    />
                </View>
            )
            }}
        />

    </Tab.Navigator>
);

export default Tabs;

const styles = StyleSheet.create({
    tabBarNavigator: {
        position: 'absolute',
        height: wp('20.533%'),
        backgroundColor: '#ffffff',  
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
        backgroundColor: Colors.shadowColor,
        opacity: 0.2

    },
    plusIconViewBox: { 
        height: wp('24%')
    }
});
