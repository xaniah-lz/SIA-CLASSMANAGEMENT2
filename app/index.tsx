import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      {/* Label + Input Fields */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Label 1:</Text>
        <TextInput style={styles.input} placeholder="Enter text..." />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Label 2:</Text>
        <TextInput style={styles.input} placeholder="Enter text..." />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Label 3:</Text>
        <TextInput style={styles.input} placeholder="Enter text..." />
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Button title="Button 1" onPress={() => alert('Button 1 pressed!')} />
        <Button title="Button 2" onPress={() => alert('Button 2 pressed!')} />
      </View>

    </View>
  );
}

// -------------------- Styles --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eaf0f6',
    padding: 24,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 16, // increased for taller box
    paddingHorizontal: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    width: '50%',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginRight: 12,
    width: 80,
  },
  input: {
    flex: 1,
    height: 100, // increased height
    borderColor: '#d0d0d0',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: '#fdfdfd',
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 40,
    justifyContent: 'center',
    width: '100%',
    gap: 7,
  },
});
