import { ScrollView, View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet } from "react-native";

export default function PlanHistorique1() {
  const transactions = [
    { id: 1, type: "depot", montant: 50000, date: "12 Oct 2025" },
    { id: 2, type: "retrait", montant: 20000, date: "10 Oct 2025" },
    { id: 3, type: "transfert", montant: 10000, date: "05 Oct 2025" },
    
    { id: 4, type: "depot", montant: 50000, date: "12 Oct 2025" },
    { id: 5, type: "retrait", montant: 20000, date: "10 Oct 2025" },
    { id: 6, type: "transfert", montant: 10000, date: "05 Oct 2025" },
    
    { id: 7, type: "depot", montant: 50000, date: "12 Oct 2025" },
    { id: 8, type: "retrait", montant: 20000, date: "10 Oct 2025" },
    { id: 9, type: "transfert", montant: 10000, date: "05 Oct 2025" },
    
    { id: 10, type: "depot", montant: 50000, date: "12 Oct 2025" },
    { id: 11, type: "retrait", montant: 20000, date: "10 Oct 2025" },
    { id: 12, type: "transfert", montant: 10000, date: "05 Oct 2025" },
    
    { id: 13, type: "depot", montant: 50000, date: "12 Oct 2025" },
    { id: 14, type: "retrait", montant: 20000, date: "10 Oct 2025" },
    { id: 15, type: "transfert", montant: 10000, date: "05 Oct 2025" },
    
    { id: 16, type: "depot", montant: 50000, date: "12 Oct 2025" },
    { id: 17, type: "retrait", montant: 20000, date: "10 Oct 2025" },
    { id: 18, type: "transfert", montant: 10000, date: "05 Oct 2025" },  ];

  return (
    // <View>
    <ScrollView style={styleHistorique.container} showsVerticalScrollIndicator={false}>
      <Text style={styleHistorique.titre}>Transactions Recent</Text>

      {transactions.map((t) => (
        <View key={t.id} style={styleHistorique.transactionCard}>
          <View style={styleHistorique.iconContainer}>
            {t.type === "depot" && <Ionicons name="arrow-down-circle" size={28} color="#16a34a" />}
            {t.type === "retrait" && <Ionicons name="arrow-up-circle" size={28} color="#dc2626" />}
            {t.type === "transfert" && <Ionicons name="swap-horizontal" size={28} color="#2563eb" />}
          </View>

          <View style={styleHistorique.infoContainer}>
            <Text style={styleHistorique.transactionType}>
              {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
            </Text>
            <Text style={styleHistorique.transactionDate}>{t.date}</Text>
          </View>

          <Text
            style={[
              styleHistorique.montant,
              {
                color:
                  t.type === "depot"
                    ? "#16a34a"
                    : t.type === "retrait"
                    ? "#dc2626"
                    : "#2563eb",
              },
            ]}
          >
            {t.type === "retrait" ? "-" : "+"}
            {t.montant.toLocaleString()} FCFA
          </Text>
        </View>
      ))}
    </ScrollView>
    // {/* </View> */}
  );
}



 const styleHistorique = StyleSheet.create({
  container: {
    flex: 1,
    // paddingBottom:200,
    marginTop:1,
    backgroundColor: "#f9fafb",
    padding: 20,
    // paddingBottom:500
  },

  titre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#09184d",
    marginBottom: 20,
    textAlign: "center",
  },

  transactionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 22,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },

  iconContainer: {
    marginRight: 15,
  },

  infoContainer: {
    flex: 1,
  },

  transactionType: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  transactionDate: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 2,
  },

  montant: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
