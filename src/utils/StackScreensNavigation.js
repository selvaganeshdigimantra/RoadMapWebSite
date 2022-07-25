import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../../src/screens/HomeScreen';
import ProfileScreen from '../../src/screens/ProfileScreen';
import AddRoadmapScreen from '../../src/screens/RoadmapAddScreen';
import TopicScreen from '../../src/screens/TopicScreen';

const Stack = createNativeStackNavigator();

export function HomeStackScreens() {
    return (
      <Stack.Navigator initialRouteName="HomeScreen">
        <Stack.Screen
          name="HomeScreen" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />  
        <Stack.Screen
          name="TopicScreen" 
          component={TopicScreen} 
          options={{ headerShown: false }}
        />  
      </Stack.Navigator>
    ); 
  }

export function ProfileStackScreens() {
    return (
      <Stack.Navigator initialRouteName="ProfileScreen">
        <Stack.Screen
          name="ProfileScreen" 
          component={ProfileScreen} 
          options={{ headerShown: false }}
        />  
      </Stack.Navigator> 
    );
  }

export function AddRoadmapStackScreens() {
    return (
      <Stack.Navigator initialRouteName="AddRoadmapScreen">
        <Stack.Screen
          name="AddRoadmapScreen" 
          component={AddRoadmapScreen} 
          options={{ headerShown: false }}
        />  
      </Stack.Navigator>
    );
  }  
