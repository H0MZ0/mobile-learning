
import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import NoteCard from "../components/NoteCard";
import { useRouter } from "expo-router";
import { useNotes } from "../context/NotesContext";


export default function Index() {
  const { notes, deleteNote } = useNotes();
  const router = useRouter();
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

      <Pressable
        style={styles.addButton}
        onPress={() => router.push("/create")}
      >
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
