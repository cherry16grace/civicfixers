import React from 'react';
import { View, Text } from 'react-native';
import Header from '../../components/Header';
import Card from '../../components/Card';

const AuthorityDashboardScreen = () => {
  return (
    <View>
      <Header title="Authority Dashboard" />

      <Card>
        <Text>Pending Complaints: 48</Text>
      </Card>

      <Card>
        <Text>Resolved Today: 12</Text>
      </Card>
    </View>
  );
};

export default AuthorityDashboardScreen;
