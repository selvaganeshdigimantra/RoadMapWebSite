import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ScreenNames from '../../Constant/ScreenNames';

// Screens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import AddRoadmapScreen from '../screens/AddRoadmapScreen';
import TopicScreen from '../screens/TopicScreen';
import ViewRoadmapScreen from '../screens/ViewRoadmapScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import TermsAndConditionsScreen from '../screens/TermsAndConditionsScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ErrorScreen from '../screens/ErrorScreen';
import HelpCenterScreen from '../screens/HelpCenterScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import MyRoadmapsScreen from '../screens/MyRoadmapsScreen';
import SavedRoadmapsScreen from '../screens/SavedRoadmapsScreen';

// Layout Components
import BottomTabNavigator from '../components/BottomTabNavigatorComponent';

const PrivateRoute = ({ children }) => {
  const loggedIn = useSelector(state => state.authReducer?.loggedIn);
  return loggedIn ? children : <Navigate to={`/${ScreenNames.LoginScreen}`} replace />;
};

const PublicRoute = ({ children }) => {
  const loggedIn = useSelector(state => state.authReducer?.loggedIn);
  return !loggedIn ? children : <Navigate to={`/${ScreenNames.HomeScreen}`} replace />;
};

const AppRouter = () => {
  const loggedIn = useSelector(state => state.authReducer?.loggedIn);
  const shouldWelcome = useSelector(state => state.authReducer?.shouldWelcome);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path={`/${ScreenNames.LoginScreen}`}
          element={
            <PublicRoute>
              <LoginScreen />
            </PublicRoute>
          }
        />
        <Route
          path={`/${ScreenNames.SignupScreen}`}
          element={
            <PublicRoute>
              <SignupScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/TermsAndConditionsScreen"
          element={
            <PublicRoute>
              <TermsAndConditionsScreen />
            </PublicRoute>
          }
        />
        <Route
          path="/ForgotPasswordScreen"
          element={
            <PublicRoute>
              <ForgotPasswordScreen />
            </PublicRoute>
          }
        />

        {/* Welcome Screen */}
        {loggedIn && shouldWelcome && (
          <Route
            path="/WelcomeScreen"
            element={
              <PrivateRoute>
                <WelcomeScreen />
              </PrivateRoute>
            }
          />
        )}

        {/* Main App Routes with Bottom Tab Navigator */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <BottomTabNavigator />
            </PrivateRoute>
          }
        >
          {/* Nested routes */}
          <Route index element={<Navigate to={`/${ScreenNames.HomeScreen}`} replace />} />
          <Route path={ScreenNames.HomeScreen} element={<HomeScreen />} />
          <Route path={ScreenNames.TopicScreen} element={<TopicScreen />} />
          <Route path={ScreenNames.ViewRoadmapScreen} element={<ViewRoadmapScreen />} />
          <Route path={ScreenNames.ProfileScreen} element={<ProfileScreen />} />
          <Route path={ScreenNames.EditProfileScreen} element={<EditProfileScreen />} />
          <Route path={ScreenNames.AddRoadmapScreen} element={<AddRoadmapScreen />} />
          <Route path={ScreenNames.SearchScreen} element={<SearchScreen />} />
          <Route path="HelpCenterScreen" element={<HelpCenterScreen />} />
          <Route path="PrivacyPolicyScreen" element={<PrivacyPolicyScreen />} />
          <Route path="MyRoadmapsScreen" element={<MyRoadmapsScreen />} />
          <Route path="SavedRoadmapsScreen" element={<SavedRoadmapsScreen />} />
        </Route>

        {/* Error Screen */}
        <Route path="/ErrorScreen" element={<ErrorScreen />} />
        <Route path="*" element={<ErrorScreen />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;

