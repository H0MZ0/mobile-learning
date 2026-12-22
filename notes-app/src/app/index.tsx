
import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import NoteCard from "../components/NoteCard";
import { useState } from "react";

export default function Index() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Mobile development",
      content: "Learn React Native and Expo",
      date: "22 December",
    },
    {
      id: 2,
      title: "Shopping list",
      content: "Coffee, milk, eggs",
      date: "21 December",
    },
    {
      id: 3,
      title: "Project ideas",
      content: "Build a weather application",
      date: "20 December",
    },
  ]);

  function deleteNote(id: number) {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { fontSize: 32, fontWeight: "bold" }]}>
        My Notes
      </Text>

      <Text style={[styles.text, { fontSize: 14, color: "#aaaaaa" }]}>
        {notes.length} notes
      </Text>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#999999" />

        <TextInput
          style={{ flex: 1, color: "#ffffff", fontSize: 16 }}
          placeholder="Search notes..."
          placeholderTextColor="#999999"
        />
      </View>

      {notes.map((note) => (
        <NoteCard
          key={note.id}
          title={note.title}
          content={note.content}
          date={note.date}
          onDelete={() => deleteNote(note.id)}
        />
      ))}

      <Pressable style={styles.addButton}>
        <Ionicons name="add" size={32} color="#151515" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#151515",
    padding: 20,
  },
  text: {
    color: "#ffffff",
  },
  searchBar: {
    backgroundColor: "#292929",
    width: "100%",
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#F6CF58",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
