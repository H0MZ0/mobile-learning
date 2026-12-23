import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type NotesContextType = {
    notes: Note[];
    addNote: (title: string, content: string) => void;
    deleteNote: (id: number) => void;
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

    useEffect(() => {
        loadNotes();
    }, []);

    async function loadNotes() {
        try {
            const savedNotes = await AsyncStorage.getItem("notes");

            if (savedNotes !== null) {
                setNotes(JSON.parse(savedNotes));
            }
        } catch (error) {
            console.log("Error loading notes:", error);
        }
    }
    function addNote(title: string, content: string) {
        const newNote: Note = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString(),
        };

        setNotes(prevNotes => [...prevNotes, newNote]);
    }

    function deleteNote(id: number) {
        setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    }

    return (
        <NotesContext.Provider value={{ notes, addNote, deleteNote }}>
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