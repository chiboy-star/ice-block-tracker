import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Built-in Expo icons
import colors from '../constants/colors';

const Dashboard = () => {
  // Dummy data for visualization
  const inventory = { liquid: 120, frozen: 45 };
  const todaysSales = 15000;

  return (
    <View style={styles.container}>
      {/* 1. Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <Text style={styles.title}>Ice Manager</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* 2. Summary Card (Money) */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Sales Today</Text>
          <Text style={styles.summaryAmount}>₦ {todaysSales.toLocaleString()}</Text>
        </View>

        {/* 3. Inventory Grid */}
        <Text style={styles.sectionTitle}>Current Stock</Text>
        <View style={styles.gridContainer}>
          {/* Liquid Card */}
          <View style={[styles.statCard, { backgroundColor: colors.ice }]}>
            <Ionicons name="water-outline" size={32} color={colors.liquid} />
            <Text style={styles.statCount}>{inventory.liquid}</Text>
            <Text style={styles.statLabel}>Liquid</Text>
          </View>

          {/* Frozen Card */}
          <View style={[styles.statCard, { backgroundColor: '#E1F5FE' }]}>
            <Ionicons name="snow-outline" size={32} color={colors.frozen} />
            <Text style={styles.statCount}>{inventory.frozen}</Text>
            <Text style={styles.statLabel}>Frozen</Text>
          </View>
        </View>

        {/* 4. Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity style={styles.actionButton}>
          <View style={styles.iconCircle}>
            <Ionicons name="cash-outline" size={24} color="#FFF" />
          </View>
          <View>
            <Text style={styles.actionTitle}>Record New Sale</Text>
            <Text style={styles.actionSubtitle}>Log a cash or transfer sale</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <View style={[styles.iconCircle, { backgroundColor: colors.liquid }]}>
            <Ionicons name="add-circle-outline" size={24} color="#FFF" />
          </View>
          <View>
            <Text style={styles.actionTitle}>Add Stock</Text>
            <Text style={styles.actionSubtitle}>Restock liquid bags</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 60, // Top spacing for status bar
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  settingsButton: {
    padding: 8,
    backgroundColor: colors.card,
    borderRadius: 12,
  },
  summaryCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 25,
    marginBottom: 25,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5, // Android shadow
  },
  summaryLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginBottom: 5,
  },
  summaryAmount: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 15,
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    width: '48%',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 10,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 16,
    marginBottom: 15,
    // Soft shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconCircle: {
    width: 50,
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default Dashboard;