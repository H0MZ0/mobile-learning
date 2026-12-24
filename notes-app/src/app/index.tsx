import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import NoteCard from "../components/NoteCard";
import { useNotes } from "../context/NotesContext";
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView
} from "react-native";


export default function Index() {
  const { notes, deleteNote } = useNotes();
  const [search, setSearch] = useState("");
  const router = useRouter();
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.trim().toLowerCase()) ||
    note.content.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { fontSize: 32, fontWeight: "bold" }]}>
        My Notes
      </Text>

      <Text style={[styles.text, {
        fontSize: 14,
        color: "#aaaaaa"
      }]}>
        {search
          ? `${filteredNotes.length} of ${notes.length} notes`
          : `${notes.length} notes`}
      </Text>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#999999" />

        <TextInput
          style={{ flex: 1, color: "#ffffff", fontSize: 16 }}
          placeholder="Search notes..."
          placeholderTextColor="#999999"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <Pressable accessibilityLabel="Clear search" onPress={() => setSearch("")}>
            <Ionicons
              name="close-circle"
              size={20}
              color="#999999"
            />
          </Pressable>
        )}
      </View>

      {filteredNotes.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons
            name="document-text-outline"
            size={60}
            color="#777777"
          />
          <Text style={{ color: "#aaaaaa", fontSize: 20 }}>
            {search ? "No matching notes" : "No notes yet"}
          </Text>
        </View>
      )}

      {filteredNotes.length > 0 && (
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}
      >
        {filteredNotes.map((note) => (
          <NoteCard
            key={note.id}
            title={note.title}
            content={note.content}
            date={note.date}
            onDelete={() => deleteNote(note.id)}
            onEdit={() => router.push({
              pathname: "/[id]",
              params: { id: String(note.id) }
            })}
          />
        ))}
      </ScrollView>
      )}

      <Pressable
        style={styles.addButton}
        accessibilityLabel="Create note"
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

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
