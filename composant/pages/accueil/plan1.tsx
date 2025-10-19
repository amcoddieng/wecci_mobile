import { Text, View, TouchableOpacity } from "react-native";
import { styleplan } from "../../styles/plan1";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { MaterialIcons } from "@expo/vector-icons";

export default function Plan1() {
  return (
    <View style={styleplan.plan_profil}>
      {/* Logo */}
      <Text style={styleplan.wecci}>WECCI</Text>

      {/* Profil */}
      <View style={styleplan.plan}>
        <View style={styleplan.plan_1}>
          <View style={styleplan.plan_11}>
            <Text style={styleplan.plan_text1}>Bienvenue</Text>
            <Text style={styleplan.plan_text2}>Amadou Dieng</Text>
          </View>
          <View style={styleplan.plan_12}>
            <FontAwesome name="user-circle-o" size={50} color="#ffffff" />
          </View>
        </View>
      </View>

      {/* Solde */}
      <View style={styleplan.soldeContainer}>
        <Text style={styleplan.soldeLabel}>Solde</Text>
        <Text style={styleplan.montant}>600.000 FCFA</Text>

        {/* Boutons */}
        <View style={styleplan.actionContainer}>
          <TouchableOpacity style={styleplan.btnRecharger}>
            <MaterialIcons name="add-circle-outline" size={20} color="#09184d" />
            <Text style={styleplan.btnRechargerText}>Recharger</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styleplan.btnTransferer}>
            <MaterialIcons name="swap-horiz" size={20} color="#fff" />
            <Text style={styleplan.btnTransfererText}>Transférer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
