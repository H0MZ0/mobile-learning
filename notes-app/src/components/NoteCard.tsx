
import { Text, View, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type NoteProps = {
  title: string;
  content: string;
  date: string;
onDelete: () => void;
};

export default function NoteCard({ title, content, date, onDelete }: NoteProps) {
  return (
    <View style={styles.noteCard}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.content}>{content}</Text>

      <View style={styles.noteFooter}>
        <Text style={styles.date}>{date}</Text>

        <Pressable onPress={onDelete}>
          <Ionicons name="trash-outline" size={20} color="#888888" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  noteCard: {
    backgroundColor: "#252525",
    width: "100%",
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  title: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    color: "#aaaaaa",
    fontSize: 14,
  },
  date: {
    color: "#888888",
    fontSize: 12,
  },
  noteFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
});
