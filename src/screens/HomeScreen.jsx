import React from 'react';
import { View, Text } from 'react-native';
import Header from '../../components/Header';
import Card from '../../components/Card';
import Button from '../../components/Button';

const HomeScreen = ({ navigation }) => {
  return (
    <View>
      <Header title="Citizen Dashboard" />

      <Card>
        <Text>Total Complaints: 12</Text>
      </Card>

      <Button
        title="New Complaint"
        onPress={() => navigation.navigate('NewGrievance')}
      />
    </View>
  );
};

export default HomeScreen;
