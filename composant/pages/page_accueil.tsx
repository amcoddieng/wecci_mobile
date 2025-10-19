import { ScrollView, View } from "react-native";
import Plan1 from "./accueil/plan1";
import PlanHistorique1 from "./accueil/plan_historique1";

export default function page_accueil(){
    return(
        <View style={{flex:1}}>
            <Plan1></Plan1>
            <ScrollView>
            <PlanHistorique1></PlanHistorique1>
            </ScrollView>
        </View>
    )
}                 