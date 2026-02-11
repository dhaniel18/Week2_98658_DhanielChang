import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* FOTO PROFIL */}
      <Image source={require("./profile.jpg")} style={styles.profileImage} />

      <Text style={styles.name}>Dhaniel Chang</Text>
      <Text style={styles.text}>NIM: 98658</Text>
      <Text style={styles.text}>Informatika</Text>

      <Text style={styles.subtitle}>Teman Terdekat</Text>

      {/* TEMAN 1 */}
      <View style={styles.friendCard}>
        <Image source={require("./photo1.jpg")} style={styles.friendImage} />
        <Text style={styles.friendName}>Matthew Yuslih</Text>
        <Text style={styles.friendNim}>NIM: 95765</Text>
      </View>

      {/* TEMAN 2 */}
      <View style={styles.friendCard}>
        <Image source={require("./photo2.jpg")} style={styles.friendImage} />
        <Text style={styles.friendName}>Rafi Raditya</Text>
        <Text style={styles.friendNim}>NIM: 95315</Text>
      </View>

      {/* TEMAN 3 */}
      <View style={styles.friendCard}>
        <Image source={require("./photo3.jpg")} style={styles.friendImage} />
        <Text style={styles.friendName}>Albert Alexander</Text>
        <Text style={styles.friendNim}>NIM: 94947</Text>
      </View>

      {/* TEMAN 4 */}
      <View style={styles.friendCard}>
        <Image source={require("./photo4.jpg")} style={styles.friendImage} />
        <Text style={styles.friendName}>Edbert Rendrahadi</Text>
        <Text style={styles.friendNim}>NIM: 94269</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  /* FOTO PROFIL */
  profileImage: {
    width: 160,
    height: 160,
    borderRadius: 16, // 
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#ddd",
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 30,
    marginBottom: 15,
    fontSize: 18,
    fontWeight: "bold",
  },

  /* CARD TEMAN */
  friendCard: {
    alignItems: "center",
    marginBottom: 25,
  },

  /* FOTO TEMAN (KOTAK TUMPUL) */
  friendImage: {
    width: 120,
    height: 120,
    borderRadius: 14, // 👈 KOTAK TUMPUL
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "#ddd",
  },

  friendName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  friendNim: {
    fontSize: 14,
    color: "#555",
  },
});
