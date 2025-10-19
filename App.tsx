import * as React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import page_accueil from './composant/pages/page_accueil';
import Historique from './composant/pages/page_historique';
import Bourses from './composant/pages/page_bourses';
import Profile from './composant/pages/page_profil';



function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>👤 Profil</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

// --- Application principale ---
export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <StatusBar style="dark" />

        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarIcon: ({ color, size, focused }) => {
                let iconName: keyof typeof Ionicons.glyphMap = 'home';

                if (route.name === 'Accueil') iconName = 'home';
                else if (route.name === 'Profil') iconName = 'person';
                else if (route.name === 'Bourses') iconName = 'cash';
                else if (route.name === 'Historique') iconName = 'time';

                return (
                  <Ionicons
                    name={iconName}
                    size={focused ? 34 : 26}
                    color={color}
                  />
                );
              },
              tabBarActiveTintColor: '#09184d', // ta couleur bleue préférée 💙
              tabBarInactiveTintColor: 'gray',
              tabBarStyle: {
                position: 'absolute',
                bottom: 1,
                left: 10,
                right: 10,
                backgroundColor: '#ffffff',
                height: 70,
                shadowColor: '#000',
                shadowOpacity: 0.15,
                shadowOffset: { width: 0, height: 5 },
                shadowRadius: 10,
                elevation: 5,
              },
              tabBarLabelStyle: {
                paddingBottom: 5,
                fontSize: 14,
              },
            })}
          >
            <Tab.Screen name="Accueil" component={page_accueil} />
            <Tab.Screen name="Historique" component={Historique} />
            <Tab.Screen name="Bourses" component={Bourses} />
            <Tab.Screen name="Profil" component={Profile} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
