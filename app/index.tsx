import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const SERVER_URL = "https://zorrilla-class-manager-server.vercel.app/users"



export default function App() {
  const [lastName, setLastName] = useState(``);
  const [firstName, setFirstName] = useState(``);
  const [section, setSection] = useState(``);
  const [status, setStatus] = useState(``);
  const [message,setMessage] = useState(``);


const handlePresent = async() => {
  setMessage("Present");
  try {
    const response = await fetch (SERVER_URL,{
      method : "POST",
      headers : {
        "Content-Type" : "application/json",
      },
      body: JSON.stringify({
        lastName : lastName,
        firstName : firstName,
        section : section,
        status : "Present",
      }),
    });
    if (!response.ok) {
      throw new Error ("Server not responding");
    }

    const result = await response.json();
    setMessage("Attendance is Submitted");
    setFirstName("");
    setLastName("");
    setSection("");



  }
  catch(error){
    console.error(error);
    setMessage(`Server Error or Connection Failed`)
  }

};


const handleAbsent = async() => {
  setMessage("Absent");
  try {
    const response = await fetch (SERVER_URL,{
      method : "POST",
      headers : {
        "Content-Type" : "application/json",
      },
      body: JSON.stringify({
        lastName : lastName,
        firstName : firstName,
        section : section,
        status : "Absent",
      }),
    });
    if (!response.ok) {
      throw new Error ("Server not responding");
    }

    const result = await response.json();
    setMessage("Attendance is Submitted");
    setFirstName("");
    setLastName("");
    setSection("");
    


  }
  catch(error){
    console.error(error);
    setMessage(`Server Error or Connection Failed`)
  }

};



  return (
      <View style={styles.container}>
      
    {/* Label + Input Fields */}
    <View style={styles.inputGroup}>
      <Text style={styles.label}>Lastname:</Text>
      <TextInput 
        value={lastName}
        onChangeText={setLastName}
        style={styles.input} 
        placeholder="Enter text..." 
      />
    </View>

    <View style={styles.inputGroup}>
      <Text style={styles.label}>Firstname:</Text>
      <TextInput 
        value={firstName}
        onChangeText={setFirstName}
        style={styles.input} 
        placeholder="Enter text..." 
      />
    </View>

    <View style={styles.inputGroup}>
      <Text style={styles.label}>Section:</Text>
      <TextInput 
        value={section}
        onChangeText={setSection}
        style={styles.input} 
        placeholder="Enter text..." 
      />
    </View>

    <Text>
      {message}
    </Text>

    {/* Buttons */}
    <View style={styles.buttonContainer}>
      <TouchableOpacity onPress={handlePresent} style={styles.presentButton}>
        <Text style={styles.buttonText}>Present</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleAbsent} style={styles.absentButton}>
        <Text style={styles.buttonText}>Absent</Text>
      </TouchableOpacity>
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
    width: '100%', // gawing full width
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    height: 44, // sakto lang taas ng text box
    borderColor: '#d0d0d0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    width: '100%', // sakto sa screen width
  },
  presentButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8, // maliit na agwat sa gitna
  },
  absentButton: {
    flex: 1,
    backgroundColor: '#F44336',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 8,
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});
