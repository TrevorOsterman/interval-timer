import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Image,
  Animated,
  StyleSheet,
  Easing,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const jumpAnim = useRef(new Animated.Value(0)).current;

  // Work interval
  const [workMinutes, setWorkMinutes] = useState('0');
  const [workSeconds, setWorkSeconds] = useState('30');

  // Rest interval
  const [restMinutes, setRestMinutes] = useState('0');
  const [restSeconds, setRestSeconds] = useState('10');

  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isRestPeriod, setIsRestPeriod] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Boxer animation
  useEffect(() => {
    if (isRunning) {
      const hop = Animated.loop(
        Animated.sequence([
          Animated.timing(jumpAnim, {
            toValue: -30,
            duration: 300,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(jumpAnim, {
            toValue: 0,
            duration: 300,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
      );
      hop.start();
      return () => hop.stop();
    } else {
      jumpAnim.setValue(0);
    }
  }, [isRunning]);

  // Timer countdown
  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds(prev => {
          if (prev <= 1) {
            // Switch between work and rest periods
            if (isRestPeriod) {
              // Rest period ended, start work period
              const mins = parseInt(workMinutes) || 0;
              const secs = parseInt(workSeconds) || 0;
              const total = mins * 60 + secs;
              setIsRestPeriod(false);
              return total;
            } else {
              // Work period ended, start rest period
              const mins = parseInt(restMinutes) || 0;
              const secs = parseInt(restSeconds) || 0;
              const total = mins * 60 + secs;
              setIsRestPeriod(true);
              return total;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [
    isRunning,
    totalSeconds,
    isRestPeriod,
    workMinutes,
    workSeconds,
    restMinutes,
    restSeconds,
  ]);

  const handleStart = () => {
    if (!isRunning && totalSeconds === 0) {
      const mins = parseInt(workMinutes) || 0;
      const secs = parseInt(workSeconds) || 0;
      const total = mins * 60 + secs;
      if (total > 0) {
        setTotalSeconds(total);
        setIsRunning(true);
        setIsRestPeriod(false);
      }
    } else if (isRunning) {
      setIsRunning(false);
    } else {
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
    setIsRestPeriod(false);
    setWorkMinutes('0');
    setWorkSeconds('30');
    setRestMinutes('0');
    setRestSeconds('10');
  };

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const textColor = isDarkMode ? '#fff' : '#000';
  const bgColor = isRestPeriod
    ? 'rgba(0, 122, 255, 0.5)'
    : 'rgba(255, 0, 0, 0.5)';

  return (
    <View style={[styles.container, {backgroundColor: bgColor}]}>
      <Text style={[styles.title, {color: textColor}]}>
        {totalSeconds > 0 ? (isRestPeriod ? 'REST' : 'WORK') : 'Interval Timer'}
      </Text>

      <Animated.Image
        source={require('./assets/boxer.png')}
        style={[styles.image, {transform: [{translateY: jumpAnim}]}]}
      />

      {totalSeconds > 0 && (
        <Text style={[styles.timerText, {color: textColor}]}>
          {formatTime(totalSeconds)}
        </Text>
      )}

      {totalSeconds === 0 && (
        <>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: textColor}]}>
              Work Interval
            </Text>
            <View style={styles.inputRow}>
              <View style={styles.inputGroup}>
                <TextInput
                  style={[styles.input, {color: textColor}]}
                  value={workMinutes}
                  onChangeText={setWorkMinutes}
                  keyboardType="numeric"
                  maxLength={3}
                  placeholder="0"
                  placeholderTextColor="#999"
                />
                <Text style={[styles.inputLabel, {color: textColor}]}>
                  Minutes
                </Text>
              </View>
              <View style={styles.inputGroup}>
                <TextInput
                  style={[styles.input, {color: textColor}]}
                  value={workSeconds}
                  onChangeText={setWorkSeconds}
                  keyboardType="numeric"
                  maxLength={2}
                  placeholder="0"
                  placeholderTextColor="#999"
                />
                <Text style={[styles.inputLabel, {color: textColor}]}>
                  Seconds
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: textColor}]}>
              Rest Interval
            </Text>
            <View style={styles.inputRow}>
              <View style={styles.inputGroup}>
                <TextInput
                  style={[styles.input, {color: textColor}]}
                  value={restMinutes}
                  onChangeText={setRestMinutes}
                  keyboardType="numeric"
                  maxLength={3}
                  placeholder="0"
                  placeholderTextColor="#999"
                />
                <Text style={[styles.inputLabel, {color: textColor}]}>
                  Minutes
                </Text>
              </View>
              <View style={styles.inputGroup}>
                <TextInput
                  style={[styles.input, {color: textColor}]}
                  value={restSeconds}
                  onChangeText={setRestSeconds}
                  keyboardType="numeric"
                  maxLength={2}
                  placeholder="0"
                  placeholderTextColor="#999"
                />
                <Text style={[styles.inputLabel, {color: textColor}]}>
                  Seconds
                </Text>
              </View>
            </View>
          </View>
        </>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={handleStart}>
          <Text style={styles.buttonText}>
            {isRunning ? 'Pause' : totalSeconds > 0 ? 'Resume' : 'Start'}
          </Text>
        </TouchableOpacity>

        {totalSeconds > 0 && (
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={handleReset}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(255, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 32,
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 32,
  },
  timerText: {
    fontSize: 64,
    fontWeight: 'bold',
    marginBottom: 32,
    fontVariant: ['tabular-nums'],
  },
  section: {
    marginBottom: 24,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
  },
  inputGroup: {
    alignItems: 'center',
  },
  input: {
    fontSize: 32,
    fontWeight: 'bold',
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 12,
    padding: 16,
    textAlign: 'center',
    width: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
