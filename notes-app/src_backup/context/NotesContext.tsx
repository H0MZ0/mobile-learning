import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type NotesContextType = {
    notes: Note[];
    addNote: (title: string, content: string) => void;
    deleteNote: (id: number) => void;
    updateNote: (id: number, title: string, content: string) => void;
};

type Note = {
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
    useEffect(() => {
        loadNotes();
    }, []);

    useEffect(() => {
        if (isLoaded) {
            saveNotes();
        }
    }, [notes, isLoaded]);

    async function loadNotes() {
        try {
            const savedNotes = await AsyncStorage.getItem("notes");

            if (savedNotes !== null) {
                setNotes(JSON.parse(savedNotes));
            }

            setIsLoaded(true);
        } catch (error) {
            console.log("Error loading notes:", error);
        }
    }

    async function saveNotes() {
        try {
            await AsyncStorage.setItem(
                "notes",
                JSON.stringify(notes)
            );
        } catch (error) {
            console.log("Error saving notes:", error);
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
        return null;
    }

    return (
        <NotesContext.Provider value={{ notes, addNote, deleteNote, updateNote }}>
            {children}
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