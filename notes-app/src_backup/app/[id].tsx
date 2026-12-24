import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useNotes } from "../context/NotesContext";

export default function EditNote() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { notes, updateNote } = useNotes();

    const note = notes.find(note => note.id === Number(id));

    if (!note) {
        return <Text>Note not found</Text>;
    }

    return (
        <View style={{
            flex: 1,
            backgroundColor: "#151515",
            padding: 20
        }}>
            <Text style={{ color: "white", fontSize: 32 }}>
                {note.title}
            </Text>

            <Text style={{ color: "#aaaaaa", fontSize: 18 }}>
                {note.content}
            </Text>

            <Text style={{ color: "#888888", fontSize: 14 }}>
                {note.date}
            </Text>
        </View>
    );
}