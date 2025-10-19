import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from "react-native";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  Building2,
  CreditCard,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
} from "lucide-react-native";

export default function Profile() {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity>
            <ArrowLeft size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AD</Text>
          </View>
          <View>
            <Text style={styles.userName}>Amadou Diallo</Text>
            <Text style={styles.userEmail}>amadou.diallo@exemple.sn</Text>
          </View>
        </View>
      </View>

      {/* CONTENU */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Section: Infos du compte */}
        <Section title="Informations du compte">
          <ProfileItem icon={<User size={20} color="#2563EB" />} label="Nom complet" value="Amadou Diallo" />
          <ProfileItem icon={<Phone size={20} color="#16A34A" />} label="Téléphone" value="+221 77 123 45 67" />
          <ProfileItem icon={<Mail size={20} color="#9333EA" />} label="Email" value="amadou.diallo@exemple.sn" />
          <ProfileItem icon={<Building2 size={20} color="#EA580C" />} label="Université" value="UCAD" />
        </Section>

        {/* Section: Comptes liés */}
        <Section title="Comptes liés">
          <LinkedItem name="Wave" phone="77 123 45 67" color="#2563EB" verified />
          <LinkedItem name="Orange Money" phone="77 123 45 67" color="#EA580C" verified />
          <LinkedItem name="Sésa Pay" phone="Non lié" color="#9333EA" verified={false} />
        </Section>

        {/* Section: Paramètres */}
        <Section title="Paramètres">
          <SettingItem
            icon={<Bell size={20} color="#EAB308" />}
            title="Notifications"
            subtitle="Activer les alertes"
            right={<Switch value={notifications} onValueChange={setNotifications} />}
          />
          <SettingItem
            icon={<Shield size={20} color="#DC2626" />}
            title="Sécurité"
            subtitle="Code PIN et biométrie"
            right={<ChevronRight size={20} color="#9CA3AF" />}
          />
          <SettingItem
            icon={<HelpCircle size={20} color="#2563EB" />}
            title="Aide et support"
            subtitle="FAQ et contact"
            right={<ChevronRight size={20} color="#9CA3AF" />}
          />
        </Section>

        {/* Bouton déconnexion */}
        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={18} color="#DC2626" />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/* === SOUS-COMPOSANTS === */

const Section: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <View style={{ marginBottom: 24 }}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.card}>{children}</View>
  </View>
);

type ProfileItemProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

const ProfileItem: React.FC<ProfileItemProps> = ({ icon, label, value }) => (
  <View style={styles.item}>
    <View style={styles.iconContainer}>{icon}</View>
    <View style={{ flex: 1 }}>
      <Text style={styles.itemLabel}>{label}</Text>
      <Text style={styles.itemValue}>{value}</Text>
    </View>
    <ChevronRight size={20} color="#9CA3AF" />
  </View>
);

type LinkedItemProps = {
  name: string;
  phone: string;
  color: string;
  verified?: boolean;
};

const LinkedItem: React.FC<LinkedItemProps> = ({ name, phone, color, verified }) => (
  <View style={styles.item}>
    <View style={[styles.iconCircle, { backgroundColor: color }]}>
      <CreditCard size={18} color="#fff" />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.itemValue}>{name}</Text>
      <Text style={styles.itemLabel}>{phone}</Text>
    </View>
    {verified ? (
      <Text style={styles.verified}>Vérifié</Text>
    ) : (
      <TouchableOpacity>
        <Text style={styles.linked}>Lier</Text>
      </TouchableOpacity>
    )}
  </View>
);

type SettingItemProps = {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
};

const SettingItem: React.FC<SettingItemProps> = ({ icon, title, subtitle, right }) => (
  <View style={styles.item}>
    <View style={styles.iconContainer}>{icon}</View>
    <View style={{ flex: 1 }}>
      <Text style={styles.itemValue}>{title}</Text>
      <Text style={styles.itemLabel}>{subtitle}</Text>
    </View>
    {right}
  </View>
);

/* === STYLES === */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    backgroundColor: "#2563EB",
    padding: 20,
    paddingTop: 50,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    flex: 1,
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#ffffff30",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  userName: { color: "#fff", fontSize: 16, fontWeight: "600" },
  userEmail: { color: "#BFDBFE", fontSize: 13 },
  content: { padding: 20 },
  sectionTitle: {
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 2,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  iconContainer: {
    borderRadius: 999,
    padding: 8,
    marginRight: 12,
    backgroundColor: "#F3F4F6",
  },
  iconCircle: {
    borderRadius: 999,
    padding: 8,
    marginRight: 12,
  },
  itemLabel: {
    color: "#6B7280",
    fontSize: 13,
  },
  itemValue: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "500",
  },
  verified: { color: "#16A34A", fontSize: 13 },
  linked: { color: "#2563EB", fontSize: 13, fontWeight: "500" },
  logoutButton: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#FCA5A5",
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
  },
  logoutText: {
    color: "#DC2626",
    marginLeft: 6,
    fontWeight: "600",
  },
});
