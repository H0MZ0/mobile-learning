import {
    View,
    Text,
    Pressable,
    StyleSheet,
    TextInput
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useNotes } from "../context/NotesContext";


export default function CreateNote() {
    const router = useRouter();
    const { addNote } = useNotes();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    function saveNote() {
        if (title.trim() === "") {
            return;
        }

        addNote(title.trim(), content.trim());

        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/");
        }
    }
    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Pressable
                    onPress={() => {
                        if (router.canGoBack()) {
                            router.back();
                        } else {
                            router.replace("/");
                        }
                    }}
                >
                    <Ionicons name="arrow-back" size={24} color="white" />
                </Pressable>

                <Pressable onPress={saveNote}>
                    <Text style={styles.save}>Save</Text>
                </Pressable>
            </View>

            <TextInput
                placeholder="Title"
                placeholderTextColor="#777777"
                style={styles.title}
                value={title}
                onChangeText={setTitle}
            />

            <TextInput
                placeholder="Write your note here..."
                placeholderTextColor="#888888"
                multiline={true}
                style={styles.content}
                value={content}
                onChangeText={setContent}
            />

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

    content: {
        color: "white",
        fontSize: 18,
        marginTop: 20,
        flex: 1,
        textAlignVertical: "top",
    },
});