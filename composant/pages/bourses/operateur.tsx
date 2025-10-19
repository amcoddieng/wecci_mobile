import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const operateur = [
  { id: 1, nom: "Sesa Pay", logo: "sesapay.png" },
  { id: 2, nom: "Orange Money", logo: "orangemoney.png" },
  { id: 3, nom: "Wave", logo: "wave.png" },
  { id: 4, nom: "Free Money", logo: "yas.png" },
  { id: 5, nom: "Proxi-cash", logo: "proxicash.png" },
  { id: 6, nom: "Ria", logo: "ria.png" },
  { id: 7, nom: "Ecobank", logo: "ecobank.png" },
  { id: 8, nom: "Intouch", logo: "intouch.png" },
];

const images: Record<string, any> = {
  "sesapay.png": require("../../../assets/sesapay.png"),
  "orangemoney.png": require("../../../assets/orangemoney.png"),
  "wave.png": require("../../../assets/wave.png"),
  "yas.png": require("../../../assets/yas.png"),
  "proxicash.png": require("../../../assets/proxicash.png"),
  "ria.png": require("../../../assets/ria.png"),
  "ecobank.png": require("../../../assets/ecobank.png"),
  "intouch.png": require("../../../assets/intouch.png"),
};

export default function Operateur() {
  return (
    <ScrollView contentContainerStyle={styles.containerOperateur}>
      {operateur.map((t) => (
        <TouchableOpacity
          key={t.id}
          style={styles.operateur}
          activeOpacity={0.7} // ✅ effet visuel au clic
          onPress={() => console.log(`Tu as sélectionné ${t.nom}`)} // 👈 action
        >
          <View style={styles.imageContainer}>
            <Image
              style={styles.imageoperateur}
              source={images[t.logo]}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.nom}>{t.nom}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerOperateur: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingVertical: 20,
    backgroundColor: "#f9fafb",
  },

  operateur: {
    width: 100,
    height: 120,
    margin: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: 8,
  },

  imageoperateur: {
    width: "100%",
    height: "100%",
  },

  nom: {
    fontSize: 13,
    fontWeight: "600",
    color: "#09184d",
    textAlign: "center",
  },
});
