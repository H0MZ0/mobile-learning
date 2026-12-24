import { createContext, useContext, useState, useEffect } from "react";
import { ActivityIndicator, View, Text, Pressable } from "react-native";
import type { ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type NotesContextType = {
    notes: Note[];
    addNote: (title: string, content: string) => void;
    deleteNote: (id: number) => void;
    updateNote: (id: number, title: string, content: string) => void;
};

export type Note = {
    id: number;
    title: string;
    content: string;
    date: string;
};

const NotesContext = createContext<NotesContextType | undefined>(
    undefined
);

export function NotesProvider({ children }: { children: ReactNode }) {
    const [notes, setNotes] = useState<Note[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadError, setLoadError] = useState(false);
    const [saveError, setSaveError] = useState(false);
    useEffect(() => {
        loadNotes();
    }, []);

    useEffect(() => {
        if (isLoaded) {
            saveNotes();
        }
    }, [notes, isLoaded]);

    async function loadNotes() {
        setLoadError(false);
        try {
            const savedNotes = await AsyncStorage.getItem("notes");

            if (savedNotes !== null) {
                const parsed = JSON.parse(savedNotes);
                if (!Array.isArray(parsed) || !parsed.every(note => note && typeof note.id === "number" && typeof note.title === "string" && typeof note.content === "string" && typeof note.date === "string")) {
                    throw new Error("Invalid stored notes");
                }
                setNotes(parsed);
            }

            setIsLoaded(true);
        } catch (error) {
            console.log("Error loading notes:", error);
            setLoadError(true);
        }
    }

    async function saveNotes() {
        try {
            await AsyncStorage.setItem(
                "notes",
                JSON.stringify(notes)
            );
            setSaveError(false);
        } catch (error) {
            console.log("Error saving notes:", error);
            setSaveError(true);
        }
    }

    function addNote(title: string, content: string) {
        const newNote: Note = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
        };

        setNotes(prevNotes => [...prevNotes, newNote]);
    }

    function deleteNote(id: number) {
        setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    }

    function updateNote(id: number, title: string, content: string) {
        setNotes(prevNotes =>
            prevNotes.map(note =>
                note.id === id
                    ? { ...note, title, content }
                    : note
            )
        );
    }

    if (!isLoaded) {
        return (
            <View style={{ flex: 1, backgroundColor: "#151515", justifyContent: "center", alignItems: "center", padding: 20 }}>
                {loadError ? (
                    <>
                        <Text style={{ color: "white", marginBottom: 16 }}>Could not load notes. Your saved data has not been overwritten.</Text>
                        <Pressable onPress={loadNotes}><Text style={{ color: "#F6CF58" }}>Retry</Text></Pressable>
                    </>
                ) : <ActivityIndicator color="#F6CF58" />}
            </View>
        );
    }

    return (
        <NotesContext.Provider value={{ notes, addNote, deleteNote, updateNote }}>
            {children}
            {saveError && (
                <Pressable onPress={saveNotes} style={{ backgroundColor: "#252525", padding: 12 }}>
                    <Text style={{ color: "#F6CF58" }}>Could not save notes. Tap to retry.</Text>
                </Pressable>
            )}
        </NotesContext.Provider>
    );
}

export function useNotes() {
    const context = useContext(NotesContext);

    if (!context) {
        throw new Error("useNotes must be used inside NotesProvider");
    }

    return context;
}
