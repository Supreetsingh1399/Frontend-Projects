import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Dimensions, ActivityIndicator, SafeAreaView, Touchable, TouchableOpacity } from "react-native";
import { BarChart, PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function Dashboard({ navigation }) {
  const [labels, setLabels] = useState([]);
  const [counts, setCounts] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch todos data for better analytics
        const todosRes = await fetch("https://jsonplaceholder.typicode.com/todos");
        const todosData = await todosRes.json();

        // Count completed vs pending todos per user
        const userStats = {};
        todosData.forEach((todo) => {
          const userId = `User ${todo.userId}`;
          if (!userStats[userId]) {
            userStats[userId] = { completed: 0, pending: 0 };
          }
          if (todo.completed) {
            userStats[userId].completed++;
          } else {
            userStats[userId].pending++;
          }
        });

        const userLabels = Object.keys(userStats);
        const completedCounts = userLabels.map(user => userStats[user].completed);

        setLabels(userLabels);
        setCounts(completedCounts); // For bar chart, show completed todos

        // Pie Chart data - Overall completed vs pending
        const totalCompleted = todosData.filter(todo => todo.completed).length;
        const totalPending = todosData.filter(todo => !todo.completed).length;

        const pie = [
          {
            name: "Completed",
            population: totalCompleted,
            color: "#10B981",
            legendFontColor: "#333",
            legendFontSize: 12,
          },
          {
            name: "Pending",
            population: totalPending,
            color: "#F59E0B",
            legendFontColor: "#333",
            legendFontSize: 12,
          }
        ];

        setPieData(pie);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Chart config
  const chartConfig = {
    backgroundColor: "#ffffff",
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
  };

  // Fixed height for better display
  const barChartHeight = 300;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingVertical: 20,
          paddingBottom: 200
        }}
        showsVerticalScrollIndicator={true}
        bounces={true}
        scrollEnabled={true}
      >
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
          marginTop: 20,
          paddingHorizontal: 20,
        }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              position: 'absolute',
              left: 20,
              backgroundColor: '#ffffff',
              borderWidth: 1,
              borderColor: '#e5e7eb',
              borderRadius: 25,
              width: 45,
              height: 45,
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text style={{
              color: '#374151',
              fontWeight: '600',
              fontSize: 28,
            }}>{'<'}</Text>
          </TouchableOpacity>

          <Text style={{
            fontSize: 22,
            fontWeight: "bold",
            textAlign: "center",
            color: "#1f2937",
          }}>
            Analytics Dashboard
          </Text>
        </View>


        {/* Bar Chart */}
        <View
          style={{
            backgroundColor: "white",
            borderRadius: 20,
            padding: 15,
            marginBottom: 30,
            marginHorizontal: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
            Completed Todos per User
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 15 }}>
            This chart shows how many todos each user has completed out of their total tasks
          </Text>

          {loading ? (
            <View style={{ height: 300, justifyContent: 'center' }}>
              <ActivityIndicator size="large" color="#007AFF" />
            </View>
          ) : (
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
              <BarChart
                data={{
                  labels: labels,
                  datasets: [{ data: counts }],
                }}
                width={Math.max(screenWidth - 40, labels.length * 80)}
                height={barChartHeight}
                chartConfig={chartConfig}
                fromZero
                showBarTops
                withVerticalLabels={true}
                withHorizontalLabels={true}
                yAxisLabel=""
                yAxisSuffix=" tasks"
              />
            </ScrollView>
          )}
        </View>

        {/* Pie Chart */}
        <View
          style={{
            backgroundColor: "white",
            borderRadius: 20,
            padding: 15,
            marginBottom: 30,
            marginHorizontal: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
            Overall Task Completion Status
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 15 }}>
            This shows the overall ratio of completed vs pending tasks across all users
          </Text>

          {loading ? (
            <View style={{ height: 300, justifyContent: 'center' }}>
              <ActivityIndicator size="large" color="#007AFF" />
            </View>
          ) : (
            <View style={{ alignItems: 'center', minHeight: 320 }}>
              <PieChart
                data={pieData}
                width={screenWidth - 60}
                height={240}
                chartConfig={chartConfig}
                accessor={"population"}
                backgroundColor={"transparent"}
                paddingLeft={"15"}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 15, gap: 20 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 12, height: 12, backgroundColor: '#10B981', borderRadius: 6, marginRight: 6 }} />
                  <Text style={{ fontSize: 12, color: '#374151' }}>Completed</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 12, height: 12, backgroundColor: '#F59E0B', borderRadius: 6, marginRight: 6 }} />
                  <Text style={{ fontSize: 12, color: '#374151' }}>Pending</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Statistics Summary */}
        <View
          style={{
            backgroundColor: "white",
            borderRadius: 20,
            padding: 20,
            marginBottom: 30,
            marginHorizontal: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 8 }}>
            Summary Statistics
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 15 }}>
            Key metrics from the JSONPlaceholder todos API
          </Text>

          {!loading && pieData.length > 0 && (
            <View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                <Text style={{ fontSize: 16, color: '#374151' }}>Total Completed:</Text>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#10B981' }}>
                  {pieData[0]?.population || 0}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                <Text style={{ fontSize: 16, color: '#374151' }}>Total Pending:</Text>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#F59E0B' }}>
                  {pieData[1]?.population || 0}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                <Text style={{ fontSize: 16, color: '#374151' }}>Total Users:</Text>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#3B82F6' }}>
                  {labels.length}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 16, color: '#374151' }}>Completion Rate:</Text>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#6366F1' }}>
                  {pieData[0] && pieData[1] ?
                    Math.round((pieData[0].population / (pieData[0].population + pieData[1].population)) * 100) + '%'
                    : '0%'
                  }
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
