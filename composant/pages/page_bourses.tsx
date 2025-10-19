import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Plan1 from "./accueil/plan1";
import PlanHistorique1 from "./accueil/plan_historique1";
import { styleplan } from "../styles/plan1";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import Operateur from "./bourses/operateur";

export default function Bourses (){
    return(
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
      <Operateur></Operateur>

    </View>
    )
}                 