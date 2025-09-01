import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DashboardScreen({ navigation, setToken }) {
  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    setToken(null);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc'}}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Header with Logout */}
      <View style={{
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 38,
      }}>
        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#111827',
        }}>Dashboard</Text>

        <TouchableOpacity
          onPress={handleLogout}
          style={{
            backgroundColor: '#fee2e2',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#fecaca',
          }}
        >
          <Text style={{
            color: '#dc2626',
            fontWeight: '600',
            fontSize: 14,
          }}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={{
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingBottom: 100,
      }}>
        {/* Welcome Card */}
        <View style={{
          backgroundColor: '#667eea',
          borderRadius: 24,
          padding: 32,
          marginBottom: 40,
          shadowColor: '#667eea',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 16,
          elevation: 10,
          alignItems: 'center',
        }}>
          <Text style={{ fontSize: 64, marginBottom: 16 }}>🎉</Text>
          <Text style={{
            color: 'white',
            fontSize: 28,
            fontWeight: 'bold',
            marginBottom: 12,
            textAlign: 'center',
          }}>Welcome to Dashboard!</Text>
          <Text style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: 16,
            lineHeight: 22,
            textAlign: 'center',
          }}>You've successfully logged in. Ready to explore your data insights?</Text>
        </View>

        {/* Analytics Button */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Analytics")}
          style={{
            backgroundColor: 'white',
            borderRadius: 20,
            padding: 24,
            shadowColor: '#8b5cf6',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
            elevation: 8,
            borderWidth: 2,
            borderColor: '#e5e7eb',
            alignItems: 'center',
          }}
        >
          <View style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: '#8b5cf6',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}>
            <Text style={{ fontSize: 28 }}>📊</Text>
          </View>
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 8,
          }}>View Analytics</Text>
          <Text style={{
            fontSize: 14,
            color: '#6b7280',
            textAlign: 'center',
            lineHeight: 20,
          }}>Explore detailed charts and insights about your data</Text>

          <View style={{
            marginTop: 16,
            paddingHorizontal: 20,
            paddingVertical: 8,
            backgroundColor: '#8b5cf6',
            borderRadius: 12,
          }}>
            <Text style={{
              color: 'white',
              fontWeight: '600',
              fontSize: 14,
            }}>Open Analytics →</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
