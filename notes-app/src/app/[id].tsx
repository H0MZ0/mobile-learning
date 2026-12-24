import { View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useNotes } from "../context/NotesContext";
import type { Note } from "../context/NotesContext";

export default function EditNote() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { notes } = useNotes();
    const router = useRouter();
    const note = notes.find(note => note.id === Number(id));

    if (!note) {
        return (
            <View style={styles.container}>
                <Pressable accessibilityLabel="Go home" onPress={() => router.replace("/")}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </Pressable>
                <Text style={styles.title}>Note not found</Text>
            </View>
        );
    }

    return <EditForm key={note.id} note={note} />;
}

function EditForm({ note }: { note: Note }) {
    const router = useRouter();
    const { updateNote } = useNotes();
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    function goBack() {
        if (router.canGoBack()) router.back();
        else router.replace("/");
    }

    function saveNote() {
        if (!title.trim()) return;
        updateNote(note.id, title.trim(), content.trim());
        goBack();
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable accessibilityLabel="Go back" onPress={goBack}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </Pressable>
                <Pressable onPress={saveNote} disabled={!title.trim()} accessibilityRole="button">
                    <Text style={[styles.save, !title.trim() && { opacity: 0.4 }]}>Save</Text>
                </Pressable>
            </View>
            <TextInput style={styles.title} value={title} onChangeText={setTitle}
                placeholder="Title" placeholderTextColor="#777777" />
            <Text style={styles.date}>{note.date}</Text>
            <TextInput style={styles.content} value={content} onChangeText={setContent}
                placeholder="Write your note here..." placeholderTextColor="#888888" multiline />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#151515",
        padding: 20,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    save: {
        color: "#F6CF58",
        fontSize: 18,
    },

    title: {
        color: "white",
        fontSize: 32,
        fontWeight: "bold",
        marginTop: 20,
    },

    date: { color: "#888888", fontSize: 14, marginTop: 12 },
    content: {
        color: "white",
        fontSize: 18,
        marginTop: 20,
        flex: 1,
        textAlignVertical: "top",
    },
});
