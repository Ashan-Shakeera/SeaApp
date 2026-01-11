import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import headerImage from '../assets/images/header-image.jpg';

// Dummy data for news and events
const newsData = [
  { id: '1', title: 'Ocean Cleanup Initiative', description: 'Join us in cleaning the ocean and protecting marine life.', image: require('../assets/images/news1.jpg') },
  { id: '2', title: 'Beach Cleanup Volunteering', description: 'Volunteer for a beach cleanup event near you and make a difference.', image: require('../assets/images/news2.jpg') },
];

const eventData = [
  { id: '1', event: 'Beach Cleanup Event', description: 'A community beach cleanup event to protect our oceans.', date: '2025-03-12', image: require('../assets/images/event1.jpg') },
  { id: '2', event: 'Ocean Awareness Talk', description: 'An informative talk on the importance of ocean conservation.', date: '2025-03-18', image: require('../assets/images/event2.jpg') },
];

export default function HomeScreen() {
  const navigation = useNavigation(); // Navigation hook

  // Logout function
  const handleLogout = () => {
    console.log('Logging out...');
    navigation.navigate('Login');
  };

  // Navigate to the News page
  const handleNewsClick = (newsId) => {
    navigation.navigate('NewsPage', { newsId });
  };

  // Navigate to the Event page
  const handleEventClick = (eventId) => {
    navigation.navigate('EventPage', { eventId });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton} onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color="white" />
        </TouchableOpacity>
        <Image source={headerImage} style={styles.headerImage} />
        <Text style={styles.title}>Welcome to While Sea!</Text>
      </View>

      {/* Navigation Buttons in Grid Format */}
      <View style={styles.gridContainer}>
        {[
          { icon: 'newspaper', text: 'News', screen: 'News' },
          { icon: 'notifications', text: 'Notice', screen: 'Notice' },
          { icon: 'person', text: 'Profile', screen: 'Profile' },
          { icon: 'map', text: 'Map', screen: 'Map' },
          { icon: 'chatbubble', text: 'Chat', screen: 'Chat' },
          { icon: 'calendar', text: 'Events', screen: 'Event' },
          { icon: 'people', text: 'Users', screen: 'Users' },
          { icon: 'warning', text: 'Emergency', screen: 'Emergency' },
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.navButton}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Ionicons name={item.icon} size={24} color="white" />
            <Text style={styles.buttonText}>{item.text}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* News Section */}
      <Text style={styles.sectionTitle}>Latest News</Text>
      <FlatList
        data={newsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.itemContainer} onPress={() => handleNewsClick(item.id)}>
            <Image source={item.image} style={styles.itemImage} />
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
        scrollEnabled={false}
      />

      {/* Event Section */}
      <Text style={styles.sectionTitle}>Upcoming Events</Text>
      <FlatList
        data={eventData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.itemContainer} onPress={() => handleEventClick(item.id)}>
            <Image source={item.image} style={styles.itemImage} />
            <Text style={styles.itemTitle}>{item.event} - {item.date}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
        scrollEnabled={false}
      />

      {/* Calendar Section */}
      <Text style={styles.sectionTitle}>Select Date</Text>
      <Calendar
        markedDates={{
          '2025-03-12': { selected: true, marked: true, selectedColor: '#278EA5' },
          '2025-03-18': { selected: true, marked: true, selectedColor: '#278EA5' },
        }}
        style={styles.calendar}
        theme={{
          calendarBackground: '#071E3D',
          dayTextColor: '#fff',
          monthTextColor: '#fff',
          textDisabledColor: '#555',
          selectedDayBackgroundColor: '#278EA5',
          selectedDayTextColor: '#fff',
          todayTextColor: '#278EA5',
        }}
      />

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#071E3D',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  menuButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 10,
    backgroundColor: '#278EA5',
    padding: 10,
    borderRadius: 5,
  },
  headerImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  navButton: {
    backgroundColor: '#278EA5',
    padding: 15,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  itemContainer: {
    backgroundColor: '#1F2E4A',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  itemImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#ddd',
  },
  calendar: {
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  logoutButton: {
    backgroundColor: '#E63946',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});