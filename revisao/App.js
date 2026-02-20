import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <Image 
        source={require('./assets/dog.png')} 
        style={styles.image}
      />

      <Text style={styles.text}>
        Dog 🐾
      </Text>

      <Image 
        source={require('./assets/image.png')} 
        style={styles.image}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // importante!
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  text: {
    fontSize: 24,
    fontWeight: 'bold',
  }
});