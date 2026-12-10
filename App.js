import React, { useState } from 'react';
import { I18nManager, SafeAreaView, ScrollView, Text, TouchableOpacity, View, StyleSheet, Alert } from 'react-native';

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

// TODO: החלף שמות, מחירים ותכונות בפרטים האמיתיים שלך
const PLANS = [
  { id: 'basic', name: 'בסיסית', price: '₪29', period: 'לחודש',
    features: ['גישה לכל התכונות הבסיסיות', 'תמיכה במייל', 'עד 3 פרויקטים'] },
  { id: 'pro', name: 'פרו', price: '₪79', period: 'לחודש', popular: true,
    features: ['כל מה שבבסיסית', 'פרויקטים ללא הגבלה', 'תמיכה מהירה בעדיפות', 'דוחות מתקדמים'] },
];

export default function App() {
  const [selected, setSelected] = useState('pro');
  const plan = PLANS.find(p => p.id === selected);

  // TODO: חבר כאן את שירות התשלום (Stripe / RevenueCat / אחר)
  const pay = () => Alert.alert('תשלום', `בחרת בתוכנית ${plan.name} – ${plan.price} ${plan.period}`);

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.container}>
        <Text style={s.title}>בחר תוכנית</Text>
        <Text style={s.sub}>אפשר לשדרג או לבטל בכל רגע</Text>
        {PLANS.map(p => (
          <TouchableOpacity key={p.id} onPress={() => setSelected(p.id)} activeOpacity={0.8}
            style={[s.card, selected === p.id && s.cardOn]}>
            {p.popular && <Text style={s.badge}>הכי פופולרי</Text>}
            <View style={s.row}>
              <Text style={s.name}>{p.name}</Text>
              <Text style={s.price}>{p.price}<Text style={s.period}> {p.period}</Text></Text>
            </View>
            {p.features.map(f => <Text key={f} style={s.feat}>✓ {f}</Text>)}
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={s.btn} onPress={pay}>
          <Text style={s.btnText}>המשך לתשלום – {plan.price}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f172a' },
  container: { padding: 20 },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', textAlign: 'right', marginTop: 20 },
  sub: { color: '#94a3b8', textAlign: 'right', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 2, borderColor: 'transparent' },
  cardOn: { borderColor: '#6366f1' },
  badge: { alignSelf: 'flex-end', backgroundColor: '#6366f1', color: '#fff', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 10, fontSize: 12, marginBottom: 8, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  name: { color: '#fff', fontSize: 20, fontWeight: '700' },
  price: { color: '#fff', fontSize: 24, fontWeight: '800' },
  period: { color: '#94a3b8', fontSize: 13, fontWeight: '400' },
  feat: { color: '#cbd5e1', textAlign: 'right', marginTop: 4 },
  btn: { backgroundColor: '#6366f1', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
