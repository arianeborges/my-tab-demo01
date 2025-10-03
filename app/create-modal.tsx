import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CreateModal() {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <TouchableOpacity
          accessibilityLabel="Close"
          onPress={() => router.back()}
          style={styles.closeBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>Create</Text>
        {/* put your form / actions here */}
        <Text style={{ fontSize: 16, marginTop: 12 }}>
          This is a modal opened by the FAB.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Platform.select({ ios: "transparent", android: "#00000055" }),
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "90%",
    maxWidth: 420,
    borderRadius: 20,
    backgroundColor: "#fff",
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  closeBtn: { position: "absolute", right: 12, top: 12 },
  title: { fontSize: 20, fontWeight: "700", textAlign: "center" },
});