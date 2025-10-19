import { StyleSheet } from "react-native";

export const styleplan = StyleSheet.create({
  plan_profil: {
    // flex: 1,
    backgroundColor: "#f5f6fa",
    alignItems: "center",
    paddingTop: 30,
  },

  wecci: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#09184d",
    marginBottom: 25,
    letterSpacing: 2,
  },

  plan: {
    width: "90%",
    backgroundColor: "#09184d",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  plan_1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  plan_11: {
    // flex: 1,
  },

  plan_text1: {
    color: "#dbeafe",
    fontSize: 16,
  },

  plan_text2: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 4,
  },

  plan_12: {
    justifyContent: "center",
    alignItems: "center",
  },

  soldeContainer: {
    width: "90%",
    backgroundColor: "#ffffff",
    borderRadius: 15,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  soldeLabel: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 8,
  },

  montant: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#09184d",
    marginBottom: 20,
  },

  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  btnRecharger: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e5e7eb",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    // flex: 1,
    justifyContent: "center",
    marginRight: 8,
  },

  btnRechargerText: {
    color: "#09184d",
    fontWeight: "600",
    marginLeft: 6,
  },

  btnTransferer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#09184d",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    // flex: 1,
    justifyContent: "center",
    marginLeft: 8,
  },

  btnTransfererText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
});
