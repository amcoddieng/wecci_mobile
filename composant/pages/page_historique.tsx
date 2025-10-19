import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";

export default function Historique() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const transactions = [
    { id: 1, type: "depot", montant: 50000, date: "12 Oct 2025", status: "réussi", operateur: "Sesa Pay" },
    { id: 2, type: "transfert", montant: 10000, date: "10 Oct 2025", status: "réussi", operateur: "Wave" },
    { id: 3, type: "depot", montant: 80000, date: "05 Oct 2025", status: "en attente", operateur: "Sesa Pay" },
    { id: 4, type: "transfert", montant: 20000, date: "02 Oct 2025", status: "échoué", operateur: "Orange Money" },
    { id: 5, type: "depot", montant: 30000, date: "01 Oct 2025", status: "réussi", operateur: "Intouch" },
  ];

  // 🔍 Filtrage dynamique
  const filteredTransactions = transactions.filter(
    (t) =>
      (filterType === "all" || t.type === filterType) &&
      (t.operateur.toLowerCase().includes(search.toLowerCase()) ||
        t.type.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    // <LinearGradient colors={["#eef2ff", "#e0e7ff", "#f9fafb"]} style={{ flex: 1 }}>
      <ScrollView style={style.container} showsVerticalScrollIndicator={false}>
        <Text style={style.titre}>Historique des Transactions</Text>

        {/* 🔍 Barre de recherche */}
        <TextInput
          placeholder="Rechercher par type ou opérateur..."
          value={search}
          onChangeText={setSearch}
          style={style.searchBar}
        />

        {/* 🧩 Filtres */}
        <View style={style.filtersContainer}>
          {["all", "depot", "transfert"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                style.filterButton,
                filterType === type && style.filterButtonActive,
              ]}
              onPress={() => setFilterType(type)}
            >
              <Text
                style={[
                  style.filterText,
                  filterType === type && style.filterTextActive,
                ]}
              >
                {type === "all" ? "Tous" : type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 💳 Liste des transactions */}
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((t) => (
            <View key={t.id} style={style.transactionCard}>
              <View style={style.iconContainer}>
                {t.type === "depot" && (
                  <Ionicons name="arrow-down-circle" size={28} color="#16a34a" />
                )}
                {t.type === "transfert" && (
                  <Ionicons name="swap-horizontal" size={28} color="#2563eb" />
                )}
              </View>

              <View style={style.infoContainer}>
                <Text style={style.transactionType}>
                  {t.type.charAt(0).toUpperCase() + t.type.slice(1)} - {t.operateur}
                </Text>
                <Text style={style.transactionDate}>{t.date}</Text>
              </View>

              <View style={{ alignItems: "flex-end" }}>
                <Text
                  style={[
                    style.montant,
                    {
                      color: t.type === "depot" ? "#16a34a" : "#2563eb",
                    },
                  ]}
                >
                  {t.type === "transfert" ? "-" : "+"}
                  {t.montant.toLocaleString()} FCFA
                </Text>

                <Text
                  style={[
                    style.statusBadge,
                    t.status === "réussi"
                      ? { backgroundColor: "#dcfce7", color: "#166534" }
                      : t.status === "échoué"
                      ? { backgroundColor: "#fee2e2", color: "#991b1b" }
                      : { backgroundColor: "#fef9c3", color: "#92400e" },
                  ]}
                >
                  {t.status}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={style.noResult}>Aucune transaction trouvée 😕</Text>
        )}
      </ScrollView>
    // </LinearGradient>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 20,
    textAlign: "center",
  },
  searchBar: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 15,
    fontSize: 15,
  },
  filtersContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#e0e7ff",
  },
  filterButtonActive: {
    backgroundColor: "#1e3a8a",
  },
  filterText: {
    color: "#1e3a8a",
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#fff",
  },
  transactionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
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
    marginBottom: 4,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
    alignSelf: "flex-start",
  },
  noResult: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#6b7280",
  },
});
