import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Animated,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Calendar } from 'react-native-calendars';

export default function EventScreen() {
  const navigation = useNavigation();
  const [isCalendarVisible, setCalendarVisible] = useState(false);

  const events = [
    { id: '1', title: 'Beach Cleanup', date: '2025-03-10', location: 'Miami Beach, FL' },
    { id: '2', title: 'Ocean Awareness Walk', date: '2025-03-15', location: 'Santa Monica, CA' },
    { id: '3', title: 'Plastic-Free Ocean Initiative', date: '2025-03-22', location: 'Hawaii, HI' },
    { id: '4', title: 'Save the Turtles Campaign', date: '2025-03-28', location: 'Key West, FL' },
  ];

  // Animation for rows
  const animatedValues = events.map(() => new Animated.Value(0));

  useEffect(() => {
    animatedValues.forEach((anim, index) => {
      Animated.spring(anim, {
        toValue: 1,
        friction: 5,
        delay: index * 200,
        useNativeDriver: true,
      }).start();
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Events</Text>
        <TouchableOpacity onPress={() => setCalendarVisible(true)}>
          <Icon name="calendar-outline" size={28} color="white" />
        </TouchableOpacity>
      </View>

      <Text style={styles.header}>Upcoming Cleanup Events</Text>

      <View style={styles.table}>
        {/* Table Header */}
        <View style={styles.tableRowHeader}>
          <Text style={[styles.tableHeaderText, { flex: 2 }]}>Event</Text>
          <Text style={[styles.tableHeaderText, { flex: 1 }]}>Date</Text>
          <Text style={[styles.tableHeaderText, { flex: 1 }]}>Location</Text>
        </View>

        {/* Table Rows with Animated Hover Effect */}
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animated.View
              style={[
                styles.tableRow,
                {
                  opacity: animatedValues[index],
                  transform: [{ scale: animatedValues[index] }],
                },
              ]}
            >
              <Text style={[styles.tableCell, { flex: 2 }]}>{item.title}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{item.date}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{item.location}</Text>
            </Animated.View>
          )}
        />
      </View>

      {/* Calendar Modal */}
      <Modal
        visible={isCalendarVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setCalendarVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.calendarModal}>
            <Text style={styles.modalTitle}>Select a Date</Text>
            <Calendar
              onDayPress={(day) => {
                console.log('Selected Date:', day.dateString);
                setCalendarVisible(false);
              }}
              markedDates={{
                '2025-03-10': { marked: true, dotColor: 'blue' },
                '2025-03-15': { marked: true, dotColor: 'blue' },
                '2025-03-22': { marked: true, dotColor: 'blue' },
                '2025-03-28': { marked: true, dotColor: 'blue' },
              }}
              theme={{
                backgroundColor: 'white',
                calendarBackground: '#fff',
                textSectionTitleColor: '#278EA5',
                selectedDayBackgroundColor: '#278EA5',
                selectedDayTextColor: '#fff',
                todayTextColor: '#FF5733',
                dayTextColor: '#071E3D',
                arrowColor: '#278EA5',
              }}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setCalendarVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071E3D',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#278EA5',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    elevation: 5,
  },
  navTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#A8DADC',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  table: {
    backgroundColor: 'white',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 5,
  },
  tableRowHeader: {
    flexDirection: 'row',
    backgroundColor: '#278EA5',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  tableHeaderText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 5,
    marginVertical: 5,
    marginHorizontal: 5,
    elevation: 2,
  },
  tableCell: {
    fontSize: 14,
    color: '#071E3D',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  calendarModal: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: '90%',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#278EA5',
    marginBottom: 10,
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: '#278EA5',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});