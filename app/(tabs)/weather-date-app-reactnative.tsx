import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';

export default function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  const [weather, setWeather] = useState({
    temperature: '--',
    humidity: '--',
    wind: '--',
  });

  const [loading, setLoading] = useState(true);

  // Realtime Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Weather API
  useEffect(() => {
    fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=14.07&longitude=120.63&current=temperature_2m,relative_humidity_2m,wind_speed_10m'
    )
      .then((response) => response.json())
      .then((data) => {
        setWeather({
          temperature: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          wind: data.current.wind_speed_10m,
        });

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const timeString = currentTime.toLocaleTimeString('en-US', {
    hour12: true,
  });

  const dateString = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Location */}
        <View style={styles.locationBadge}>
          <Text style={styles.locationText}>
            📍 NASUGBU BATANGAS, PH
          </Text>
        </View>

        {/* Time Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            🕒 CURRENT TIME
          </Text>

          <Text style={styles.timeText}>
            {timeString}
          </Text>

          <Text style={styles.dateText}>
            📅 {dateString}
          </Text>
        </View>

        {/* Weather Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            🌤 WEATHER UPDATES
          </Text>

          {loading ? (
            <ActivityIndicator size="large" color="#D4AF37" />
          ) : (
            <>
              <Text style={styles.tempText}>
                {weather.temperature}°C
              </Text>

              <Text style={styles.weatherText}>
                Live Weather Data
              </Text>

              <View style={styles.weatherInfo}>
                <View style={styles.infoBox}>
                  <Text style={styles.infoLabel}>
                    HUMIDITY
                  </Text>

                  <Text style={styles.infoValue}>
                    {weather.humidity}%
                  </Text>
                </View>

                <View style={styles.separator} />

                <View style={styles.infoBox}>
                  <Text style={styles.infoLabel}>
                    WIND
                  </Text>

                  <Text style={styles.infoValue}>
                    {weather.wind} km/h
                  </Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Bottom Card */}
        <View style={styles.bottomCard}>
          <Text style={styles.sectionTitle}>
            ⚛ REACT NATIVE
          </Text>

          <Text style={styles.nameText}>
            SIR MAGS
          </Text>
        </View>

        <Text style={styles.footer}>
          ⚛ REACT NATIVE • LIVE MONITORS
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A0E17',
  },

  content: {
    alignItems: 'center',
    paddingTop: 35,
    paddingBottom: 40,
  },

  locationBadge: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 25,
  },

  locationText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  card: {
    width: '88%',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
  },

  bottomCard: {
    width: '88%',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },

  sectionTitle: {
    color: '#D4AF37',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
    marginBottom: 15,
  },

  timeText: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    marginBottom: 10,
  },

  dateText: {
    color: '#FFFFFF',
    fontSize: 15,
  },

  tempText: {
    color: '#FFFFFF',
    fontSize: 64,
    fontWeight: '900',
  },

  weatherText: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 20,
  },

  weatherInfo: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 14,
    paddingVertical: 15,
  },

  infoBox: {
    flex: 1,
    alignItems: 'center',
  },

  separator: {
    width: 1,
    backgroundColor: '#A3A3A3',
  },

  infoLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  infoValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },

  nameText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
  },

  footer: {
    color: '#FFFFFF',
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 5,
  },
});
