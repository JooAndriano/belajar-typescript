import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screen/HomeScreen';
import { DetailScreen } from '../screen/DetailScreen';
import { User } from '../types/employee';

export type RootStackParamList = {
  Home: undefined;
  Detail: { user: User };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNav: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Daftar User',
          }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: 'Detail User',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
