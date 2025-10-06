import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NoteList from './Screens/NoteList';
import NoteContext from './Screens/NoteContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="NoteList"
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFF00' },
          headerTintColor: '#000000',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="NoteList"
          component={NoteList}
          options={{ title: 'James Perez - To Do List 📝' }}
        />
        <Stack.Screen
          name="NoteContext"
          component={NoteContext}
          options={{ title: 'Edit Note' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}