import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../Styles/NoteContext-Style';

const NoteContext = ({ route, navigation }) => {
  const [note, setNote] = useState({ id: null, content: '' });
  const [isLoading, setIsLoading] = useState(true);
  const { noteId } = route.params;
  const debounceTimer = useRef(null);

  useEffect(() => {
    const loadNote = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem('@notes');
        const notes = storedNotes ? JSON.parse(storedNotes) : [];
        if (noteId) {
          const existingNote = notes.find((n) => n.id === noteId);
          if (existingNote) {
            setNote(existingNote);
          }
        } else {
          setNote({ id: String(Date.now()), content: '' });
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to load note data.');
      } finally {
        setIsLoading(false);
      }
    };

    loadNote();
  }, [noteId]);

  const handleTextChange = (text) => {
    const updatedNote = { ...note, content: text };
    setNote(updatedNote);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      saveNote(updatedNote);
    }, 1000);
  };

  const saveNote = async (noteToSave) => {
    if (noteToSave.content.trim().length === 0) return;

    try {
      const storedNotes = await AsyncStorage.getItem('@notes');
      let notes = storedNotes ? JSON.parse(storedNotes) : [];

      const noteIndex = notes.findIndex((n) => n.id === noteToSave.id);

      if (noteIndex > -1) {
        notes[noteIndex] = noteToSave;
      } else {
        notes.push(noteToSave);
      }

      await AsyncStorage.setItem('@notes', JSON.stringify(notes));
      if (!noteId) {
        navigation.setParams({ noteId: noteToSave.id });
      }
    } catch (error) {
      console.error('Failed to save note', error);
      Alert.alert('Error', 'Could not save the note.');
    }
  };

  if (isLoading) {
    return null;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.textInput}
        multiline
        placeholder="Start writing your note..."
        value={note.content}
        onChangeText={handleTextChange}
        autoFocus={true}
      />
    </View>
  );
};

export default NoteContext;