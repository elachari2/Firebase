import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator
} from 'react-native';

const TasksScreen = ({ navigation, tasks, loading, userEmail, onAddTask, onLogout }) => {
  const [newTask, setNewTask] = React.useState('');

  const handleAddTask = () => {
    if (!newTask.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer une tâche');
      return;
    }
    onAddTask(newTask);
    setNewTask('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📝 Mes Tâches</Text>
        <Text style={styles.userEmail}>{userEmail}</Text>
      </View>
      
      <View style={styles.addContainer}>
        <TextInput
          style={styles.taskInput}
          placeholder="Nouvelle tâche..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={handleAddTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      
      {loading ? (
        <ActivityIndicator size="large" color="#3498db" style={styles.loader} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <Text style={styles.taskText}>{item.titre}</Text>
              <Text style={styles.taskStatus}>
                {item.fait ? '✅ Terminée' : '⏳ En cours'}
              </Text>
              {item.createdAt && (
                <Text style={styles.taskDate}>
                  {new Date(item.createdAt.seconds * 1000).toLocaleDateString()}
                </Text>
              )}
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Aucune tâche pour le moment</Text>
              <Text style={styles.emptySubtext}>Ajoutez votre première tâche !</Text>
            </View>
          }
        />
      )}
      
      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ecf0f1'
  },
  header: {
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  userEmail: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5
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
    backgroundColor: '#2ecc71',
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
    borderLeftColor: '#3498db'
  },
  taskText: {
    fontSize: 16,
    marginBottom: 5
  },
  taskStatus: {
    fontSize: 14,
    color: '#7f8c8d'
  },
  taskDate: {
    fontSize: 12,
    color: '#bdc3c7',
    marginTop: 5
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50
  },
  emptyText: {
    fontSize: 18,
    color: '#7f8c8d',
    marginBottom: 10
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bdc3c7'
  },
  loader: {
    marginTop: 50
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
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

export default TasksScreen;