import { Text, View, StyleSheet, Pressable, Platform, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type NoteProps = {
  title: string;
  content: string;
  date: string;
  onDelete: () => void;
  onEdit: () => void;
};

export default function NoteCard({ title, content, date, onDelete, onEdit }: NoteProps) {
  function confirmDelete() {
    if (Platform.OS === "web") {
      if (window.confirm("Delete this note?")) {
        onDelete();
      }
      return;
    }

    Alert.alert(
      "Delete note?",
      "Are you sure you want to delete this note?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: onDelete
        }
      ]
    );
  }
  return (
    <View style={styles.noteCard}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Edit ${title}`} onPress={onEdit} style={{ gap: 8 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.content}>{content}</Text>
      </Pressable>
      <View style={styles.noteFooter}>
        <Text style={styles.date}>{date}</Text>

        <Pressable accessibilityRole="button" accessibilityLabel={`Delete ${title}`} onPress={confirmDelete}>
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
