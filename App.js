
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert
} from 'react-native';

// Import Firebase
import { auth, db } from './firebaseConfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // S'inscrire
  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert('Succès', 'Compte créé avec succès !');
      setScreen('tasks');
      loadTasks();
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  // Se connecter
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert('Succès', 'Connecté avec succès !');
      setScreen('tasks');
      loadTasks();
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  // Déconnexion
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setScreen('login');
      setEmail('');
      setPassword('');
      Alert.alert('Déconnexion', 'Vous êtes déconnecté');
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  // Charger les tâches
  const loadTasks = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'taches'));
      const tasksData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(tasksData);
    } catch (error) {
      console.log('Erreur chargement tâches:', error.message);
    }
  };

  // Ajouter une tâche
  const addTask = async () => {
    if (!newTask.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer une tâche');
      return;
    }

    try {
      await addDoc(collection(db, 'taches'), {
        titre: newTask,
        fait: false,
        createdAt: serverTimestamp(),
        userId: auth.currentUser?.uid || 'anonymous'
      });
      setNewTask('');
      loadTasks();
      Alert.alert('Succès', 'Tâche ajoutée !');
    } catch (error) {
      Alert.alert('Erreur', error.message);
    }
  };

  // Écran de connexion
  if (screen === 'login') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🔐 Connexion</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Se connecter</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => setScreen('register')}
        >
          <Text style={styles.linkText}>Pas de compte ? S'inscrire</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Écran d'inscription
  if (screen === 'register') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>✨ Inscription</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Mot de passe (min. 6 caractères)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>S'inscrire</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => setScreen('login')}
        >
          <Text style={styles.linkText}>Déjà un compte ? Se connecter</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Écran des tâches
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Mes Tâches</Text>

      <View style={styles.addContainer}>
        <TextInput
          style={styles.taskInput}
          placeholder="Nouvelle tâche..."
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskText}>{item.titre}</Text>
            <Text style={styles.taskStatus}>
              {item.fait ? '✅ Terminée' : '⏳ En cours'}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune tâche pour le moment</Text>
        }
      />

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

// STYLES CORRIGÉS (sans erreurs de type)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 30,
    textAlign: 'center'
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    fontSize: 16
  },
  button: {
    backgroundColor: '#4ecdc4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600'
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center'
  },
  linkText: {
    color: '#1a73e8',
    fontSize: 16
  },
  addContainer: {
    flexDirection: 'row',
    marginBottom: 20
  },
  taskInput: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10,
    fontSize: 16
  },
  addButton: {
    backgroundColor: '#00b894',
    width: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  addButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold'
  },
  taskItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#74b9ff'
  },
  taskText: {
    fontSize: 16
  },
  taskStatus: {
    fontSize: 14,
    color: '#636e72',
    marginTop: 5
  },
  emptyText: {
    textAlign: 'center',
    color: '#636e72',
    fontSize: 16,
    marginTop: 50
  },
  logoutButton: {
    backgroundColor: '#ff7675',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20
  },
  logoutText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600'
  }
});

