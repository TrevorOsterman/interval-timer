import React, {useRef, useEffect} from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Easing,
  Dimensions,
  Image,
} from 'react-native';

const {width, height} = Dimensions.get('window');

export default function Boxer({
  period,
  isRunning,
}: {
  period: 'work' | 'rest';
  isRunning: boolean;
}) {
  const animX = useRef(new Animated.Value(0)).current;
  const animY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const duration = 600; // speed of each hop
    const distanceX = 7; // horizontal movement
    const distanceY = 5; // vertical hop height

    const hop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(animX, {
            toValue: distanceX,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(animY, {
              toValue: -distanceY,
              duration: duration / 2,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
            }),
            Animated.timing(animY, {
              toValue: 0,
              duration: duration / 2,
              easing: Easing.in(Easing.quad),
              useNativeDriver: true,
            }),
          ]),
        ]),
        Animated.parallel([
          Animated.timing(animX, {
            toValue: 0,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(animY, {
              toValue: -distanceY,
              duration: duration / 2,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
            }),
            Animated.timing(animY, {
              toValue: 0,
              duration: duration / 2,
              easing: Easing.in(Easing.quad),
              useNativeDriver: true,
            }),
          ]),
        ]),
        Animated.parallel([
          Animated.timing(animX, {
            toValue: -distanceX,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(animY, {
              toValue: -distanceY,
              duration: duration / 2,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
            }),
            Animated.timing(animY, {
              toValue: 0,
              duration: duration / 2,
              easing: Easing.in(Easing.quad),
              useNativeDriver: true,
            }),
          ]),
        ]),
        Animated.parallel([
          Animated.timing(animX, {
            toValue: 0,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(animY, {
              toValue: -distanceY,
              duration: duration / 2,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
            }),
            Animated.timing(animY, {
              toValue: 0,
              duration: duration / 2,
              easing: Easing.in(Easing.quad),
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]),
    );

    if (period === 'work' && isRunning) {
      hop.start();
    } else {
      hop.stop();
      animX.setValue(0);
      animY.setValue(0);
    }
  }, [animX, animY, period, isRunning]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/boxer.png')}
        style={[
          styles.image,
          {transform: [{translateX: animX}, {translateY: animY}]},
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
});
